---
name: clario-marketing
description: Design and build guide for clario-site, the standalone marketing website for Clario (offline-first money tracking for independent freelancers and solo service providers). Use for ANY work in clario-site — landing page, hero, navbar, screenshot frames, feature bento, FAQ, CTA band, footer, privacy and terms pages, copy, metadata, SEO, dark mode, mobile layout, motion, performance or review — even if the request is only "fix the spacing" or "tweak the headline". Not for the Clario app codebase; use clario-frontend there.
---

# Clario marketing site

The page has one job: an independent freelancer or solo service provider understands in five seconds that Clario tells them **who has paid, even offline**, and feels safe enough to start free. Sign-up, app and marketing site should feel like one product.

Where sources disagree: the shipped app's real behavior, then this skill, then visual references. Never resolve a conflict by inventing. Report it in one sentence.

## 1. Stance

A clear ledger with one bold cover. Spend the boldness on the cobalt hero and the real product inside it. Everything below is quiet, flat and exact.

| Reference | Borrow | Leave behind |
|---|---|---|
| Suprix, Outliner | Cobalt band, centered headline, product frame crossing the seam | Logo walls, testimonials, pricing, sparkles, indigo, slogan copy |
| Linear | Restraint, tight headline, real UI as the proof | Tilted 3D screenshot, dark-only page |
| Finaura | Product frame proportions | Announcement and hiring pills, AI panel, glow ribbons |
| PrimeStay | Airy feature cutouts | Italic serif accents, glass nav, soft shadows |
| TaskGo | Numbered steps beside a product visual | Clouds, floating role chips, counting stats, pricing |
| Melth | Customer's own questions, rounded closing panel | Scroll-pinned text and card carousel, founder letter |
| Slotbase | Split section header, UI cutout on a tinted panel above its title | Lime accent, photography, metrics, testimonials |
| UserJot | Flat cards holding small working pieces of UI | Italic serif, pull quotes, page length, feature index |
| Highseat | Specific headings, honest limits | Comparison table |

## 2. Stack and boundaries

- Separate repo and Vercel project `clario-site`. Next.js 16 App Router, TypeScript, React 19, **Tailwind CSS 3.4** (pin `tailwindcss@3.4`, `postcss`, and `autoprefixer`; scaffolding tools may install v4), `lucide-react` only, `next/font/google`, `next-themes`. Static generation on Vercel, not `output: "export"`.
- Next.js 16 notes: `next lint` and the `eslint` key in `next.config` were removed — set `"lint": "eslint ."` in `package.json`, and use `preload` instead of `priority` if an image must load eagerly.
- Windows PowerShell: run commands with `npm.cmd` (never bare `npm`).
- Server Components by default. Client code only for the theme toggle, mobile menu and, if needed, the header's scrolled state.
- Never add: Supabase, PowerSync, service worker, web manifest, secrets, or `overflow: hidden` on `html`/`body`.
- One app env var: `NEXT_PUBLIC_APP_URL`. Fail the build if it is missing or does not use `http:`/`https:`. `Start free` goes to `/sign-up`, `Log in` to `/sign-in`. Both are plain `<a>` links.
- `/privacy` and `/terms` live on this site.

```ts
// src/lib/links.ts
const rawAppUrl = process.env.NEXT_PUBLIC_APP_URL;
if (!rawAppUrl) throw new Error("NEXT_PUBLIC_APP_URL is required");

const parsed = new URL(rawAppUrl);
if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
  throw new Error("NEXT_PUBLIC_APP_URL must start with http:// or https://");
}

export const SIGN_UP = new URL("/sign-up", parsed).href;
export const SIGN_IN = new URL("/sign-in", parsed).href;
```

```js
// next.config.mjs: keep every *.vercel.app host out of search, before and after the custom domain
export default {
  async headers() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: ".*\\.vercel\\.app$" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
};
```

Do not block crawling in `robots.ts`; crawlers must fetch a page to see `noindex`. Add canonical URLs and `sitemap.ts` entries only with the real domain.

## 3. Tokens

