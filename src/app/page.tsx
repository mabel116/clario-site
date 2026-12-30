import { ChevronDown, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { ClarioLogo } from "@/components/ClarioLogo";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScreenshotPlaceholder } from "@/components/ScreenshotPlaceholder";
import { SIGN_UP } from "@/lib/links";

const PROBLEMS = [
  {
    heading: "“Did they pay that one?”",
    line: "The answer is split between chats, bank alerts and a spreadsheet.",
  },
  {
    heading: "The signal drops",
    line: "A cloud app can't show your own records when the connection can't load them.",
  },
  {
    heading: "Too much software",
    line: "Accounting suites built for teams ask a lot of one person.",
  },
] as const;

const FEATURES = [
  {
    spanClass: "lg:col-span-7",
    heading: "Each currency on its own line",
    copy: "Balances stay grouped by currency and are never added together. 12 currencies supported.",
    filename: "feature-currencies.png",
    dimensions: "1200×720 @ 2x (crop)",
    description:
      "Real crop showing separate NGN and USD outstanding balances for demo clients (e.g. Kora Studio, Harbor Design Co.) with no combined total.",
    aspectClass: "aspect-[16/9]",
  },
  {
    spanClass: "lg:col-span-5",
    heading: "Payments you can trust",
    copy: "Record full or part payments. Fix a mistake with a reversal, so the history stays honest.",
    filename: "feature-payments.png",
    dimensions: "960×720 @ 2x (crop)",
    description:
      "Real crop of ledger rows including one mobile_money entry displayed as “Mobile money” and one reversal entry.",
    aspectClass: "aspect-[4/3]",
  },
  {
    spanClass: "lg:col-span-5",
    heading: "One place per client",
    copy: "Keep Figma, Drive and contract links beside what the client owes.",
    filename: "feature-client-drawer.png",
    dimensions: "960×720 @ 2x (crop)",
    description:
      "Real crop of the client drawer showing tabs Invoices, Payments, Links, and Notes alongside the outstanding balance.",
    aspectClass: "aspect-[4/3]",
  },
  {
    spanClass: "lg:col-span-7",
    heading: "PDFs without a connection",
    copy: "Create an invoice PDF on your device. Internal notes are never included.",
    filename: "feature-pdf.png",
    dimensions: "1200×720 @ 2x (crop)",
    description:
      "Real crop of a generated invoice PDF page for a sanitized demo client with internal notes excluded.",
    aspectClass: "aspect-[16/9]",
  },
] as const;

const STEPS = [
  {
    number: "1",
    heading: "Add a client and currency",
    copy: "Create a client record for Kora Studio or Harbor Design Co. and pick the currency you bill them in.",
  },
  {
    number: "2",
    heading: "Create an invoice and share the PDF",
    copy: "Draft the invoice, generate the PDF on your device, and share it with your client. Internal notes stay private.",
  },
  {
    number: "3",
    heading: "Record payments as they arrive",
    copy: "Log full or partial payments by cash, bank transfer, card, mobile money or other. Once paid against, line items lock while due date and notes remain editable.",
  },
] as const;

const HOW_IT_WORKS_VISUALS = [
  {
    stageLabel: "Draft",
    stageClassName:
      "border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-500/20 dark:bg-zinc-500/10 dark:text-zinc-400",
    filename: "how-it-works-draft.png",
    dimensions: "1200×520 @ 2x (crop)",
    description:
      "Same sanitized demo invoice (e.g. Harbor Design Co.) in Draft status with editable line items.",
  },
  {
    stageLabel: "Sent",
    stageClassName:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400",
    filename: "how-it-works-sent.png",
    dimensions: "1200×520 @ 2x (crop)",
    description:
      "The exact same demo invoice after moving to Sent status with its generated PDF ready to share.",
  },
  {
    stageLabel: "Paid",
    stageClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    filename: "how-it-works-paid.png",
    dimensions: "1200×520 @ 2x (crop)",
    description:
      "The exact same demo invoice once recorded as Paid (or Partially Paid), with consistent total minus payments = balance.",
  },
] as const;

