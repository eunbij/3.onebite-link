import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/middleware";

// 로그인한 사용자만 접근할 수 있는 페이지
function isProtected(pathname: string) {
  return (
    pathname === "/" ||
    pathname === "/new" ||
    pathname === "/folder" ||
    pathname.startsWith("/folder/")
  );
}

export async function proxy(request: NextRequest) {
  const { response, user } = await createClient(request);

  if (!user && isProtected(request.nextUrl.pathname)) {
    const redirect = NextResponse.redirect(new URL("/login", request.url));
    response.cookies
      .getAll()
      .forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  return response;
}

export const config = {
  matcher: ["/", "/new", "/folder/:path*"],
};
