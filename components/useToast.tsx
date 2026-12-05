"use client";

import { useCallback, useEffect, useState } from "react";

type ToastState = { message: string; tone: "error" | "success" } | null;

// 화면 상단에 4초 동안 보이는 토스트 메시지
export function useToast() {
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showError = useCallback(
    (message: string) => setToast({ message, tone: "error" }),
    [],
  );
  const showSuccess = useCallback(
    (message: string) => setToast({ message, tone: "success" }),
    [],
  );

  const node = toast && (
    <div
      role="alert"
      className={`nav-blur fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-full border border-[var(--divider)] px-5 py-3 text-sm shadow-lg ${
        toast.tone === "error" ? "text-[var(--error)]" : "text-[var(--text)]"
      }`}
    >
      {toast.message}
    </div>
  );

  return { toast: node, showError, showSuccess };
}
