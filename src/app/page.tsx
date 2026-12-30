import { Check, ChevronDown, Minus, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { ClarioLogo } from "@/components/ClarioLogo";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScreenshotPlaceholder } from "@/components/ScreenshotPlaceholder";
import { SIGN_UP } from "@/lib/links";

const PROBLEMS = [
  {
    number: "01",
    heading: "Payment info scattered everywhere",
    line: "Did they pay the deposit? Checking bank alerts, chat threads, emails, and a half-updated spreadsheet just to be sure.",
    headingClass: "text-xl font-semibold tracking-tight text-ink",
  },
  {
    number: "02",
    heading: "Records locked behind a loading screen",
    line: "Opening a cloud app on patchy Wi-Fi, on a commute, or mid-client message only to stare at a spinner when you just need one balance.",
    headingClass: "text-lg font-semibold tracking-tight text-ink",
  },
  {
    number: "03",
    heading: "Accounting suites built for finance departments",
    line: "Navigating tax categories, payroll, and team seats you never use just to answer whether one invoice is settled.",
    headingClass: "text-lg font-semibold tracking-tight text-ink",
  },
] as const;

const BUILT_FOR = [
  "Designers, developers, writers, marketers, consultants, and other solo service providers",
  "Managing multiple clients, deposits, and partial payments independently",
  "Real-world billing across separate currencies without fake conversions",
  "Checking balances when Wi-Fi or mobile data drops",
] as const;

const DELIBERATELY_NOT = [
  "Not a team accounting suite, payroll tool, or tax filer",
  "Not a payment processor or bank-account sync",
  "Not a cluttered CRM or file-upload drive",
  "Manual payment tracking, no processor fees, one clear view",
] as const;

const DASHBOARD_POINTS = [
  "Outstanding balances grouped by currency",
  "Overdue invoices surfaced under Needs Attention",
  "Recent activity combining invoices and payments",
] as const;

const FEATURES = [
  {
    spanClass: "lg:col-span-7",
    heading: "Each currency on its own line",
    copy: "Balances stay grouped separately by currency and are never added together with invented exchange rates. 12 currencies supported — and multi-currency controls stay hidden if you only bill in one.",
    filename: "feature-currencies.png",
    dimensions: "1200×720 @ 2x (crop)",
    description:
      "Real crop showing separate NGN and USD outstanding balances for demo clients (Kora Studio, Harbor Design Co.) with no combined total.",
    aspectClass: "aspect-[16/9]",
  },
  {
    spanClass: "lg:col-span-5",
    heading: "Honest payment ledger & reversals",
    copy: "Record full or partial manual payments across cash, bank transfer, card, mobile money, or other. Mistakes are fixed with reversal entries so history stays traceable, and invoice line items lock once payments exist.",
    filename: "feature-payments.png",
    dimensions: "960×720 @ 2x (crop)",
    description:
      "Real crop of ledger rows showing one mobile_money row labeled “Mobile money” and one Reversal entry.",
    aspectClass: "aspect-[4/3]",
  },
  {
    spanClass: "lg:col-span-5",
    heading: "Client context beside the money",
    copy: "Keep labeled links (Figma, Drive, contracts) and private notes right inside each client's drawer alongside Invoices, Payments, and outstanding balance. External links only — no file uploads.",
    filename: "feature-client-drawer.png",
    dimensions: "960×720 @ 2x (crop)",
    description:
      "Real crop of the client drawer showing tabs Invoices, Payments, Links, and Notes alongside the outstanding balance.",
    aspectClass: "aspect-[4/3]",
  },
  {
    spanClass: "lg:col-span-7",
    heading: "Invoice PDFs created on your device",
    copy: "Generate clean invoice PDFs directly on your device without needing a connection, then share them however you talk to clients. Private internal notes stay off the exported PDF.",
    filename: "feature-pdf.png",
    dimensions: "1200×720 @ 2x (crop)",
    description:
      "Real crop of a generated invoice PDF page for a sanitized demo client with internal notes excluded.",
    aspectClass: "aspect-[16/9]",
  },
] as const;