```js
// tailwind.config.ts (darkMode MUST be top-level, NOT inside theme.extend)
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        shelf: "rgb(var(--shelf) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        nested: "rgb(var(--nested) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        body: "rgb(var(--body) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        link: "rgb(var(--link) / <alpha-value>)",
        cobalt: { DEFAULT: "#2563EB", hover: "#1D4ED8" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        wordmark: ["var(--font-instrument)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

```css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --canvas: 255 255 255;  --shelf: 249 250 251; --card: 255 255 255;
  --nested: 249 250 251;  --line: 229 231 235;  --ink: 17 24 39;
  --body: 55 65 81;       --muted: 107 114 128; --link: 37 99 235;
  --hero-from: #2563EB;   --hero-to: #1D4ED8;
  color-scheme: light;
}
.dark {
  --canvas: 9 9 11;       --shelf: 18 18 21;    --card: 24 24 27;
  --nested: 28 28 33;     --line: 39 39 42;     --ink: 255 255 255;
  --body: 228 228 231;    --muted: 161 161 170; --link: 96 165 250;
  --hero-from: #1D4ED8;   --hero-to: #172554;
  color-scheme: dark;
}
```

- `ThemeProvider attribute="class" defaultTheme="system" enableSystem`; put `suppressHydrationWarning` on `<html>`.
- No `slate-*`, no `indigo-*`, no raw hex in components (the copied logo SVG is the only exception; hero gradient reads `--hero-from` / `--hero-to`).
- Status pills always pair a dot, text and color:

| State | Classes |
|---|---|
| Paid / Received / Connected | `bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20` |
| Unpaid / Sent | same pattern, `amber` |
| Partially Paid / Syncing-queued | same pattern, `blue` |
| Overdue, Reversal | same pattern, `rose` |
| Draft / Offline idle | `bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700` |

### Contrast rules
- On cobalt, all text is **pure white**. `blue-100` is only 4.24:1 on `#2563EB`, and white with opacity is weaker than it looks.
- In dark mode, blue text uses `link` (`#60a5fa`). `#2563EB` text on `#09090b` is 3.85:1.
- White on `#3b82f6` is 3.68:1, so solid buttons stay `#2563EB`.

## 4. Type and spacing

`Inter` for everything; `Instrument_Sans` 600 for the wordmark only. No italics or serifs in headlines, no uppercase eyebrows, no single highlighted word.

| Role | Classes |
|---|---|
| Hero h1 | `text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[4rem] lg:leading-[1.05] font-semibold tracking-[-0.03em] text-balance` |
| Section h2 | `text-3xl lg:text-[2.5rem] leading-tight font-semibold tracking-[-0.02em] text-balance` |
| Card h3 | `text-xl font-semibold tracking-tight` |
| Lead | `text-lg leading-8 max-w-[36rem] text-pretty` |
| Body | `text-base leading-7` |
| Small | `text-sm leading-6` |

- Every amount and date gets `tabular-nums`.
- Container: `mx-auto max-w-6xl px-5 sm:px-8`. Sections: `py-20 lg:py-28`. Card gaps: `gap-4 lg:gap-6`.
- Buttons and inputs `rounded-xl`; cards `rounded-2xl border border-line`. No card shadows, no `backdrop-blur`.
- Marketing buttons are `h-12 px-5 text-sm font-medium`; the navbar button is `h-11 px-3.5 sm:px-5`.
- Button labels are exactly `Start free`, `Log in` and `See how it works`. Headlines and headings are sentence case.

## 5. Page order

1. **Navbar**
2. **Hero** with desktop browser frame and mobile parity inset (`lg+`)
3. **Problem** asymmetric editorial ledger (`01`, `02`, `03`)
4. **Built for solo work** philosophy & boundaries (`Built for` vs `Deliberately not`)
5. **Product spotlight & capabilities** (`id="features"`, full-width Dashboard card + 2×2 bento)
6. **Offline-first lifecycle** (`id="offline"`, Matte Obsidian 3-step band)
7. **How it works** (`id="how-it-works"`)
8. **FAQ** (`id="faq"`, split sticky header + 9-item native accordion)
9. **Closing CTA and footer**

Do not add sections.

### Navbar
`sticky top-0 z-40 h-16`, solid `bg-canvas` with `border-b border-line`. Inner row uses `mx-auto max-w-6xl h-full px-4 sm:px-8 flex items-center justify-between gap-3` so `320px` viewports stay comfortable without wrapping. Logo lockup left; `Features`, `Offline`, `How it works` (`hidden lg:inline-flex`), `FAQ` center; `Log in` and `Start free` right. Below `md`: logo, `Start free`, 44×44px menu button. The menu holds all 4 anchors, `Log in` and the theme toggle; it closes on link click and Esc, and returns focus. Give section targets `scroll-mt-20`.

