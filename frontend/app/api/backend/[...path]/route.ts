import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

/**
 * Same-origin proxy from the browser to the private FastAPI service.
 *
 * Only the routes listed here are reachable. For anything that changes data
 * we also check the Origin header, so other websites cannot post on a
 * visitor's behalf (CSRF), and we pass the visitor's IP for rate limiting.
 */
const PUBLIC_ROUTES: Array<[method: string, path: string]> = [
  ["GET", "v1/health"],
  ["POST", "v1/contact"],
  ["POST", "v1/auth/login"],
  ["POST", "v1/auth/logout"],
  ["GET", "v1/auth/me"],
];

function isAllowed(method: string, path: string) {
  if (path.startsWith("v1/admin/")) return true; // the API checks the session
  return PUBLIC_ROUTES.some(([m, p]) => m === method && p === path);
}

function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  return origin !== null && origin === request.nextUrl.origin;
}

async function proxy(
  request: NextRequest,
  ctx: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await ctx.params;
  const path = segments.join("/");
  const method = request.method;

  if (!isAllowed(method, path)) {
    return NextResponse.json({ detail: "Not found" }, { status: 404 });
  }
  if (method !== "GET" && !sameOrigin(request)) {
    return NextResponse.json({ detail: "Bad origin" }, { status: 403 });
  }
  const base = process.env.BACKEND_URL;
  if (!base) {
    return NextResponse.json({ detail: "Backend not configured" }, { status: 503 });
  }

  const headers = new Headers({ "content-type": "application/json" });
  const cookie = request.headers.get("cookie");
  if (cookie) headers.set("cookie", cookie);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip) headers.set("x-client-ip", ip);

  let upstream: Response;
  try {
    upstream = await fetch(`${base.replace(/\/$/, "")}/${path}`, {
      method,
      headers,
      body: method === "GET" || method === "HEAD" ? undefined : await request.text(),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ detail: "Backend unavailable" }, { status: 502 });
  }

  // After an admin edit to public content, refresh every page so the change
  // shows on the live site within seconds.
  if (
    upstream.ok &&
    method !== "GET" &&
    /^v1\/admin\/(projects|photos)/.test(path)
  ) {
    revalidatePath("/", "layout");
  }

  const response = new NextResponse(upstream.status === 204 ? null : upstream.body, {
    status: upstream.status,
    headers: { "content-type": upstream.headers.get("content-type") ?? "application/json" },
  });
  for (const value of upstream.headers.getSetCookie()) {
    response.headers.append("set-cookie", value);
  }
  return response;
}

export { proxy as DELETE, proxy as GET, proxy as PATCH, proxy as POST, proxy as PUT };
