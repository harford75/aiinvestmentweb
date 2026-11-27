import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Sign in — AI Investment Web",
};

export default function LoginPage() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <AuthForm mode="login" />
    </div>
  );
}