**Logo:** Copy `src/components/ClarioLogo.tsx` from the Clario app repo (stripping any app-only imports like `next/link` if it wraps a link) so both `default` (32×32 `#2563EB` rounded square, `rx="6"`, white notched C-ring, `Clario` in `font-wordmark font-semibold`) and `inverse` (white square, blue mark, white word) variants stay exact. `public/clario-icon.svg` only holds the default blue-badge icon, not the inverse mark.

### Hero
Centered. Order: headline, lead, buttons, one plain line, product frame (desktop browser frame + bottom-right mobile parity inset on `lg+`; plain phone frame below `md`).

- h1: **Know who has paid — even offline.**
- Lead: "Keep clients, invoices, and payments on your device so you always see what's paid and what's still owed — even when your connection drops."
- Buttons: `Start free` (`bg-white text-blue-700 hover:bg-blue-50`), `See how it works` (`border border-white/50 hover:bg-white/10 text-white`).
- Line below: "Free to use · Continue with Google"
- Background: `bg-[linear-gradient(180deg,var(--hero-from)_0%,var(--hero-to)_100%)]` (deepens downward, so contrast only improves). This is the only gradient on the page. No grids, particles or orbs.
- Padding `pt-16 lg:pt-24`. **Seam:** the cobalt ends about 40% down the frame. Build it with the frame inside the hero wrapper and an absolutely positioned `bg-canvas` layer behind the bottom 60%, so it cannot drift as the image resizes. No negative-margin guesswork, no overflow.

### Problem (Asymmetric Editorial Ledger)
Split 12-col layout (`lg:col-span-5` headline + lead left, `lg:col-span-7` hairline-divided `<ol>` of `01`, `02`, `03` right, no equal icon cards).

| # | Heading | Line |
|---|---|---|
| `01` | Payment info scattered everywhere | Did they pay the deposit? Checking bank alerts, chat threads, emails, and a half-updated spreadsheet just to be sure. |
| `02` | Records locked behind a loading screen | Opening a cloud app on patchy Wi-Fi, on a commute, or mid-client message only to stare at a spinner when you just need one balance. |
| `03` | Accounting suites built for finance departments | Navigating tax categories, payroll, and team seats you never use just to answer whether one invoice is settled. |

### Built for solo work
Quiet `bg-shelf` contrast band with no screenshot, separating the Hero and Spotlight frames. Split two-column bordered card: `Built for` (`Check` icon) vs `Deliberately not` (`Minus` icon).

### Product spotlight & capabilities
Section header splits on `lg`: h2 left ("See where you stand financially at a glance."), one short paragraph right; stacked below.
- **Tier 1:** Full-width two-tone Dashboard spotlight card (`feature-dashboard-light.png`) with checklist (grouped by currency, Needs Attention overdue invoices, Recent activity).
- **Tier 2:** Grid `grid grid-cols-1 lg:grid-cols-12`, spans 7 / 5 on row one, 5 / 7 on row two. Two-tone Clario card anatomy (`bg-shelf` visual well with `border-b border-line`, `bg-card` copy footer).

| Card | Must show | Copy |
|---|---|---|
| Each currency on its own line | Separate NGN and USD balances, never a total | Balances stay grouped separately by currency and are never added together with invented exchange rates. 12 currencies supported — and multi-currency controls stay hidden if you only bill in one. |
| Honest payment ledger & reversals | Ledger rows, one `mobile_money` shown as "Mobile money", one reversal | Record full or partial manual payments across cash, bank transfer, card, mobile money, or other. Mistakes are fixed with reversal entries so history stays traceable, and invoice line items lock once payments exist. |
| Client context beside the money | Drawer tabs `Invoices`, `Payments`, `Links`, `Notes`, outstanding balance | Keep labeled links (Figma, Drive, contracts) and private notes right inside each client's drawer alongside Invoices, Payments, and outstanding balance. External links only — no file uploads. |
| Invoice PDFs created on your device | A generated PDF page | Generate clean invoice PDFs directly on your device without needing a connection, then share them however you talk to clients. Private internal notes stay off the exported PDF. |

