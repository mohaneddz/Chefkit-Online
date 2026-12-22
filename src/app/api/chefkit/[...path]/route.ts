import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL =
  process.env.CHEFKIT_BACKEND_URL ||
  "https://chefkit-backend-ss6c.onrender.com";

async function proxyRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const targetPath = path.join("/");
  const search = req.nextUrl.search || "";
  const targetUrl = `${BACKEND_BASE_URL.replace(/\/$/, "")}/${targetPath}${search}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  const authHeader = req.headers.get("authorization");
  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  const contentType = req.headers.get("content-type");
  if (contentType) {
    headers["Content-Type"] = contentType;
  }

  const init: RequestInit = {
    method: req.method,
    headers,
    cache: "no-store",
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    const bodyText = await req.text();
    if (bodyText) {
      init.body = bodyText;
    }
  }

  try {
    const upstream = await fetch(targetUrl, init);
    const text = await upstream.text();
    const resContentType =
      upstream.headers.get("content-type") || "application/json";

    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "Content-Type": resContentType,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to reach ChefKit backend";
    return NextResponse.json(
      { error: "Upstream backend unreachable", details: message },
      { status: 502 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
