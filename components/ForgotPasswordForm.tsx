"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { useToast } from "./useToast";

const fieldClass =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] text-[var(--text)]";

function errorMessage(error: { code?: string }) {
  switch (error.code) {
    case "validation_failed":
    case "email_address_invalid":
      return "올바른 이메일 형식이 아닙니다.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.";
    default:
      return "비밀번호 재설정 메일을 보내지 못했습니다. 잠시 후 다시 시도해주세요.";
  }
}

export default function ForgotPasswordForm() {
  const submitting = useRef(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast, showError } = useToast();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim() === "" || submitting.current) return;

    submitting.current = true;
    setLoading(true);
    const { error } = await createClient().auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      },
    );
    submitting.current = false;
    setLoading(false);
    if (error) {
      showError(errorMessage(error));
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-[400px] flex-col items-center gap-5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={56} height={56} />
          <h1 className="text-[28px] font-semibold tracking-[-0.3px] text-[var(--text)]">
            이메일을 발송했습니다
          </h1>
          <p className="text-[17px] text-[var(--text-sub)]">
            <span className="text-[var(--text)]">{email.trim()}</span>
            으로 비밀번호 재설정 링크를 보냈어요.
            <br />
            메일함을 확인하고 링크를 눌러주세요.
          </p>
          <p className="text-sm text-[var(--text-sub)]">
            메일이 오지 않으면 스팸함을 확인하거나{" "}
            <button
              type="button"
              onClick={() => setSent(false)}
              className="link-hover text-[var(--accent)]"
            >
              다시 보내기
            </button>
          </p>
          <Link
            href="/login"
            className="btn-pill mt-2 w-full rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white"
          >
            로그인으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-10">
      {toast}
      <form
        onSubmit={submit}
        className="flex w-full max-w-[400px] flex-col gap-5"
      >
        <div className="mb-4 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={56} height={56} />
          <span className="text-[28px] font-semibold tracking-[-0.3px] text-[var(--text)]">
            비밀번호 찾기
          </span>
          <p className="text-center text-[17px] text-[var(--text-sub)]">
            가입한 이메일로 비밀번호 재설정 링크를 보내드려요
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-[var(--text-sub)]">이메일</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </label>

        <button
          type="submit"
          disabled={email.trim() === "" || loading}
          className="btn-pill mt-2 w-full rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          {loading ? "발송 중…" : "비밀번호 리셋 링크 발송"}
        </button>

        <p className="text-center text-sm">
          <Link href="/login" className="link-hover text-[var(--accent)]">
            로그인으로 돌아가기
          </Link>
        </p>
      </form>
    </div>
  );
}
