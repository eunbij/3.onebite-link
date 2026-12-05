"use client";

import Link from "next/link";

const fieldClass =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] text-[var(--text)]";

type Props = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: Props) {
  const isSignup = mode === "signup";

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-10">
      <form
        // 로그인/회원가입 기능은 아직 구현하지 않음
        onSubmit={(e) => e.preventDefault()}
        className="flex w-full max-w-[400px] flex-col gap-5"
      >
        <div className="mb-4 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" width={56} height={56} />
          <span className="text-[28px] font-semibold tracking-[-0.3px] text-[var(--text)]">
            한입 링크
          </span>
          <p className="text-[17px] text-[var(--text-sub)]">
            {isSignup ? "새 계정을 만들어 보세요" : "로그인하고 링크를 모아보세요"}
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-[var(--text-sub)]">이메일</span>
          <input
            type="email"
            name="email"
            required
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
            required
            autoComplete={isSignup ? "new-password" : "current-password"}
            placeholder="비밀번호"
            className={fieldClass}
          />
        </label>
        {isSignup && (
          <label className="flex flex-col gap-2">
            <span className="text-sm text-[var(--text-sub)]">비밀번호 확인</span>
            <input
              type="password"
              name="passwordConfirm"
              required
              autoComplete="new-password"
              placeholder="비밀번호 확인"
              className={fieldClass}
            />
          </label>
        )}

        <button
          type="submit"
          className="btn-pill mt-2 w-full rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white"
        >
          {isSignup ? "회원가입" : "로그인"}
        </button>

        <p className="text-center text-sm text-[var(--text-sub)]">
          {isSignup ? "이미 계정이 있으신가요? " : "계정이 없으신가요? "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="link-hover text-[var(--accent)]"
          >
            {isSignup ? "로그인" : "회원가입"}
          </Link>
        </p>
      </form>
    </div>
  );
}
