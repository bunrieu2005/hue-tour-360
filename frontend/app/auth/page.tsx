import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Tài khoản",
  description: "Đăng nhập hoặc đăng ký để tiếp tục hành trình khám phá làng nghề Huế.",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return <AuthForm />;
}
