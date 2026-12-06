import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "한입 링크가 수집하는 개인정보와 그 이용·보관 방법을 안내합니다.",
};

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. 수집하는 개인정보 항목",
    body: (
      <ul className="list-disc space-y-1 pl-5">
        <li>이메일 가입: 이메일 주소, 비밀번호(암호화되어 저장)</li>
        <li>카카오 로그인: 카카오 계정에서 제공되는 이메일 등 로그인에 필요한 정보</li>
        <li>서비스 이용 중 직접 입력한 정보: 저장한 링크(URL), 제목, 설명, 폴더 이름</li>
        <li>로그인 유지를 위한 세션 쿠키</li>
      </ul>
    ),
  },
  {
    title: "2. 개인정보의 수집 및 이용 목적",
    body: (
      <ul className="list-disc space-y-1 pl-5">
        <li>회원 식별, 로그인 및 비밀번호 재설정</li>
        <li>저장한 링크와 폴더를 계정별로 분리하여 제공</li>
        <li>서비스 안정성 확보 및 부정 이용 방지</li>
      </ul>
    ),
  },
  {
    title: "3. 링크 미리보기 정보",
    body: (
      <p>
        링크를 저장할 때 해당 주소에 접속하여 제목, 설명, 대표 이미지를 가져옵니다.
        가져온 정보는 사용자의 링크 목록에 표시하는 용도로만 사용됩니다.
      </p>
    ),
  },
  {
    title: "4. 보유 및 이용 기간",
    body: (
      <p>
        개인정보는 회원 탈퇴 시 지체 없이 파기합니다. 다만 관련 법령에 따라 보관이
        필요한 경우 해당 기간 동안 보관합니다.
      </p>
    ),
  },
  {
    title: "5. 개인정보 처리 위탁 및 제3자 제공",
    body: (
      <>
        <p>
          한입 링크는 이용자의 개인정보를 동의 없이 제3자에게 제공하지 않습니다.
          다만 서비스 운영을 위해 아래와 같이 처리를 위탁하고 있습니다.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Supabase: 회원 인증 및 데이터 저장</li>
          <li>카카오: 카카오 계정을 통한 로그인</li>
        </ul>
      </>
    ),
  },
  {
    title: "6. 이용자의 권리",
    body: (
      <p>
        이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제 및 처리 정지를 요청할 수
        있으며, 저장한 링크와 폴더는 서비스 내에서 직접 삭제할 수 있습니다.
      </p>
    ),
  },
  {
    title: "7. 쿠키의 사용",
    body: (
      <p>
        로그인 상태를 유지하기 위해 쿠키를 사용합니다. 브라우저 설정에서 쿠키를
        차단할 수 있으나, 이 경우 로그인이 필요한 기능을 이용할 수 없습니다.
      </p>
    ),
  },
  {
    title: "8. 개인정보 보호책임자 및 문의",
    body: (
      <p>
        개인정보와 관련한 문의는 서비스 운영자에게 연락해 주시기 바랍니다.
        {/* TODO: 운영자 연락처(이메일)를 입력하세요. */}
      </p>
    ),
  },
  {
    title: "9. 방침의 변경",
    body: (
      <p>
        이 방침이 변경되는 경우 이 페이지를 통해 변경 내용과 시행일을 공지합니다.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[720px] px-6 py-16">
      <Link
        href="/"
        className="link-hover text-sm text-[var(--text-sub)]"
      >
        ← 한입 링크
      </Link>
      <h1 className="mt-6 text-[32px] font-semibold tracking-[-0.3px]">
        개인정보 처리방침
      </h1>
      <p className="mt-2 text-sm text-[var(--text-sub)]">시행일: 2026년 12월 6일</p>
      <p className="mt-8 text-[15px] leading-7">
        한입 링크(이하 “서비스”)는 이용자의 개인정보를 소중하게 다루며, 아래와 같이
        개인정보를 처리합니다.
      </p>
      <div className="mt-8 flex flex-col gap-8 text-[15px] leading-7">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="mb-2 text-[19px] font-semibold">{s.title}</h2>
            <div className="text-[var(--text-sub)]">{s.body}</div>
          </section>
        ))}
      </div>
    </main>
  );
}
