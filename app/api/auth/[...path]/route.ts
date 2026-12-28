import { NextRequest, NextResponse } from "next/server"

type Method = "GET" | "POST" | "PATCH" | "DELETE"

const PUBLIC_BACKEND_PATHS: Record<string, { method: Method; backendPath: string }> =
  {
    register: { method: "POST", backendPath: "/auth/register" },
    login: { method: "POST", backendPath: "/auth/login" },
    logout: { method: "POST", backendPath: "/auth/logout" },
    refresh: { method: "POST", backendPath: "/auth/refresh-token" },
    me: { method: "GET", backendPath: "/user/me" },
  }

function getBackendUrl() {
  const baseUrl =
    process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_BASE_API

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_BASE_API is not configured.")
  }

  return baseUrl.replace(/\/$/, "")
}

function rewriteBrowserCookie(cookie: string) {
  const normalized = cookie
    .replace(/;\s*Secure\b/gi, "")
    .replace(/;\s*SameSite=[^;]+/gi, "")
    .replace(/;\s*Path=[^;]+/gi, "")

  return `${normalized}; Path=/; HttpOnly; SameSite=Lax`
}

async function proxyAuth(request: NextRequest, pathSegments: string[]) {
  const action = pathSegments.join("/")
  const route = PUBLIC_BACKEND_PATHS[action]

  if (!route) {
    return NextResponse.json(
      { success: false, message: "Unsupported authentication endpoint." },
      { status: 404 }
    )
  }

  if (request.method !== route.method) {
    return NextResponse.json(
      { success: false, message: "Method not allowed." },
      { status: 405 }
    )
  }

  const headers = new Headers({
    Accept: "application/json",
  })

  const cookieHeader = request.headers.get("cookie")
  if (cookieHeader) {
    headers.set("Cookie", cookieHeader)
  }

  let body: string | undefined
  if (request.method !== "GET") {
    const contentType = request.headers.get("content-type")
    if (contentType?.includes("application/json")) {
      body = await request.text()
      headers.set("Content-Type", "application/json")
    } else if (contentType) {
      body = await request.text()
      headers.set("Content-Type", contentType)
    }
  }

  let backendResponse: Response
  try {
    backendResponse = await fetch(`${getBackendUrl()}${route.backendPath}`, {
      method: route.method,
      headers,
      body,
      cache: "no-store",
    })
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "The authentication service is unavailable.",
      },
      { status: 503 }
    )
  }

  const responseBody = await backendResponse.text()
  const response = new NextResponse(
    responseBody || null,
    {
      status: backendResponse.status,
      headers: {
        "Content-Type":
          backendResponse.headers.get("content-type") ||
          "application/json",
      },
    }
  )

  const setCookie = backendResponse.headers.getSetCookie?.()
  if (setCookie?.length) {
    setCookie.forEach((cookie) =>
      response.headers.append("Set-Cookie", rewriteBrowserCookie(cookie))
    )
  } else {
    const cookie = backendResponse.headers.get("set-cookie")
    if (cookie) {
      cookie
        .split(/,(?=[^;,]+=[^;,]+)/)
        .forEach((item) =>
          response.headers.append("Set-Cookie", rewriteBrowserCookie(item))
        )
    }
  }

  return response
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params
  return proxyAuth(request, path)
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params
  return proxyAuth(request, path)
}
