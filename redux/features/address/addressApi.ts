import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import type { TCreateAddress, TUpdateAddress } from "@/types/address"

export type TAddress = {
  id: string
  name: string
  phone: string
  addressType: string
  addressLine: string
  city: string
  district: string
  postalCode?: string
  country: string
  landmark?: string
  deliveryInstructions: string
  isDefaultBilling: boolean
  isDefaultShipping: boolean
  createdAt: string
}

export type TGetMyAddresses = {
  meta: {
    page: number
    limit: number
    total: number
  }
  result: TAddress[]
}

export type TAddressQuery = {
  page?: number
  limit?: number
}

export const addressApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMyAddresses: build.query<TGetMyAddresses, TAddressQuery>({
      query: (params) => ({ url: "address", method: "GET", params }),
      providesTags: ["Address"],
    }),
    createAddress: build.mutation<ApiResponse<TAddress>, TCreateAddress>({
      query: (body) => ({
        url: "address",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Address"],
    }),
    updateAddress: build.mutation<ApiResponse<TAddress>, { id: string; data: TUpdateAddress }>({
      query: ({ id, data }) => ({
        url: `address/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: "Address", id }],
    }),
    deleteAddress: build.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `address/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [{ type: "Address", id }],
    }),
  }),
})

export const {
  useGetMyAddressesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
} = addressApi

