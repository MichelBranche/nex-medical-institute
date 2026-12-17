import { BookingForm } from "@/components/demo-forms";
import { PageFrame } from "@/components/page-frame";
import { crumb, isSpecialtySlug, pages, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Prenota una visita",
  description: pages.prenota.seo,
  path: "/prenota",
});

export default async function PrenotaPage({ searchParams }: { searchParams: Promise<{ area?: string; esito?: string }> }) {
  const params = await searchParams;
  const area = params.area && isSpecialtySlug(params.area) ? params.area : "";

  return (
    <PageFrame eyebrow={pages.prenota.eyebrow} title={pages.prenota.title} lede={pages.prenota.lede} crumbs={crumb({ label: ui.book })}>
      <div className="booking-layout">
        <BookingForm preferredArea={area} blocked={params.esito === "solo-browser"} />
        <aside className="booking-aside">
          <p className="kicker">{ui.demoBadge}</p>
          <h2>{pages.prenota.asideTitle}</h2>
          <p>{pages.prenota.aside}</p>
        </aside>
      </div>
    </PageFrame>
  );
}
