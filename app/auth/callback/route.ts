import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 이메일의 리셋 링크가 돌아오는 곳: code를 세션으로 교환한 뒤 next 페이지로 보낸다.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";
  // 외부 주소로의 리다이렉트를 막기 위해 내부 경로만 허용한다.
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${safeNext}`);
  }

  const failedPath =
    safeNext === "/reset-password" ? "/forgot-password" : "/login";
  return NextResponse.redirect(`${origin}${failedPath}`);
}
