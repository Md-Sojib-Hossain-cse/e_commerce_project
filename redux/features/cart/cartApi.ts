import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"

export type AddCartItemRequest = {
  variantId: string
  quantity: number
}

export type UpdateCartItemRequest = {
  quantity: number
}

export type RemoteCartItem = {
  id: string
  cartId: string
  variantId: string
  quantity: number
  unitPrice: number | string
  subtotal: number | string
  variant: {
    id: string
    productId: string
    sku: string
    color: string | null
    colorCode: string | null
    size: string | null
    price: number | string
    salePrice: number | string | null
    stock: number
    reservedStock: number
    status: string
    isDeleted: boolean
    image: string | null
    product: {
      id: string
      name: string
      slug: string
      image: string | null
      status: string
      isDeleted: boolean
    }
  }
}

export type RemoteCart = {
  id: string
  userId: string
  totalAmount: number | string
  items: RemoteCartItem[]
}

function requireData<T>(response: ApiResponse<T>, description: string): T {
  if (response.data === undefined) {
    throw new Error(`${description} was not returned by the server.`)
  }
  return response.data
}

export const cartApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createCart: build.mutation<RemoteCart, void>({
      query: () => ({ url: "cart", method: "POST" }),
      transformResponse: (response: ApiResponse<RemoteCart>) =>
        requireData(response, "Cart"),
      invalidatesTags: ["Cart"],
    }),
    getMyCart: build.query<RemoteCart, void>({
      query: () => ({ url: "cart", method: "GET" }),
      transformResponse: (response: ApiResponse<RemoteCart>) =>
        requireData(response, "Cart"),
      providesTags: ["Cart"],
    }),
    getCartById: build.query<RemoteCart, string>({
      query: (id) => ({ url: `cart/${encodeURIComponent(id)}` }),
      transformResponse: (response: ApiResponse<RemoteCart>) =>
        requireData(response, "Cart"),
      providesTags: ["Cart"],
    }),
    getCartItems: build.query<
      ApiResponse<RemoteCartItem[]>,
      { page?: number; limit?: number; variantId?: string } | void
    >({
      query: (params) => ({
        url: "cart-item",
        params: params ?? undefined,
      }),
      providesTags: ["Cart"],
    }),
    addCartItem: build.mutation<
      ApiResponse<{ item: RemoteCartItem; cartTotal: number | string }>,
      AddCartItemRequest
    >({
      query: (body) => ({ url: "cart-item", method: "POST", body }),
      invalidatesTags: ["Cart"],
    }),
    updateCartItem: build.mutation<
      ApiResponse<{ item: RemoteCartItem; cartTotal: number | string }>,
      { id: string; body: UpdateCartItemRequest }
    >({
      query: ({ id, body }) => ({
        url: `cart-item/${encodeURIComponent(id)}/update`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),
    removeCartItem: build.mutation<
      ApiResponse<{ id: string; deleted: boolean; cartTotal: number | string }>,
      string
    >({
      query: (id) => ({
        url: `cart-item/${encodeURIComponent(id)}/delete`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
    clearCart: build.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `cart/${encodeURIComponent(id)}/items`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
    deleteCart: build.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `cart/${encodeURIComponent(id)}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
  }),
})

export const {
  useCreateCartMutation,
  useGetMyCartQuery,
  useGetCartByIdQuery,
  useGetCartItemsQuery,
  useAddCartItemMutation,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  useClearCartMutation,
  useDeleteCartMutation,
} = cartApi
