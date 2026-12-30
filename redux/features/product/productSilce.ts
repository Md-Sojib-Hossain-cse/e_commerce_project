import { createSlice } from "@reduxjs/toolkit"
import { TGetAllProducts } from "@/types/product"
import { productApi } from "./productApi"

type ProductState = {
  products: TGetAllProducts
  isLoading: boolean
  error: string | null
}

const initialState: ProductState = {
  products: {
    meta: {
      page: 1,
      limit: 1,
      total: 1,
      totalPages: 1,
    },
    result: [],
  },
  isLoading: false,
  error: null,
}

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    clearProducts(state) {
      state.products = {
        meta: {
          page: 1,
          limit: 1,
          total: 1,
          totalPages: 1,
        },
        result: [],
      }
      state.isLoading = false
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(productApi.endpoints.getAllProducts.matchPending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addMatcher(
        productApi.endpoints.getAllProducts.matchFulfilled,
        (state, action) => {
          state.products = action.payload
          state.isLoading = false
          state.error = null
        }
      )
      .addMatcher(
        productApi.endpoints.getAllProducts.matchRejected,
        (state, action) => {
          state.isLoading = false
          state.error = action.error.message ?? "Unable to load categories!"
        }
      )
  },
})

export const { clearProducts } = productSlice.actions

export default productSlice.reducer
