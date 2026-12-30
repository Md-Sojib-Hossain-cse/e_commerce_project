import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import {
  TGetAllProductsOfSpecificCategoryQuery,
  TGetSpecificCategoryAllProductsResponse,
} from "@/types/categoryProduct"

export const categoryProductApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSpecificCategoryAllProducts: build.query<
      TGetSpecificCategoryAllProductsResponse,
      TGetAllProductsOfSpecificCategoryQuery
    >({
      query: ({ categorySlug, ...params }) => ({
        url: `category-product/${categorySlug}/products`,
        method: "GET",
        params,
      }),
      transformResponse: (
        response: ApiResponse<TGetSpecificCategoryAllProductsResponse>
      ) => {
        if (!response.data)
          throw new Error("CategoryProducts were not returned.")
        return response.data
      },
      providesTags: ["CategoryProduct"],
    }),
  }),
})

export const {
  useGetSpecificCategoryAllProductsQuery,
  useLazyGetSpecificCategoryAllProductsQuery,
} = categoryProductApi
