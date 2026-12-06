import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "회원가입",
  description: "한입 링크에 가입하고 링크를 폴더별로 정리해 보세요.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
