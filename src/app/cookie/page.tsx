import { LegalPage, legalMetadata } from "@/components/legal-page";
import { legal, pages } from "@/content/site";

export const metadata = legalMetadata("/cookie", "Cookie", pages.cookie.seo);

export default function CookiePage() {
  return <LegalPage kind="cookie" sections={legal.cookie} title="Cookie" />;
}