const OFFLINE_LIFECYCLE = [
  {
    number: "01",
    label: "Connected",
    pillClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    dotClass: "bg-emerald-500 dark:bg-emerald-400",
    Icon: Wifi,
    heading: "Sign in & sync once",
    copy: "Connect on your first visit so your clients, invoices, and payment history download to your device.",
  },
  {
    number: "02",
    label: "Offline",
    pillClass:
      "border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    dotClass: "bg-zinc-500 dark:bg-zinc-400",
    Icon: WifiOff,
    heading: "View & update offline",
    copy: "Browse balances, add clients, draft invoices, create PDFs, and record payments without waiting for a signal.",
  },
  {
    number: "03",
    label: "2 queued",
    pillClass:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400",
    dotClass: "bg-blue-500 dark:bg-blue-400",
    Icon: RefreshCw,
    heading: "Reconnect & sync",
    copy: "Changes wait in your local queue and sync back up automatically once your connection returns.",
  },
] as const;

const STEPS = [
  {
    number: "01",
    heading: "Add a client and currency",
    copy: "Save who you're working with, their preferred currency, and optional project links.",
  },
  {
    number: "02",
    heading: "Create an invoice and share the PDF",
    copy: "Draft clean line items, download the PDF, share it by email or chat, and mark it sent.",
  },
  {
    number: "03",
    heading: "Record payments as they arrive",
    copy: "Log full or partial payments anytime — online or off — so every client balance stays accurate.",
  },
] as const;

const HOW_IT_WORKS_VISUALS = [
  {
    stageLabel: "Draft",
    stageClassName:
      "border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    filename: "how-it-works-draft.png",
    dimensions: "1200×520 @ 2x (crop)",
    description:
      "Sanitized demo invoice for Harbor Design Co. in Draft status with clean line items.",
  },
  {
    stageLabel: "Sent",
    stageClassName:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400",
    filename: "how-it-works-sent.png",
    dimensions: "1200×520 @ 2x (crop)",
    description:
      "The exact same Harbor Design Co. invoice after downloading the PDF and marking it Sent.",
  },
  {
    stageLabel: "Paid",
    stageClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    filename: "how-it-works-paid.png",
    dimensions: "1200×520 @ 2x (crop)",
    description:
      "The exact same Harbor Design Co. invoice once recorded as Paid (total minus payments equals balance).",
  },
] as const;

