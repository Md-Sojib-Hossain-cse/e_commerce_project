import { createApi, type BaseQueryFn } from "@reduxjs/toolkit/query/react"
import {
  apiRequest,
  ApiRequestError,
  type ApiError,
  type ApiResponse,
} from "@/lib/apiClient"

export type ApiRequestArgs = {
  url: string
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
}

function getApiPrefix() {
  const configuredBaseUrl = process.env.NEXT_PUBLIC_BASE_API
  if (!configuredBaseUrl) return "/api/v1"

  try {
    const path = new URL(
      configuredBaseUrl,
      "http://localhost/"
    ).pathname.replace(/\/+$/, "")
    return path || "/api/v1"
  } catch {
    return "/api/v1"
  }
}

const apiPrefix = getApiPrefix()

function buildRequestPath({ url, params }: ApiRequestArgs) {
  const path = url.startsWith("/")
    ? url
    : `${apiPrefix}/${url.replace(/^\/+/, "")}`
  if (!params) return path

  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) query.set(key, String(value))
  })
  const queryString = query.toString()
  return queryString
    ? `${path}${path.includes("?") ? "&" : "?"}${queryString}`
    : path
}

const baseQuery: BaseQueryFn<
  ApiRequestArgs,
  ApiResponse<unknown>,
  ApiError
> = async ({ url, method = "GET", body, params }, { signal }) => {
  const requestBody =
    body === undefined || body instanceof FormData || typeof body === "string"
      ? body
      : JSON.stringify(body)

  try {
    return {
      data: await apiRequest<unknown>(buildRequestPath({ url, params }), {
        method,
        body: requestBody,
        signal,
      }),
    }
  } catch (error) {
    if (error instanceof ApiRequestError) {
      return {
        error: {
          status: error.status,
          message: error.message,
          errors: error.errors,
        },
      }
    }
    return {
      error: {
        status: 0,
        message: "The request could not be completed.",
      },
    }
  }
}

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: [
    "User",
    "Cart",
    "Category",
    "Product",
    "Brand",
    "Address",
    "CategoryProduct",
    "Coupon",
  ],
  endpoints: () => ({}),
})
