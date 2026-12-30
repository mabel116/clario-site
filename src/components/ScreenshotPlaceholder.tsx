import { ImageIcon } from "lucide-react";

export interface ScreenshotPlaceholderProps {
  /** Target asset path under public/images/, e.g. "hero-dashboard-light.png" */
  filename: string;
  /** Optional dark-theme counterpart filename under public/images/ */
  darkFilename?: string;
  /** Expected capture resolution and DPR, e.g. "1440×900 @ 2x" */
  dimensions: string;
  /** Plain description of what the real sanitized demo capture must show */
  description: string;
  /** Tailwind aspect ratio class matching the target capture */
  aspectClass: string;
  /** Optional short label displayed in the top pill (e.g. "Draft", "Sent", "Paid") */
  stageLabel?: string;
  /** Optional Tailwind classes for the stage pill */
  stageClassName?: string;
  /** Compact padding for smaller bento or mobile frames */
  compact?: boolean;
}

/**
 * Placeholder frame for real Clario screenshots (launch blocker until real
 * captures replace these).
 *
 * Swap pattern using `next/image`:
 * ```tsx
 * <Image
 *   src="/images/hero-dashboard-light.png"
 *   alt="Clario dashboard showing outstanding balances listed separately by currency"
 *   width={1440}
 *   height={900}
 *   sizes="(min-width: 1024px) 1088px, 100vw"
 *   className="block w-full h-auto dark:hidden"
 * />
 * <Image
 *   src="/images/hero-dashboard-dark.png"
 *   alt="Clario dashboard showing outstanding balances listed separately by currency"
 *   width={1440}
 *   height={900}
 *   sizes="(min-width: 1024px) 1088px, 100vw"
 *   className="hidden w-full h-auto dark:block"
 * />
 * ```
 * Keep both lazy by default so the hidden theme image is not fetched.
 * Only if hero mobile LCP exceeds 2.5s, switch the hero frame to an eager
 * theme-matched render using `preload` (Next.js 16) — never set `preload`
 * on both hidden and visible images.
 */
export function ScreenshotPlaceholder({
  filename,
  darkFilename,
  dimensions,
  description,
  aspectClass,
  stageLabel,
  stageClassName,
  compact = false,
}: ScreenshotPlaceholderProps) {
  return (
    <figure
      className={`relative flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-line bg-nested text-center text-muted ${aspectClass} ${
        compact ? "p-4" : "p-6 sm:p-8"
      }`}
    >
      {stageLabel ? (
        <span
          className={`mb-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
            stageClassName ??
            "border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-500/20 dark:bg-zinc-500/10 dark:text-zinc-400"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-current"
          />
          {stageLabel}
        </span>
      ) : null}

      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-muted">
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </div>

      <p className="font-mono text-xs font-medium text-ink">
        public/images/{filename}
      </p>
      {darkFilename ? (
        <p className="mt-0.5 font-mono text-xs text-muted">
          dark: public/images/{darkFilename}
        </p>
      ) : null}
      <p className="mt-1.5 text-xs font-medium tabular-nums text-muted">
        {dimensions}
      </p>
      <figcaption className="mt-2 max-w-md text-xs leading-5 text-body sm:text-sm sm:leading-6">
        {description}
      </figcaption>
    </figure>
  );
}
