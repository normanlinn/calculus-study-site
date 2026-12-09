import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import Nav from "@/components/Nav";
import Providers from "@/components/Providers";
import UpdateNotice from "@/components/UpdateNotice";
import { langScript } from "@/lib/i18n";

// Fonts load in the browser from Google Fonts, so the build never needs to download them.
const FONTS =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=JetBrains+Mono:wght@400;600&family=Noto+Sans+Myanmar:wght@400;500;700&display=swap";

const DESCRIPTION = "A free, open-source Calculus I study app: limits, derivatives and integrals with interactive labs, worked examples, embedded videos and practice problems with step-by-step solutions.";

const BASE = process.env.PAGES_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL("https://normanlinn.github.io"),
  icons: { icon: { url: `${BASE}/icon.svg`, type: "image/svg+xml" }, apple: `${BASE}/apple-touch-icon.png` },
  title: { default: "Calculus Field Guide", template: "%s · Calculus Field Guide" },
  description: DESCRIPTION,
  applicationName: "Calculus Field Guide",
  openGraph: {
    type: "website",
    siteName: "Calculus Field Guide",
    title: "Calculus Field Guide",
    description: DESCRIPTION,
    url: `${BASE}/`,
    images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: "Calculus Field Guide: an open-source Calculus I study app" }],
  },
  twitter: { card: "summary_large_image", title: "Calculus Field Guide", description: DESCRIPTION, images: [`${BASE}/og-image.png`] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#18212e" };

// Apply a saved light/dark choice before first paint.
const themeScript = `try{var t=localStorage.getItem("deriv-guide-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + langScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <Providers>
          <Nav />
          <main className="wrap">{children}</main>
          <footer className="wrap">
            Calculus Field Guide is free and open source (MIT license).{" "}
            <a href="https://github.com/normanlinn/calculus-study-site">Source code, issues and contributions on GitHub</a>.
            Section numbers follow Stewart, Clegg &amp; Watson, <em>Calculus: Early Transcendentals</em>, 9th ed.
            Your ticks, exam dates and grades are saved in this browser only.
            <br />
            Last updated{" "}
            {new Date(process.env.NEXT_PUBLIC_BUILD_TIME ?? Date.now()).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.
            This page tells you when a newer version is published.
          </footer>
          <UpdateNotice />
        </Providers>
      </body>
    </html>
  );
}