const FAQS = [
  {
    question: "Who is Clario designed for?",
    answer:
      "Independent freelancers and solo service providers working directly with clients — including designers, developers, writers, marketers, and consultants. It is built for one person, not teams.",
  },
  {
    question: "Is Clario an accounting app?",
    answer:
      "No. Clario tracks clients, invoices, manual payments, and outstanding balances. It does not include payroll, tax filing, bank feeds, or double-entry reports.",
  },
  {
    question: "Can I manage clients in different currencies?",
    answer:
      "Yes. Clario supports 12 currencies (NGN, USD, EUR, GBP, KES, GHS, ZAR, CAD, AUD, INR, JPY, and KRW) and keeps each balance grouped separately without blending totals or inventing exchange rates. Single-currency users don't see extra multi-currency clutter.",
  },
  {
    question: "Does Clario automatically collect payments?",
    answer:
      "No. You record payments manually across cash, bank transfer, card, mobile money, or other. There is no online checkout, payment link, or processor fee.",
  },
  {
    question: "What happens when I'm offline?",
    answer:
      "After your first online sign-in and sync, you can view records, add clients, draft invoices, create PDFs, and record payments without a connection. Changes stay queued on your device and sync when you reconnect.",
  },
  // TODO(owner-review): Verify final data export/deletion wording alongside /privacy before removing noindex.
  {
    question: "Where is my information stored?",
    answer:
      "Clario keeps a local SQLite copy on your device so records stay reachable offline, and syncs updates to a cloud Postgres database (Supabase via PowerSync) when you're connected. Avoid clearing browser data or switching devices until queued changes finish syncing.",
  },
  {
    question: "Can I use Clario on my phone and computer?",
    answer:
      "Yes. Clario is an installable web app (PWA) for mobile and desktop browsers, with both Light Mode and Dark Mode.",
  },
  {
    question: "Is Clario free?",
    answer: "Yes, Clario is currently free to use.",
  },
  {
    question: "How do I sign up?",
    answer:
      "Continue with Google. Public email sign-up isn't open yet while we verify our sending domain.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-body">
      {/* Band 1: Navbar */}
      <Navbar />

      <main id="main-content">
        {/* Band 2: Hero (Outcome + Differentiator + Desktop & Mobile Proof) */}
        <section className="relative bg-[linear-gradient(180deg,var(--hero-from)_0%,var(--hero-to)_100%)] pt-16 lg:pt-24">
          <div className="mx-auto max-w-6xl px-5 pb-12 text-center sm:px-8 lg:pb-16">
            <h1 className="mx-auto max-w-4xl text-balance text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
              Know who has paid — even offline.
            </h1>
            <p className="mx-auto mt-6 max-w-[38rem] text-pretty text-lg leading-8 text-white">
              Keep clients, invoices, and payments on your device so you always
              see what&apos;s paid and what&apos;s still owed — even when your
              connection drops.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={SIGN_UP}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-medium text-blue-700 transition-colors duration-150 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start free
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/50 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See how it works
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-white">
              Free to use · Continue with Google
            </p>
          </div>

          {/* Cobalt ends roughly 40% down the product frame without negative margins */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-canvas"
            />
            <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
              <div className="motion-safe:animate-hero-rise relative lg:pb-8">
                {/* Desktop browser frame */}
                <div className="hidden overflow-hidden rounded-2xl border border-line bg-card md:block">
                  <div
                    aria-hidden="true"
                    className="flex h-9 items-center gap-1.5 border-b border-line bg-shelf px-4"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                  </div>
                  <div className="p-3 sm:p-4">
                    <ScreenshotPlaceholder
                      filename="hero-dashboard-light.png"
                      darkFilename="hero-dashboard-dark.png"
                      dimensions="1440×900 @ 2x"
                      description="Clario dashboard showing outstanding balances listed separately by currency using sanitized demo data (Kora Studio, Harbor Design Co.)."
                      aspectClass="aspect-[16/10]"
                    />
                  </div>
                </div>

                {/* Mobile parity inset overlapping bottom-right edge of desktop frame (lg+) */}
                <div className="hidden lg:absolute lg:bottom-0 lg:right-6 lg:z-20 lg:block lg:w-[220px] xl:right-8 xl:w-[248px]">
                  <div className="overflow-hidden rounded-[24px] border border-line bg-card p-1.5">
                    <ScreenshotPlaceholder
                      filename="hero-dashboard-mobile-light.png"
                      darkFilename="hero-dashboard-mobile-dark.png"
                      dimensions="390×844 @ 3x"
                      description="Mobile dashboard with separate currency balances."
                      aspectClass="aspect-[9/19]"
                      size="inset"
                    />
                  </div>
                </div>

                {/* Mobile viewport frame (< md) */}
                <div className="mx-auto max-w-[300px] overflow-hidden rounded-2xl border border-line bg-card p-2 md:hidden">
                  <ScreenshotPlaceholder
                    filename="hero-dashboard-mobile-light.png"
                    darkFilename="hero-dashboard-mobile-dark.png"
                    dimensions="390×844 @ 3x"
                    description="Mobile Clario dashboard showing separate currency balances and recent demo invoices."
                    aspectClass="aspect-[9/19]"
                    size="compact"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: The Problem (Asymmetric Editorial Ledger) */}
        <section className="border-b border-line bg-canvas py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="min-w-0 lg:col-span-5">
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
                  When payment details live in four places, guessing becomes
                  part of the job.
                </h2>
                <p className="mt-4 max-w-[36rem] text-pretty text-base leading-7 text-body">
                  Independent workers rarely struggle to do the work — it&apos;s
                  checking what has landed and what&apos;s still open without
                  losing time.
                </p>
              </div>

              <ol className="min-w-0 divide-y divide-line border-y border-line lg:col-span-7">
                {PROBLEMS.map((item) => (
                  <li
                    key={item.number}
                    className="flex min-w-0 items-start gap-5 py-7 first:pt-6 last:pb-6 sm:gap-6"
                  >
                    <span className="shrink-0 pt-1 text-sm font-medium tabular-nums text-muted">
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className={item.headingClass}>{item.heading}</h3>
                      <p className="mt-2 text-base leading-7 text-body">
                        {item.line}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Band 4: Built for Solo Work (Editorial Philosophy & Boundaries) */}
        <section className="border-b border-line bg-shelf py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:col-span-7 lg:text-[2.5rem]">
                One calm workspace for solo client work — not another accounting
                suite.
              </h2>
              <p className="text-pretty text-base leading-7 text-body lg:col-span-5">
                Clario puts clients, invoices, payments, and outstanding
                balances in one focused place, and deliberately leaves out the
                rest.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-2">
              <div className="min-w-0 border-b border-line p-6 sm:p-8 md:border-b-0 md:border-r">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Built for
                </h3>
                <ul className="mt-6 space-y-4">
                  {BUILT_FOR.map((item) => (
                    <li
                      key={item}
                      className="flex min-w-0 items-start gap-3 text-base leading-7 text-body"
                    >
                      <Check
                        className="mt-1.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 bg-shelf p-6 sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Deliberately not
                </h3>
                <ul className="mt-6 space-y-4">
                  {DELIBERATELY_NOT.map((item) => (
                    <li
                      key={item}
                      className="flex min-w-0 items-start gap-3 text-base leading-7 text-body"
                    >
                      <Minus
                        className="mt-1.5 h-4 w-4 shrink-0 text-muted"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Band 5: Product Spotlight & Capabilities */}
        <section id="features" className="scroll-mt-20 bg-canvas py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:col-span-7 lg:text-[2.5rem]">
                See where you stand financially at a glance.
              </h2>
              <p className="text-pretty text-base leading-7 text-body lg:col-span-5">
                Start with what&apos;s still owed. Every supporting tool in
                Clario exists to keep those balances honest.
              </p>
            </div>

            {/* Tier 1: Full-width Lead Spotlight Card */}
            <article className="mb-4 mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-card lg:mb-6 lg:grid-cols-12">
              <div className="flex min-w-0 flex-col justify-between gap-6 border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    Dashboard and outstanding tracking
                  </h3>
                  <p className="mt-3 text-base leading-7 text-body">
                    Open Clario to see outstanding balances, payments received,
                    overdue invoices, and what needs attention — without digging
                    through folders or spreadsheets.
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm leading-6 text-body">
                  {DASHBOARD_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex min-w-0 items-center bg-shelf p-5 sm:p-8 lg:col-span-7">
                <ScreenshotPlaceholder
                  filename="feature-dashboard-light.png"
                  dimensions="1440×900 @ 2x (spotlight)"
                  description="Dashboard spotlight showing metric cards, Needs Attention table, and Recent activity for fictional demo clients (Kora Studio, Harbor Design Co.) with separate currency balances and zero blended totals."
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </article>

            {/* Tier 2: 4 Supporting Cards */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
              {FEATURES.map((feature) => (
                <article
                  key={feature.filename}
                  className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-card ${feature.spanClass}`}
                >
                  <div className="overflow-hidden border-b border-line bg-shelf p-5 sm:p-6">
                    <ScreenshotPlaceholder
                      filename={feature.filename}
                      dimensions={feature.dimensions}
                      description={feature.description}
                      aspectClass={feature.aspectClass}
                      size="compact"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {feature.heading}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-body">
                      {feature.copy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 6: Offline-First Lifecycle (Matte Obsidian; no dark: prefixes on section itself) */}
        <section
          id="offline"
          className="dark scroll-mt-20 border-y border-line bg-shelf py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
                Your records stay with you when the signal doesn&apos;t.
              </h2>
              <p className="mt-4 text-pretty text-base leading-7 text-body">
                After your first sign-in and sync, your device holds your
                working copy — so flaky connections stop pausing your day.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-3">
              {OFFLINE_LIFECYCLE.map(({ number, label, pillClass, dotClass, Icon, heading, copy }) => (
                <div
                  key={number}
                  className="flex min-w-0 flex-col gap-5 border-b border-line p-6 last:border-b-0 sm:p-8 md:border-b-0 md:border-r md:last:border-r-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium tabular-nums text-muted">
                      {number}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tabular-nums ${pillClass}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${dotClass}`}
                      />
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {heading}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-body">
                      {copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 text-sm leading-6 text-muted sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl">
                Offline access requires an initial online sign-in and sync. Wait
                for queued changes to finish syncing before switching devices or
                clearing browser data.
              </p>
              <p className="shrink-0 font-medium text-ink">
                Installable on phone &amp; desktop.
              </p>
            </div>
          </div>
        </section>

        {/* Band 7: How It Works */}
        <section
          id="how-it-works"
          className="scroll-mt-20 border-b border-line bg-canvas py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
                  How it works
                </h2>

                <ol className="mt-10 divide-y divide-line border-y border-line">
                  {STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="flex min-w-0 items-start gap-4 py-6"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-shelf text-xs font-semibold tabular-nums text-ink">
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold tracking-tight text-ink">
                          {step.heading}
                        </h3>
                        <p className="mt-2 text-base leading-7 text-body">
                          {step.copy}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="order-2 flex min-w-0 flex-col gap-4 lg:order-1 lg:col-span-7">
                {HOW_IT_WORKS_VISUALS.map((shot) => (
                  <div
                    key={shot.filename}
                    className="rounded-2xl border border-line bg-shelf p-4"
                  >
                    <ScreenshotPlaceholder
                      filename={shot.filename}
                      dimensions={shot.dimensions}
                      description={shot.description}
                      aspectClass="aspect-[21/9]"
                      stageLabel={shot.stageLabel}
                      stageClassName={shot.stageClassName}
                      size="compact"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 8: FAQs (Split Editorial Layout) */}
        <section id="faq" className="scroll-mt-20 bg-canvas py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
                  Questions before you sign up.
                </h2>
                <p className="mt-4 text-pretty text-base leading-7 text-muted">
                  Plain answers about what Clario does today — and what it
                  deliberately doesn&apos;t.
                </p>
              </div>

              <div className="min-w-0 divide-y divide-line border-y border-line lg:col-span-8">
                {FAQS.map((item) => (
                  <details key={item.question} className="group">
                    <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium text-ink transition-colors duration-150 hover:text-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-muted transition-transform duration-150 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 pr-8 text-base leading-7 text-body">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 9: Closing CTA */}
        <section className="pt-4">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col items-center rounded-2xl bg-cobalt px-6 py-14 text-center sm:p-16">
              <ClarioLogo variant="inverse" size="md" />
              <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white lg:text-[2.5rem]">
                See what you&apos;re still owed.
              </h2>
              <a
                href={SIGN_UP}
                className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-sm font-medium text-blue-700 transition-colors duration-150 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start free
              </a>
              <p className="mt-4 text-sm leading-6 text-white">
                Free to use · Continue with Google
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
