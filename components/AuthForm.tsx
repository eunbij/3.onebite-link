"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

const fieldClass =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] text-[var(--text)]";

type Props = {
  mode: "login" | "signup";
};

function signupErrorMessage(error: { code?: string; message: string }) {
  switch (error.code) {
    case "user_already_exists":
    case "email_exists":
      return "이미 가입된 이메일입니다.";
    case "weak_password":
      return "비밀번호가 너무 약합니다. 더 복잡하게 입력해주세요.";
    case "validation_failed":
    case "email_address_invalid":
      return "올바른 이메일 형식이 아닙니다.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.";
    case "signup_disabled":
      return "현재 회원가입을 사용할 수 없습니다.";
    default:
      return "회원가입에 실패했습니다. 잠시 후 다시 시도해주세요.";
  }
}

function loginErrorMessage(error: { code?: string }) {
  switch (error.code) {
    case "invalid_credentials":
      return "이메일 또는 비밀번호가 올바르지 않습니다.";
    case "email_not_confirmed":
      return "이메일 인증이 완료되지 않았습니다. 메일함을 확인해주세요.";
    case "validation_failed":
    case "email_address_invalid":
      return "올바른 이메일 형식이 아닙니다.";
    case "over_request_rate_limit":
      return "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.";
    default:
      return "로그인에 실패했습니다. 잠시 후 다시 시도해주세요.";
  }
}

export default function AuthForm({ mode }: Props) {
  const isSignup = mode === "signup";
  const submitting = useRef(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const filled =
    email.trim() !== "" &&
    password !== "" &&
    (!isSignup || passwordConfirm !== "");

  const kakaoLogin = async () => {
    if (submitting.current) return;
    submitting.current = true;
    setLoading(true);
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "kakao",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/` },
    });
    // 성공하면 카카오 로그인 페이지로 이동하므로 실패한 경우만 여기로 온다.
    if (error) {
      setToast("카카오 로그인에 실패했습니다. 잠시 후 다시 시도해주세요.");
      submitting.current = false;
      setLoading(false);
    }
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!filled || submitting.current) return;

    if (!isSignup) {
      submitting.current = true;
      setLoading(true);
      const { error } = await createClient().auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setToast(loginErrorMessage(error));
        submitting.current = false;
        setLoading(false);
        return;
      }
      // 계정이 바뀌므로 전체 새로고침으로 클라이언트 상태와 캐시를 초기화한다.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/");
      return;
    }

    if (password !== passwordConfirm) {
      setToast("비밀번호가 일치하지 않습니다.");
      return;
    }

    submitting.current = true;
    setLoading(true);
    const { error } = await createClient().auth.signUp({
      email: email.trim(),
      password,
    });
    if (error) {
      setToast(signupErrorMessage(error));
      submitting.current = false;
      setLoading(false);
      return;
    }
    // 계정이 바뀌므로 전체 새로고침으로 클라이언트 상태와 캐시를 초기화한다.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-10">
      {toast && (
        <div
          role="alert"
          className="nav-blur fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-full border border-[var(--divider)] px-5 py-3 text-sm text-[var(--error)] shadow-lg"
        >
          {toast}
        </div>
      )}
      <form
        onSubmit={submit}
        className="flex w-full max-w-[400px] flex-col gap-5"
      >
        <div className="mb-4 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={56} height={56} />
          <span className="text-[28px] font-semibold tracking-[-0.3px] text-[var(--text)]">
            한입 링크
          </span>
          <p className="text-[17px] text-[var(--text-sub)]">
            {isSignup
              ? "새 계정을 만들어 보세요"
              : "로그인하고 링크를 모아보세요"}
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-[var(--text-sub)]">이메일</span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}

            autoComplete="email"
            placeholder="name@example.com"
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-[var(--text-sub)]">비밀번호</span>
          <input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}

            autoComplete={isSignup ? "new-password" : "current-password"}
            placeholder="비밀번호"
            className={fieldClass}
          />
        </label>
        {isSignup && (
          <label className="flex flex-col gap-2">
            <span className="text-sm text-[var(--text-sub)]">
              비밀번호 확인
            </span>
            <input
              type="password"
              name="passwordConfirm"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}

              autoComplete="new-password"
              placeholder="비밀번호 확인"
              className={fieldClass}
            />
          </label>
        )}

        <button
          type="submit"
          disabled={!filled || loading}
          className="btn-pill mt-2 w-full rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          {isSignup
            ? loading
              ? "가입 중…"
              : "회원가입"
            : loading
              ? "로그인 중…"
              : "로그인"}
        </button>

        {!isSignup && (
          <button
            type="button"
            onClick={kakaoLogin}
            disabled={loading}
            aria-label="카카오 로그인"
            className="-mt-2 block w-full disabled:cursor-not-allowed disabled:opacity-30"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kakao_login_large_wide.png"
              alt="카카오 로그인"
              width={600}
              height={90}
              className="h-auto w-full"
            />
          </button>
        )}

        {!isSignup && (
          <p className="-mb-2 text-center text-sm">
            <Link
              href="/forgot-password"
              className="link-hover text-[var(--text-sub)]"
            >
              비밀번호를 잊으셨나요?
            </Link>
          </p>
        )}

        <p className="text-center text-sm text-[var(--text-sub)]">
          {isSignup ? "이미 계정이 있으신가요? " : "계정이 없으신가요? "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="link-hover text-[var(--accent)]"
          >
            {isSignup ? "로그인" : "회원가입"}
          </Link>
        </p>

        {isSignup && (
          <p className="-mt-2 text-center text-[13px] text-[var(--text-sub)]">
            회원가입 시 이메일 등 개인정보가 수집되며, 자세한 내용은{" "}
            <Link href="/privacy" className="link-hover underline">
              개인정보 처리방침
            </Link>
            에서 확인할 수 있습니다.
          </p>
        )}
      </form>
    </div>
  );
}
