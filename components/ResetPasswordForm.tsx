"use client";

import { useRef, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useToast } from "./useToast";

const fieldClass =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] text-[var(--text)]";

function errorMessage(error: { code?: string }) {
  switch (error.code) {
    case "weak_password":
      return "비밀번호가 너무 약합니다. 더 복잡하게 입력해주세요.";
    case "same_password":
      return "이전과 다른 비밀번호를 입력해주세요.";
    case "session_not_found":
    case "session_expired":
    case "bad_jwt":
      return "재설정 링크가 만료되었습니다. 비밀번호 찾기를 다시 진행해주세요.";
    default:
      return "비밀번호를 재설정하지 못했습니다. 잠시 후 다시 시도해주세요.";
  }
}

export default function ResetPasswordForm() {
  const submitting = useRef(false);
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast, showError, showSuccess } = useToast();

  const filled = password !== "" && passwordConfirm !== "";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!filled || submitting.current) return;

    if (password !== passwordConfirm) {
      showError("비밀번호가 일치하지 않습니다.");
      return;
    }

    submitting.current = true;
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      showError(
        "재설정 링크가 만료되었습니다. 비밀번호 찾기를 다시 진행해주세요.",
      );
      submitting.current = false;
      setLoading(false);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      showError(errorMessage(error));
      submitting.current = false;
      setLoading(false);
      return;
    }
    showSuccess("비밀번호가 변경되었습니다.");
    // 계정이 바뀌므로 전체 새로고침으로 클라이언트 상태와 캐시를 초기화한다.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-10">
      {toast}
      <form
        onSubmit={submit}
        className="flex w-full max-w-[400px] flex-col gap-5"
      >
        <div className="mb-4 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" width={56} height={56} />
          <span className="text-[28px] font-semibold tracking-[-0.3px] text-[var(--text)]">
            비밀번호 재설정
          </span>
          <p className="text-center text-[17px] text-[var(--text-sub)]">
            새 비밀번호를 입력해주세요
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-[var(--text-sub)]">새 비밀번호</span>
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="새 비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-[var(--text-sub)]">
            새 비밀번호 확인
          </span>
          <input
            type="password"
            name="passwordConfirm"
            autoComplete="new-password"
            placeholder="새 비밀번호 확인"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            className={fieldClass}
          />
        </label>

        <button
          type="submit"
          disabled={!filled || loading}
          className="btn-pill mt-2 w-full rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          {loading ? "변경 중…" : "비밀번호 변경"}
        </button>
      </form>
    </div>
  );
}
