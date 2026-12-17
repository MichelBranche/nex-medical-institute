import { LegalPage, legalMetadata } from "@/components/legal-page";
import { legal, pages } from "@/content/site";

export const metadata = legalMetadata("/privacy", "Privacy", pages.privacy.seo);

export default function PrivacyPage() {
  return <LegalPage kind="privacy" sections={legal.privacy} title="Privacy" />;
}
