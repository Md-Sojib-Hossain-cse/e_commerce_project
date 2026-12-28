import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import { TCategoryQuery, TGetCategories } from "@/types/category"

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllCategories: build.query<TGetCategories, TCategoryQuery>({
      query: (params) => ({ url: "category", method: "GET", params }),
      transformResponse: (response: ApiResponse<TGetCategories>) => {
        if (!response.data) throw new Error("Categories was not returned.")
        return response.data
      },
      providesTags: ["Category"],
    }),
  }),
})

export const { useGetAllCategoriesQuery, useLazyGetAllCategoriesQuery } =
  categoryApi
