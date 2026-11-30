import { redirect } from "next/navigation";

// Accounts were removed Nov 29, 2026 — the whole site, including every
// AI 101 lesson, is open to everyone with no sign-in. Old links to the
// login page land on the course home instead of a dead form.
export default function LoginPage() {
  redirect("/learn");
}
