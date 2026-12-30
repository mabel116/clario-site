import type { Metadata } from "next";
import { Inter, Instrument_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-instrument",
});

function resolveMetadataBase(): URL {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    return new URL(siteUrl);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: "Clario: know who has paid, even offline",
  description:
    "Clario keeps your clients, invoices and payments on your device after first sign-in and sync, so you can see what's still owed without waiting for a signal.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/clario-icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Clario: know who has paid, even offline",
    description:
      "Clario keeps your clients, invoices and payments on your device after first sign-in and sync, so you can see what's still owed without waiting for a signal.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clario: know who has paid, even offline",
    description:
      "Clario keeps your clients, invoices and payments on your device after first sign-in and sync, so you can see what's still owed without waiting for a signal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSans.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-canvas font-sans text-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-cobalt focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
