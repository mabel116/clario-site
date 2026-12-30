"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ClarioLogo } from "@/components/ClarioLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SIGN_IN, SIGN_UP } from "@/lib/links";

const NAV_LINKS = [
  { href: "/#features", label: "Features", desktopClass: "inline-flex" },
  { href: "/#offline", label: "Offline", desktopClass: "inline-flex" },
  {
    href: "/#how-it-works",
    label: "How it works",
    desktopClass: "hidden lg:inline-flex",
  },
  { href: "/#faq", label: "FAQ", desktopClass: "inline-flex" },
] as const;

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8"
      >
        <Link
          href="/"
          className={`inline-flex min-h-[44px] shrink-0 items-center rounded-xl ${FOCUS_RING}`}
        >
          <ClarioLogo variant="default" size="md" />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${item.desktopClass} min-h-[44px] items-center whitespace-nowrap rounded-xl px-3 text-sm font-medium text-body transition-colors duration-150 hover:text-ink ${FOCUS_RING}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={SIGN_IN}
            className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl px-3 text-sm font-medium text-body transition-colors duration-150 hover:text-ink ${FOCUS_RING}`}
          >
            Log in
          </a>
          <a
            href={SIGN_UP}
            className={`inline-flex h-11 items-center justify-center whitespace-nowrap rounded-xl bg-cobalt px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-cobalt-hover ${FOCUS_RING}`}
          >
            Start free
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={SIGN_UP}
            className={`inline-flex h-11 items-center justify-center whitespace-nowrap rounded-xl bg-cobalt px-3.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-cobalt-hover ${FOCUS_RING}`}
          >
            Start free
          </a>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-line bg-card text-body transition-colors duration-150 hover:bg-shelf hover:text-ink ${FOCUS_RING}`}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav-panel"
          className="border-t border-line bg-canvas md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-8">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`inline-flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-body transition-colors duration-150 hover:bg-shelf hover:text-ink ${FOCUS_RING}`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SIGN_IN}
              onClick={closeMenu}
              className={`inline-flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-body transition-colors duration-150 hover:bg-shelf hover:text-ink ${FOCUS_RING}`}
            >
              Log in
            </a>
            <div className="mt-2 flex items-center justify-between border-t border-line px-3 pt-3">
              <span className="text-sm font-medium text-muted">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
