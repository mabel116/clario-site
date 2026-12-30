import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy — Clario",
  description: "Placeholder privacy page pending owner review before launch.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-canvas text-body">
      <Navbar />

      <main
        id="main-content"
        className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28"
      >
        <h1 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
          Privacy Policy
        </h1>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
          <p className="text-base font-semibold">
            Placeholder — owner review required before public launch
          </p>
          <p className="mt-2 text-sm leading-6">
            This page is a temporary placeholder. Legal privacy terms have not
            been published yet and must be written and reviewed by the product
            owner before Clario opens broadly to the public.
          </p>
        </div>

        <p className="mt-8 text-base leading-7 text-body">
          Do not treat this placeholder as a final privacy policy or data
          handling commitment.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-xl text-sm font-medium text-link transition-colors duration-150 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            Back to home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
