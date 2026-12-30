
import { baseApi } from "@/redux/api/baseApi"

export type ValidateCouponRequest = {
  code: string
  orderAmount: number
}

export type ValidateCouponResponse = {
  valid: boolean
  couponId?: string
  code?: string
  type?: string
  value?: number
  orderAmount: number
  discountAmount: number
  discountedOrderAmount: number
  remainingGlobalUses?: number | null
  message?: string
}

export type GetActiveCouponsResponse = {
  success: boolean
  message: string
  data: Array<{
    id: string
    code: string
    name: string
    description?: string | null
    type: string
    value: number
    maxDiscount?: number | null
    minOrderAmount?: number | null
    usageLimit?: number | null
    usagePerUser?: number | null
    startsAt?: string | null
    expiresAt?: string | null
    firstOrderOnly?: boolean | null
    status: string
    isDeleted: boolean
  }>
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export type GetCouponByCodeResponse = {
  success: boolean
  message: string
  data: {
    coupon: {
      id: string
      code: string
      name: string
      description?: string | null
      type: string
      value: number
      maxDiscount?: number | null
      minOrderAmount?: number | null
      usageLimit?: number | null
      usagePerUser?: number | null
      startsAt?: string | null
      expiresAt?: string | null
      firstOrderOnly?: boolean | null
      status: string
      isDeleted: boolean
    }
  }
}

export const couponApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    validateCoupon: builder.mutation<ValidateCouponResponse, ValidateCouponRequest>({
      query: (body) => ({
        url: "coupons/validate",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),
    getActiveCoupons: builder.query<GetActiveCouponsResponse, void>({
      query: () => ({
        url: "coupons/active",
        method: "GET",
      }),
      providesTags: ["Coupon"],
    }),
    getCouponByCode: builder.query<GetCouponByCodeResponse, string>({
      query: (code) => ({
        url: `coupons/code/${code}`,
        method: "GET",
      }),
      providesTags: ["Coupon"],
    }),
  }),

})

export const {
  useValidateCouponMutation,
  useGetActiveCouponsQuery,
  useGetCouponByCodeQuery,
} = couponApi