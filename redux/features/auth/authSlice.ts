import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import type { RootState, AppDispatch } from "@/redux/store"
import { authApi } from "./authApi"
import type { LoginRequest, RegisterRequest } from "@/types/auth"

type AuthState = {
  isLoading: boolean
  isInitialized: boolean
  error: string | null
}

type AuthThunkConfig = {
  dispatch: AppDispatch
  rejectValue: string
}

const initialState: AuthState = {
  isLoading: false,
  isInitialized: false,
  error: null,
}

function errorMessage(error: unknown, fallback: string) {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message
  }
  return fallback
}

export const registerCustomer = createAsyncThunk<
  void,
  RegisterRequest,
  AuthThunkConfig
>("auth/register", async (payload, { dispatch, rejectWithValue }) => {
  try {
    await dispatch(authApi.endpoints.register.initiate(payload)).unwrap()
  } catch (error) {
    return rejectWithValue(
      errorMessage(error, "Registration could not be completed.")
    )
  }
})

export const loginCustomer = createAsyncThunk<
  void,
  LoginRequest,
  AuthThunkConfig
>("auth/login", async (payload, { dispatch, rejectWithValue }) => {
  try {
    await dispatch(authApi.endpoints.login.initiate(payload)).unwrap()
  } catch (error) {
    return rejectWithValue(errorMessage(error, "Login could not be completed."))
  }
})

export const logoutCustomer = createAsyncThunk<void, void, AuthThunkConfig>(
  "auth/logout",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      await dispatch(authApi.endpoints.logout.initiate()).unwrap()
    } catch (error) {
      return rejectWithValue(
        errorMessage(error, "Logout could not be completed.")
      )
    }
  }
)

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    sessionInitialized(state) {
      state.isInitialized = true
      state.error = null
    },
    clearAuthError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerCustomer.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerCustomer.fulfilled, (state) => {
        state.isLoading = false
        state.isInitialized = true
      })
      .addCase(registerCustomer.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload ?? "Registration failed."
      })
      .addCase(loginCustomer.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginCustomer.fulfilled, (state) => {
        state.isLoading = false
        state.error = null
      })
      .addCase(loginCustomer.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload ?? "Login failed."
      })
      .addCase(logoutCustomer.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(logoutCustomer.fulfilled, (state) => {
        state.isLoading = false
        state.isInitialized = true
        state.error = null
      })
      .addCase(logoutCustomer.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload ?? "Logout failed."
      })
  },
})

export const { sessionInitialized, clearAuthError } = authSlice.actions
export const selectIsAuthenticated = (state: RootState) =>
  state.user.user?.role === "CUSTOMER"
export const selectAuthLoading = (state: RootState) => state.auth.isLoading
export const selectAuthInitialized = (state: RootState) =>
  state.auth.isInitialized
export const selectAuthError = (state: RootState) => state.auth.error

export default authSlice.reducer
