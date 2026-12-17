import { DoctorCard } from "@/components/doctor-card";
import { PageFrame } from "@/components/page-frame";
import { crumb, doctors, pages, teamOrder } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Équipe medica",
  description: pages.medici.seo,
  path: "/medici",
});

export default function MediciPage() {
  return (
    <PageFrame eyebrow={pages.medici.eyebrow} title={pages.medici.title} lede={pages.medici.lede} crumbs={crumb({ label: "Équipe" })}>
      <div className="doctor-grid">
        {teamOrder.map((slug) => (
          <DoctorCard key={slug} doctor={doctors[slug]} variant="profile" />
        ))}
      </div>
    </PageFrame>
  );
}
