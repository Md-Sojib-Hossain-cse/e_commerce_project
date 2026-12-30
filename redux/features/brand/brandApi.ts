import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import { TBrand, TBrandQuery, TGetBrands } from "@/types/brand"

export const brandApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllBrands: build.query<TGetBrands, TBrandQuery>({
      query: (params) => ({ url: "brand", method: "GET", params }),
      transformResponse: (response: ApiResponse<TGetBrands>) => {
        if (!response.data) throw new Error("Brands were not returned.")
        return response.data
      },
      providesTags: ["Brand" as any],
    }),
    getSpecificBrand: build.query<TBrand, string>({
      query: (slug) => ({ url: `brand/${slug}`, method: "GET" }),
      transformResponse: (response: ApiResponse<TBrand>) => {
        if (!response.data) throw new Error("Brand was not returned.")
        return response.data
      },
      providesTags: (_result, _error, slug) => [
        { type: "Brand" as any, id: slug },
      ],
    }),
  }),
})

export const {
  useGetAllBrandsQuery,
  useGetSpecificBrandQuery,
  useLazyGetAllBrandsQuery,
} = brandApi
