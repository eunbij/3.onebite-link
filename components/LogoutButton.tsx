"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    if (loading) return;
    setLoading(true);
    const { error } = await createClient().auth.signOut();
    if (error) {
      setLoading(false);
      return;
    }
    // 계정이 바뀌므로 전체 새로고침으로 클라이언트 상태와 캐시를 초기화한다.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login");
  };

  return (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      className="nav-item w-full rounded-[10px] px-3 py-2 text-left text-[15px] text-[var(--text-sub)] disabled:cursor-not-allowed disabled:opacity-30"
    >
      {loading ? "로그아웃 중…" : "로그아웃"}
    </button>
  );
}
