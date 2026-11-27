import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Create account — AI Investment Web",
};

export default function SignupPage() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <AuthForm mode="signup" />
    </div>
  );
}
