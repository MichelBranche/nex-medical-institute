import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { RouteProgress } from "@/components/route-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";
import { SmoothScroll } from "@/components/smooth-scroll";
import { defaultOg, home, site, ui } from "@/content/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-satoshi",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: home.seoDescription,
  applicationName: site.name,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: site.name,
    images: [{ url: defaultOg.src, width: defaultOg.width, height: defaultOg.height, alt: defaultOg.alt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#4b202e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${geist.variable} ${satoshi.variable}`}>
      <body>
        <SmoothScroll />
        <a className="skip-link" href="#contenuto">
          {ui.skip}
        </a>
        <RouteProgress />
        <SiteHeader />
        <SiteMotion>{children}</SiteMotion>
        <SiteFooter />
      </body>
    </html>
  );
}
