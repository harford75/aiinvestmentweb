import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteNetwork from "@/components/site-network";
import { AuthProvider } from "@/lib/auth-context";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aiinvestmentweb.com"),
  title: "AI Investment Web — The Whole AI Industry, Mapped",
  description:
    "An interactive web of the entire AI industry: chips, factories, power, data, models and software — every major company, how they connect, and the investment themes they form. Educational only, not financial advice.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AI Investment Web",
    title: "AI Investment Web — The Whole AI Industry, Mapped",
    description:
      "177 companies, 19 layers, one interactive web: explore how the AI industry connects — from mines and fabs to models and apps — plus daily AI news and investment themes. Educational only.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The AI Investment Web — an interactive map of the AI industry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Investment Web — The Whole AI Industry, Mapped",
    description:
      "177 companies, 19 layers, one interactive web of the AI industry — plus daily AI news and investment themes. Educational only.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex h-dvh flex-col bg-[#05070d] text-slate-100 antialiased">
        <AuthProvider>
          <SiteHeader />
          {children}
        </AuthProvider>
        <SiteNetwork />
        <Analytics />
      </body>
    </html>
  );
}
