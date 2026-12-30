import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import { TGetAllProducts, TProductDetail, TProductQuery } from "@/types/product"

export const productApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllProducts: build.query<TGetAllProducts, TProductQuery>({
      query: (params) => ({ url: "product", method: "GET", params }),
      transformResponse: (response: ApiResponse<TGetAllProducts>) => {
        if (!response.data) throw new Error("Products was not returned.")
        return response.data
      },
      providesTags: ["Product"],
    }),
    getSpecificProduct: build.query<TProductDetail, string>({
      query: (id) => ({ url: `product/${id}`, method: "GET" }),
      transformResponse: (response: ApiResponse<TProductDetail>) => {
        if (!response.data)
          throw new Error("Product details were not returned.")
        return response.data
      },
      providesTags: (_result, _error, id) => [{ type: "Product", id }],
    }),
  }),
})

export const {
  useGetAllProductsQuery,
  useLazyGetAllProductsQuery,
  useGetSpecificProductQuery,
} = productApi
