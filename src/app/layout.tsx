import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EEEPEM | Ethiopian Engineers Employment & Professional Equity Movement",
  description:
    "Verified advocacy petitions, anonymized engineering compensation benchmarks, and vacancy exclusion documentation across Ethiopia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="rounded-lg bg-navy-900 px-2.5 py-1 text-xs font-bold tracking-wider text-white">
                EEEPEM
              </span>
              <span className="text-sm font-bold text-navy-900">
                Engineers Equity Platform
              </span>
            </Link>

            <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700 sm:gap-6">
              <Link href="/petitions" className="hover:text-navy-900">
                Petitions
              </Link>
              <Link href="/salary-survey" className="hover:text-navy-900">
                Salary Survey
              </Link>
              <Link href="/report-exclusion" className="hover:text-navy-900">
                Report Exclusion
              </Link>
              <Link href="/admin/moderation" className="hover:text-navy-900">
                Moderation
              </Link>
              <Link
                href="/auth/login"
                className="rounded-lg bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Sign In
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <p>
              EEEPEM — Ethiopian Engineers Employment &amp; Professional Equity Movement
            </p>
            <p>Verification • Advocacy • Data Transparency</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
