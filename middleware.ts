import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  let response = NextResponse.next({ request: { headers: requestHeaders } });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const pathname = request.nextUrl.pathname;
  const isApi = pathname.startsWith("/api/admin/");
  const loginPath = "/admin/login";

  if (!url || !key) {
    if (isApi) return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
    if (pathname !== loginPath) return NextResponse.redirect(new URL(loginPath, request.url));
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (items) => {
        items.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request: { headers: requestHeaders } });
        items.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const authorized = Boolean(configuredEmail && user?.email?.toLowerCase() === configuredEmail);

  if (isApi) {
    if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
    if (!authorized) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    return response;
  }

  if (pathname === loginPath) {
    if (authorized) return NextResponse.redirect(new URL("/admin", request.url));
    return response;
  }
  if (!user || !authorized) {
    const destination = new URL(loginPath, request.url);
    if (user && !authorized) destination.searchParams.set("error", "unauthorized");
    return NextResponse.redirect(destination);
  }
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
