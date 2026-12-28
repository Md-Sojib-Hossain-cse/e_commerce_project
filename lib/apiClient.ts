"use client"

export type ApiError = {
  status: number
  message: string
  errors?: Array<{ field: string; message: string }>
}

export type ApiResponse<T> = {
  success: boolean
  message: string
  statusCode?: number
  data?: T
  meta?: {
    page: number
    limit: number
    total: number
  }
}

export class ApiRequestError extends Error implements ApiError {
  status: number
  errors?: Array<{ field: string; message: string }>

  constructor(error: ApiError) {
    super(error.message)
    this.name = "ApiRequestError"
    this.status = error.status
    this.errors = error.errors
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  let response: Response

  try {
    response = await fetch(path, {
      ...options,
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(options.body instanceof FormData
          ? {}
          : { "Content-Type": "application/json" }),
        ...options.headers,
      },
    })
  } catch {
    throw new ApiRequestError({
      status: 0,
      message: "Unable to reach the server. Please check your connection.",
    })
  }

  let payload: ApiResponse<T> & {
    errors?: Array<{ field: string; message: string }>
  } = {
    success: false,
    message: "An unexpected server error occurred.",
  }

  try {
    payload = await response.json()
  } catch {
    if (!response.ok) {
      throw new ApiRequestError({
        status: response.status,
        message: "The server returned an invalid response.",
      })
    }
  }

  if (!response.ok || !payload.success) {
    throw new ApiRequestError({
      status: response.status,
      message: payload.message || "The request could not be completed.",
      errors: payload.errors,
    })
  }

  return payload
}
