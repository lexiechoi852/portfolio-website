import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Archivo } from "next/font/google";

import GoogleAnalytics from "@/components/GoogleAnalytics";

import "./globals.css";

import type { Metadata } from "next";
import type { JSX, ReactNode } from "react";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lexiechoi.com"),
  title: "Lexie Choi | Full Stack Developer",
  description:
    "Lexie Choi is a full stack developer who builds fast websites and web apps with TypeScript, React, Angular and Node.js.",
  openGraph: { siteName: "Lexie Choi", type: "website" },
  twitter: { card: "summary_large_image" },
};

// Runs before the first paint, so the page never flashes the wrong theme.
// ThemeToggle saves a theme only when it differs from the device setting.
const applyTheme = `(() => {
  const device = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    document.documentElement.dataset.theme =
      saved ?? (device.matches ? "dark" : "light");
  };
  apply();
  device.addEventListener("change", apply);
})();`;

const RootLayout = ({ children }: { children: ReactNode }): JSX.Element => (
  // The theme script sets data-theme before React loads.
  <html
    suppressHydrationWarning
    className={`${archivo.variable} motion-safe:scroll-smooth`}
    data-scroll-behavior="smooth"
    lang="en"
  >
    {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ? (
      <GoogleAnalytics
        measurementId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}
      />
    ) : null}
    <body className="bg-page font-sans text-[17px] leading-relaxed text-ink">
      {/* eslint-disable-next-line react/no-danger -- applyTheme is a constant. */}
      <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      {children}
      <SpeedInsights />
      <Analytics />
    </body>
  </html>
);

export default RootLayout;