### Offline-first lifecycle
Full width, `dark bg-shelf border-y border-line` on the section: it stays obsidian in the light theme and still separates from the `#09090b` page in the dark one. **Tailwind v3.4 gotcha:** `dark:` utility prefixes only match *descendants* of `.dark`, never the `<section>` element itself — rely on the CSS-var tokens (`bg-shelf`, `border-line`, `text-ink`, `text-body`, `text-muted`) directly.

- h2: "Your records stay with you when the signal doesn't."
- Connected 3-step lifecycle (`01` **Sign in & sync once** / `Connected` emerald pill, `02` **View & update offline** / `Offline` zinc pill, `03` **Reconnect & sync** / `2 queued` blue pill).
- Honest note: offline access requires an initial online sign-in and sync; wait for queued changes to finish syncing before switching devices or clearing browser data.
- PWA line: "Installable on phone & desktop."

### How it works
An `<ol>` of three (`01`, `02`, `03` in `tabular-nums`): **Add a client and currency**, **Create an invoice and share the PDF**, **Record payments as they arrive**. On `lg`, visual sequence on the left (`lg:col-span-7`) and steps on the right (`lg:col-span-5`); on mobile steps come first. Follow one demo invoice (`Harbor Design Co.`) through `Draft` (`zinc`), `Sent` (`amber`), and `Paid` (`emerald`).

### FAQ
Split editorial layout (`lg:col-span-4 lg:sticky lg:top-24` heading left, `lg:col-span-8` native `<details>`/`<summary>` accordion right: no JavaScript, keyboard support built in, `summary` is `min-h-[52px]` with rotating chevron).

1. **Who is Clario designed for?** Independent freelancers and solo service providers working directly with clients — including designers, developers, writers, marketers, and consultants. It is built for one person, not teams.
2. **Is Clario an accounting app?** No. Clario tracks clients, invoices, manual payments, and outstanding balances. It does not include payroll, tax filing, bank feeds, or double-entry reports.
3. **Can I manage clients in different currencies?** Yes. Clario supports 12 currencies (NGN, USD, EUR, GBP, KES, GHS, ZAR, CAD, AUD, INR, JPY, and KRW) and keeps each balance grouped separately without blending totals or inventing exchange rates. Single-currency users don't see extra multi-currency clutter.
4. **Does Clario automatically collect payments?** No. You record payments manually across cash, bank transfer, card, mobile money, or other. There is no online checkout, payment link, or processor fee.
5. **What happens when I'm offline?** After your first online sign-in and sync, you can view records, add clients, draft invoices, create PDFs, and record payments without a connection. Changes stay queued on your device and sync when you reconnect.
6. **Where is my information stored?** Clario keeps a local SQLite copy on your device so records stay reachable offline, and syncs updates to a cloud Postgres database (Supabase via PowerSync) when you're connected. Avoid clearing browser data or switching devices until queued changes finish syncing. (Owner review pending alongside `/privacy`.)
7. **Can I use Clario on my phone and computer?** Yes. Clario is an installable web app (PWA) for mobile and desktop browsers, with both Light Mode and Dark Mode.
8. **Is Clario free?** Yes, Clario is currently free to use.
9. **How do I sign up?** Continue with Google. Public email sign-up isn't open yet while we verify our sending domain.

### Closing CTA and footer
Flat `bg-cobalt` panel inset in the container (`rounded-2xl`), inverse logo, h2 "See what you're still owed.", one white `Start free` button, microcopy "Free to use · Continue with Google". Footer: logo, `Privacy`, `Terms`, `Log in`, `Start free`, a compact `44×44px` **theme toggle** button (so desktop users can switch Light/Dark too), and the current year. No email capture, no social icons without real accounts.

## 6. Screenshots

The product is the only imagery. Use real app screens, not hand-built imitations or stock art.

- A person captures them. The coding agent never drives a browser or signs in. Until files arrive, render a correctly sized, clearly labelled placeholder and list it as a launch blocker.
- Demo data only: natural invented names (`Kora Studio`, `Harbor Design Co.`), no real emails, numbers or clients. Figures must be consistent across every shot (invoice total minus payments equals balance).
- Capture list (12 total):
  - Hero desktop dashboard: 1440×900 at 2x, light and dark
  - Hero mobile dashboard: 390×844 at 3x, light and dark
  - Features spotlight dashboard: 1440×900 at 2x (`feature-dashboard-light.png`)
  - Features bento: 1 crop per bento card (4 total)
  - How it works: 3 cropped states of the same demo invoice (`Draft` → `Sent` → `Paid`)
