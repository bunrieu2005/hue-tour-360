import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Tài khoản | Tour Huế 360°",
  description: "Đăng nhập hoặc đăng ký để tiếp tục hành trình khám phá làng nghề Huế.",
};

export default function AuthPage() {
  return <AuthForm />;
}
