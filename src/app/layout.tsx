import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nex-medical-institute.vercel.app"),
  title: { default: "NEX Medical Institute | Salute e prevenzione", template: "%s | NEX Medical Institute" },
  description: "Un’esperienza digitale dimostrativa per un istituto medico polispecialistico: aree specialistiche, prevenzione, diagnostica e attenzione alla persona.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "NEX Medical Institute",
    title: "NEX Medical Institute | Salute e prevenzione",
    description: "Un’esperienza digitale dimostrativa per un istituto medico polispecialistico.",
    url: "https://nex-medical-institute.vercel.app",
    images: [{ url: "/images/01-Ambienti/01-reception/reception-main.webp", width: 1672, height: 941, alt: "Reception dimostrativa di NEX Medical Institute" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}
