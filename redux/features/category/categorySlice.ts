import { createSlice } from "@reduxjs/toolkit"
import type { RootState } from "@/redux/store"
import { categoryApi } from "./categoryApi"
import { TGetCategories } from "@/types/category"

type CategoryState = {
  categories: TGetCategories
  isLoading: boolean
  error: string | null
}

const initialState: CategoryState = {
  categories: {
    meta: {
      page: 1,
      limit: 1,
      total: 1,
    },
    result: [],
  },
  isLoading: false,
  error: null,
}

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    clearCategories(state) {
      state.categories = {
        meta: {
          page: 1,
          limit: 1,
          total: 1,
        },
        result: [],
      }
      state.isLoading = false
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        categoryApi.endpoints.getAllCategories.matchPending,
        (state) => {
          state.isLoading = true
          state.error = null
        }
      )
      .addMatcher(
        categoryApi.endpoints.getAllCategories.matchFulfilled,
        (state, action) => {
          state.categories = action.payload
          state.isLoading = false
          state.error = null
        }
      )
      .addMatcher(
        categoryApi.endpoints.getAllCategories.matchRejected,
        (state, action) => {
          state.isLoading = false
          state.error = action.error.message ?? "Unable to load categories!"
        }
      )
  },
})

export const { clearCategories } = categorySlice.actions

export const selectCategories = (state: RootState) => state.category.categories

export const selectCategoryLoading = (state: RootState) =>
  state.category.isLoading

export const selectCategoryError = (state: RootState) => state.category.error

export default categorySlice.reducer
