import { LegalPage, legalMetadata } from "@/components/legal-page";
import { legal, pages } from "@/content/site";

export const metadata = legalMetadata("/note-legali", "Note legali", pages.legal.seo);

export default function NoteLegaliPage() {
  return <LegalPage kind="legal" sections={legal.notes} title="Note legali" />;
}
