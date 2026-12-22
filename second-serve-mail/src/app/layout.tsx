import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import { site } from "@/content";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { HealthCheckPrompt } from "@/components/layout/HealthCheckPrompt";
import { MotionObserver } from "@/components/MotionObserver";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

// Display serif echoes the high-contrast lettering of the Second Serve logo.
const serif = Instrument_Serif({ subsets: ["latin"], display: "swap", variable: "--font-serif", weight: "400", style: ["normal", "italic"] });
const sans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
// Thermal-printer face for the kitchen dockets only.
const mono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Brisbane Restaurant Email & SMS Marketing | Second Serve Mail",
    template: "%s | Second Serve Mail",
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
    title: "Second Serve Mail: Email & SMS retention for Brisbane restaurants",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F8F3EA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Enable fade-up only when JS is running, so content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "if('IntersectionObserver' in window)document.documentElement.classList.add('js')" }} />
      </head>
      <body>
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
      </body>
    </html>
  );
}
