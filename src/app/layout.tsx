import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEX Medical Institute | Salute, prevenzione e benessere",
  description: "Centro medico polispecialistico: competenze, tecnologie avanzate e un approccio personalizzato alla cura della persona."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}