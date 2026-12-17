import { PageFrame } from "@/components/page-frame";
import { SpecializationCard } from "@/components/specialization-card";
import { crumb, navigation, pages, specialties, specialtySlugs } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Specializzazioni",
  description: pages.specializzazioni.seo,
  path: "/specializzazioni",
});

export default function SpecializzazioniPage() {
  return (
    <PageFrame
      eyebrow={pages.specializzazioni.eyebrow}
      title={pages.specializzazioni.title}
      lede={pages.specializzazioni.lede}
      crumbs={crumb({ label: navigation[0].label })}
    >
      <div className="directory-grid">
        {specialtySlugs.map((slug) => (
          <SpecializationCard key={slug} specialty={specialties[slug]} variant="directory" headingLevel="h2" />
        ))}
      </div>
    </PageFrame>
  );
}