const FAQS = [
  {
    question: "Is Clario for teams?",
    answer: "No. It is built for one freelancer.",
  },
  {
    question: "Does Clario collect payments from my clients?",
    answer:
      "No. You record payments yourself. There is no checkout or bank connection.",
  },
  {
    question: "What works offline?",
    answer:
      "After your first sign-in and sync, you can view records, record payments and create PDFs. Changes sync when you reconnect.",
  },
  {
    question: "How do I sign up?",
    answer:
      "With Google. Email sign-up isn't open yet while we verify our sending domain.",
  },
  {
    question: "What does it cost?",
    answer: "Clario is free during early access.",
  },
  {
    question: "Can I fix a payment I entered wrongly?",
    answer: "Yes, with a reversal. The original entry stays visible.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-body">
      {/* 1. Navbar */}
      <Navbar />

      <main id="main-content">
        {/* 2. Hero with overlapping product frame */}
        <section className="relative bg-[linear-gradient(180deg,var(--hero-from)_0%,var(--hero-to)_100%)] pt-16 lg:pt-24">
          <div className="mx-auto max-w-6xl px-5 pb-12 text-center sm:px-8 lg:pb-16">
            <h1 className="mx-auto max-w-4xl text-balance text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
              Know who has paid — even offline.
            </h1>
            <p className="mx-auto mt-6 max-w-[36rem] text-pretty text-lg leading-8 text-white">
              Clario keeps your clients, invoices and payments on your device,
              so you can see what&apos;s still owed without waiting for a
              signal.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={SIGN_UP}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-medium text-blue-700 transition-colors duration-150 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start Free
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/50 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See how it works
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-white">
              Free during early access. Sign up with Google.
            </p>
          </div>

          {/* Cobalt ends 40% down the product frame without negative margins */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-canvas"
            />
            <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
              <div className="motion-safe:animate-hero-rise">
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

                {/* Mobile phone frame */}
                <div className="mx-auto max-w-[300px] overflow-hidden rounded-2xl border border-line bg-card p-2 md:hidden">
                  <ScreenshotPlaceholder
                    filename="hero-dashboard-mobile-light.png"
                    darkFilename="hero-dashboard-mobile-dark.png"
                    dimensions="390×844 @ 3x"
                    description="Mobile Clario dashboard showing separate currency balances and recent demo invoices."
                    aspectClass="aspect-[9/19]"
                    compact
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Problem strip */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROBLEMS.map((item) => (
                <div
                  key={item.heading}
                  className="min-w-0 py-8 md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <h2 className="text-xl font-semibold tracking-tight text-ink">
                    {item.heading}
                  </h2>
                  <p className="mt-2 text-base leading-7 text-body">
                    {item.line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Features bento */}
        <section id="features" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:col-span-7 lg:text-[2.5rem]">
                Built around the way a solo freelancer actually gets paid
              </h2>
              <p className="text-pretty text-base leading-7 text-body lg:col-span-5">
                Track clients across 12 currencies, log manual payments by cash,
                bank transfer, card, mobile money or other, and generate PDFs on
                your device.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
              {FEATURES.map((feature) => (
                <article
                  key={feature.filename}
                  className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-card ${feature.spanClass}`}
                >
                  <div className="overflow-hidden border-b border-line bg-shelf p-4 pb-0 sm:p-6 sm:pb-0">
                    <div className="pb-4 sm:pb-6">
                      <ScreenshotPlaceholder
                        filename={feature.filename}
                        dimensions={feature.dimensions}
                        description={feature.description}
                        aspectClass={feature.aspectClass}
                        compact
                      />
                    </div>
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

        {/* 5. Offline band (always obsidian via scoped .dark tokens; no dark: prefixes on section itself) */}
        <section className="dark border-y border-line bg-shelf py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
              Your records stay with you when the signal doesn&apos;t
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-card px-5 py-4">
                <Wifi
                  className="h-5 w-5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span className="text-base font-medium text-ink">
                  Connected
                </span>
              </div>
              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-card px-5 py-4">
                <WifiOff
                  className="h-5 w-5 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span className="text-base font-medium text-ink">Offline</span>
              </div>
              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-card px-5 py-4">
                <RefreshCw
                  className="h-5 w-5 shrink-0 text-link"
                  aria-hidden="true"
                />
                <span className="text-base font-medium tabular-nums text-ink">
                  2 queued
                </span>
              </div>
            </div>

            <p className="mt-8 max-w-2xl text-pretty text-base leading-7 text-body">
              After you&apos;ve signed in and your data has synced, you can keep
              working offline; changes wait on the device and sync when you
              reconnect.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Install it on iPhone, Android or desktop.
            </p>
          </div>
        </section>

        {/* 6. How it works */}
        <section id="how-it-works" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
              How it works
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <ol className="order-1 space-y-8 lg:order-2 lg:col-span-5">
                {STEPS.map((step) => (
                  <li key={step.number} className="flex min-w-0 gap-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-shelf text-sm font-semibold tabular-nums text-ink">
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
                      compact
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink lg:text-[2.5rem]">
              Common questions
            </h2>

            <div className="mt-10 divide-y divide-line border-y border-line">
              {FAQS.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium text-ink transition-colors duration-150 hover:text-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt [&::-webkit-details-marker]:hidden">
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
        </section>

        {/* 8. Closing CTA */}
        <section className="pt-4">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col items-center rounded-2xl bg-cobalt px-6 py-16 text-center sm:px-10 lg:py-20">
              <ClarioLogo variant="inverse" size="md" />
              <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white lg:text-[2.5rem]">
                See what you&apos;re still owed
              </h2>
              <a
                href={SIGN_UP}
                className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-medium text-blue-700 transition-colors duration-150 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start Free
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
