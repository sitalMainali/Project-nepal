import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Anton, DM_Sans, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/content";
import { Nav } from "@/components/layout/Nav";
import { GuaranteeBar } from "@/components/layout/GuaranteeBar";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { HealthCheckPrompt } from "@/components/layout/HealthCheckPrompt";
import { MotionObserver } from "@/components/MotionObserver";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

// Tall condensed poster caps for headlines (like a menu board), a clean sans
// for reading, and the logo's italic serif for the odd word.
const display = Anton({ subsets: ["latin"], display: "swap", variable: "--font-display", weight: "400" });
const sans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans", axes: ["opsz"] });
const serif = Instrument_Serif({ subsets: ["latin"], display: "swap", variable: "--font-serif", weight: "400", style: ["italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Brisbane Restaurant Email & SMS Marketing | Second Serve Emails",
    template: "%s | Second Serve Emails",
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    url: site.url,
    title: "Second Serve Emails: Email & SMS retention for Brisbane restaurants",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#7A2438",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Enable fade-up only when JS is running, so content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "if('IntersectionObserver' in window)document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <GuaranteeBar />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
        <CookieBanner />
        <Suspense fallback={null}>
          <HealthCheckPrompt />
        </Suspense>
        <MotionObserver />
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
