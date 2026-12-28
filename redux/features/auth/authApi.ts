import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import type { LoginRequest, RegisterRequest } from "@/types/auth"

type GoogleAuthRequest = {
  idToken: string
}

type ForgotPasswordRequest = {
  email: string
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    register: build.mutation<ApiResponse<unknown>, RegisterRequest>({
      query: (body) => ({
        url: "/api/auth/register",
        method: "POST",
        body,
      }),
    }),
    login: build.mutation<ApiResponse<null>, LoginRequest>({
      query: (body) => ({
        url: "/api/auth/login",
        method: "POST",
        body,
      }),
    }),
    googleLogin: build.mutation<ApiResponse<null>, GoogleAuthRequest>({
      query: (body) => ({
        url: "/api/auth/google",
        method: "POST",
        body,
      }),
    }),
    logout: build.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/api/auth/logout",
        method: "POST",
      }),
    }),
    refreshSession: build.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/api/auth/refresh",
        method: "POST",
      }),
    }),
    forgotPassword: build.mutation<ApiResponse<unknown>, ForgotPasswordRequest>(
      {
        query: (body) => ({
          url: "/api/v1/auth/forget-password",
          method: "POST",
          body,
        }),
      }
    ),
  }),
})

export const {
  useRegisterMutation,
  useLoginMutation,
  useGoogleLoginMutation,
  useLogoutMutation,
  useRefreshSessionMutation,
  useForgotPasswordMutation,
} = authApi
