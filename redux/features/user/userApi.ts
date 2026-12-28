import type { ApiResponse } from "@/lib/apiClient"
import { baseApi } from "@/redux/api/baseApi"
import type { AuthenticatedUser } from "@/types/auth"

export type UpdateUserRequest = {
  name?: string
  phone?: string
  dateOfBirth?: string
}

export type ChangePasswordRequest = {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<AuthenticatedUser, void>({
      query: () => ({ url: "user/me", method: "GET" }),
      transformResponse: (response: ApiResponse<AuthenticatedUser>) => {
        if (!response.data)
          throw new Error("The user profile was not returned.")
        return response.data
      },
      providesTags: ["User"],
    }),
    updateMe: build.mutation<AuthenticatedUser, UpdateUserRequest>({
      query: (body) => ({ url: "user/me", method: "PATCH", body }),
      transformResponse: (response: ApiResponse<AuthenticatedUser>) => {
        if (!response.data)
          throw new Error("The updated profile was not returned.")
        return response.data
      },
      invalidatesTags: ["User"],
    }),
    changePassword: build.mutation<ApiResponse<unknown>, ChangePasswordRequest>(
      {
        query: (body) => ({
          url: "user/me/change-password",
          method: "PATCH",
          body,
        }),
      }
    ),
    updateProfilePicture: build.mutation<AuthenticatedUser, File>({
      query: (file) => {
        const body = new FormData()
        body.append("image", file)
        return {
          url: "user/me/update-profile-picture",
          method: "PATCH",
          body,
        }
      },
      transformResponse: (response: ApiResponse<AuthenticatedUser>) => {
        if (!response.data)
          throw new Error("The updated profile was not returned.")
        return response.data
      },
      invalidatesTags: ["User"],
    }),
    deleteAccount: build.mutation<ApiResponse<unknown>, void>({
      query: () => ({ url: "user/me", method: "DELETE" }),
      invalidatesTags: ["User"],
    }),
  }),
})

export const {
  useGetMeQuery,
  useUpdateMeMutation,
  useChangePasswordMutation,
  useUpdateProfilePictureMutation,
  useDeleteAccountMutation,
} = userApi
