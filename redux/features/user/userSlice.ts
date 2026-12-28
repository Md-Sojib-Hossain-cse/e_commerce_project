import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import type { AppDispatch, RootState } from "@/redux/store"
import type { AuthenticatedUser } from "@/types/auth"
import { authApi } from "../auth/authApi"
import { userApi } from "./userApi"

type UserState = {
  user: AuthenticatedUser | null
  isLoading: boolean
  error: string | null
}

type UserThunkConfig = {
  dispatch: AppDispatch
  state: RootState
  rejectValue: string
}

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
}

function getErrorStatus(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "status" in error &&
    typeof error.status === "number"
  ) {
    return error.status
  }
  return null
}

function getErrorMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message
  }
  return "Unable to load your profile."
}

export const initializeCurrentUser = createAsyncThunk<
  AuthenticatedUser | null,
  { force?: boolean } | void,
  UserThunkConfig
>(
  "user/initialize",
  async (options, { dispatch, rejectWithValue }) => {
    const loadUser = () =>
      dispatch(
        userApi.endpoints.getMe.initiate(undefined, {
          subscribe: false,
          forceRefetch: true,
        })
      ).unwrap()

    try {
      return await loadUser()
    } catch (error) {
      if (getErrorStatus(error) !== 401) {
        return rejectWithValue(getErrorMessage(error))
      }
    }

    try {
      await dispatch(authApi.endpoints.refreshSession.initiate()).unwrap()
      return await loadUser()
    } catch (error) {
      if (getErrorStatus(error) === 401 || getErrorStatus(error) === 403) {
        return null
      }
      return rejectWithValue(getErrorMessage(error))
    }
  },
  {
    condition: (options, { getState }) =>
      Boolean(options && typeof options === "object" && options.force) ||
      !getState().user.isLoading,
  }
)

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUser(state) {
      state.user = null
      state.error = null
      state.isLoading = false
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeCurrentUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(initializeCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload
        state.isLoading = false
        state.error = null
      })
      .addCase(initializeCurrentUser.rejected, (state, action) => {
        state.user = null
        state.isLoading = false
        state.error = action.payload ?? null
      })
      .addMatcher(userApi.endpoints.getMe.matchFulfilled, (state, action) => {
        state.user = action.payload
      })
      .addMatcher(
        userApi.endpoints.updateMe.matchFulfilled,
        (state, action) => {
          state.user = action.payload
        }
      )
      .addMatcher(
        userApi.endpoints.updateProfilePicture.matchFulfilled,
        (state, action) => {
          state.user = action.payload
        }
      )
      .addMatcher(userApi.endpoints.deleteAccount.matchFulfilled, (state) => {
        state.user = null
      })
  },
})

export const { clearUser } = userSlice.actions
export const selectCurrentUser = (state: RootState) => state.user.user
export const selectUserLoading = (state: RootState) => state.user.isLoading
export const selectUserError = (state: RootState) => state.user.error

export default userSlice.reducer