- **Browser frame:** `rounded-2xl border border-line bg-card`, 36px bar with three gray dots, no fake URL or toolbar icons.
- **Phone:** below `md`, show the mobile capture in a plain rounded border, `max-w-[300px]`. A shrunken desktop dashboard is unreadable.
- Use `next/image` with real dimensions and `sizes`. Render light and dark images with `dark:hidden` and `hidden dark:block`; keep both lazy by default so the hidden one is not fetched. If mobile LCP measures above 2.5s, switch only the hero frame to an eager theme-matched render (`preload` on Next.js 16). Never set `preload` on both hidden and visible images.
- Alt text says what the screen shows, for example "Clario dashboard showing outstanding balances listed separately by currency".

## 7. Copy and honesty

Voice: calm, plain, specific. Name what the person does and sees. No "AI-powered", "revolutionize", "seamless", "effortless", "10x", exclamation marks or fake urgency.

**Allowed claims:** offline use after first sync; local records and queued changes; 12 currencies (NGN, USD, EUR, GBP, KES, GHS, ZAR, CAD, AUD, INR, JPY, KRW); manual full or part payments by cash, bank transfer, card, mobile money or other; reversals; invoice statuses; financial line items lock once paid against, while due date and notes stay editable; on-device PDFs; the four-tab client drawer with links; installable PWA; light and dark; 3-step onboarding.

**Never show or imply:** pricing tiers or upgrades; testimonials, ratings, quotes, logos, user counts or statistics; funding or hiring banners; checkout, payment links or bank sync; file uploads; recurring invoices, installments, tax or discount automation; revenue charts across years; teams, client portals, expenses, automated or AI reminders; any total that mixes currencies.

**Check before claiming**
- **Speed:** do not write "instant", "no spinners" or a load time until it is measured on a large account, on a cold first load as well as a repeat visit. Saved snapshots and live data are different things.
- **Offline:** never imply a first visit or first sign-in works without a connection.
- **Email sign-up:** advertise Google only until Resend domain verification is done and a real email sign-up has been tested. Never advertise password reset until it completes end to end.
- **PDF sharing:** say "share the PDF", not "send from Clario".

`/privacy` and `/terms` need text the owner has reviewed. Do not generate legal promises and publish them as final; a placeholder is a launch blocker.

## 8. Accessibility, motion, performance

- 375px: no horizontal scroll. Grids use `min-w-0`; fix the cause of overflow rather than hiding it. Test 320px too.
- Every control, including footer links and the theme toggle, is at least 44×44px.
- One h1, ordered headings, `header`/`nav`/`main`/`footer`, a skip link.
- Focus: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt`; use `outline-white` on cobalt.
- Motion: color transitions on hover and focus (150ms), the FAQ chevron, the menu. At most one short fade and 8px rise on the hero frame, inside `motion-safe:`. The h1 never starts hidden. No loops, parallax, marquees, counters, scroll-pinned sections or per-section scroll reveals. All content is visible without waiting for an animation; reference sites showed blank or half-faded screens mid-scroll.
- Targets on a mid-range phone: LCP under 2.5s, CLS under 0.1, INP under 200ms. No animation library, video or heavy blur.
- Metadata: set `metadataBase` (using `NEXT_PUBLIC_SITE_URL`, or `https://${process.env.VERCEL_URL}` on previews, falling back to `http://localhost:3000`), title "Clario: know who has paid, even offline", a factual description, and `src/app/opengraph-image.png` made from the logo and headline.

## 9. Done means

- [ ] Both themes, plus system switching, at 320, 375, 768, 1280 and 1440px.
- [ ] Keyboard-only pass: skip link, menu, FAQ, desktop footer & mobile menu theme toggle.
- [ ] CTA links resolve to the app's `/sign-up` and `/sign-in`; no app-origin legal links.
- [ ] `curl -I` on the `vercel.app` URL shows `X-Robots-Tag: noindex, nofollow`.
- [ ] No claim outside section 7; no invented proof; no mixed-currency figure.
- [ ] Type-check, `lint` (`eslint .`), and `npm.cmd run build` output pasted raw (running `build` in `clario-site` is safe — it has no shared `.next` cache with the Clario app).
- [ ] Report separates what was run from what a person still has to check by eye, and lists launch blockers. Do not claim anything visual is verified.