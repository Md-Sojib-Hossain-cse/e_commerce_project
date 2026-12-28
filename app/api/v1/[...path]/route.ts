import { NextRequest, NextResponse } from "next/server"

function getBackendUrl() {
  const baseUrl =
    process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_BASE_API
  if (!baseUrl) throw new Error("NEXT_PUBLIC_BASE_API is not configured.")
  return baseUrl.replace(/\/$/, "")
}

export async function proxyApi(request: NextRequest, path: string[]) {
  const headers = new Headers({
    Accept: "application/json",
  })
  const cookieHeader = request.headers.get("cookie")
  if (cookieHeader) headers.set("Cookie", cookieHeader)

  const contentType = request.headers.get("content-type")
  if (contentType) headers.set("Content-Type", contentType)

  let body: string | undefined
  if (!["GET", "HEAD"].includes(request.method)) {
    body = await request.text()
  }

  let backendResponse: Response
  try {
    backendResponse = await fetch(
      `${getBackendUrl()}/${path.join("/")}${request.nextUrl.search}`,
      {
        method: request.method,
        headers,
        body,
        cache: "no-store",
      }
    )
  } catch {
    return NextResponse.json(
      { success: false, message: "The server is unavailable." },
      { status: 503 }
    )
  }

  const responseBody = await backendResponse.text()
  const response = new NextResponse(responseBody || null, {
    status: backendResponse.status,
    headers: {
      "Content-Type":
        backendResponse.headers.get("content-type") || "application/json",
    },
  })

  const setCookie = backendResponse.headers.getSetCookie?.()
  if (setCookie?.length) {
    setCookie.forEach((cookie) =>
      response.headers.append("Set-Cookie", cookie)
    )
  } else {
    const cookie = backendResponse.headers.get("set-cookie")
    if (cookie) response.headers.append("Set-Cookie", cookie)
  }

  return response
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyApi(request, (await context.params).path)
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyApi(request, (await context.params).path)
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyApi(request, (await context.params).path)
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyApi(request, (await context.params).path)
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyApi(request, (await context.params).path)
}
