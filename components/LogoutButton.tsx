"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    if (loading) return;
    setLoading(true);
    const { error } = await createClient().auth.signOut();
    if (error) {
      setLoading(false);
      return;
    }
    router.push("/login");
    router.refresh();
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
