import Link from "next/link";
import { ClarioLogo } from "@/components/ClarioLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SIGN_IN, SIGN_UP } from "@/lib/links";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line bg-canvas lg:mt-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className={`inline-flex min-h-[44px] w-fit items-center rounded-xl ${FOCUS_RING}`}
          >
            <ClarioLogo variant="default" size="md" />
          </Link>
          <p className="text-sm tabular-nums text-muted">
            © {year} Clario
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <Link
            href="/privacy"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium text-body transition-colors duration-150 hover:text-ink ${FOCUS_RING}`}
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium text-body transition-colors duration-150 hover:text-ink ${FOCUS_RING}`}
          >
            Terms
          </Link>
          <a
            href={SIGN_IN}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium text-body transition-colors duration-150 hover:text-ink ${FOCUS_RING}`}
          >
            Log in
          </a>
          <a
            href={SIGN_UP}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium text-link transition-colors duration-150 hover:underline ${FOCUS_RING}`}
          >
            Start Free
          </a>
          <div className="ml-1">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
