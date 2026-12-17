import { AppointmentCTA } from "@/components/appointment-cta";
import { ImageSection } from "@/components/image-section";
import { PageFrame } from "@/components/page-frame";
import { clinicalDisclaimer, crumb, pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const items = pages.diagnostica.items;

export const metadata = pageMetadata({
  title: "Diagnostica",
  description: pages.diagnostica.seo,
  path: "/diagnostica",
  image: items[0].image,
});

export default function DiagnosticaPage() {
  return (
    <PageFrame eyebrow={pages.diagnostica.eyebrow} title={pages.diagnostica.title} lede={pages.diagnostica.lede} crumbs={crumb({ label: "Diagnostica" })}>
      <div className="page-sections">
        <div className="card-grid">
          {items.map((item, index) => (
            <article key={item.title}>
              <ImageSection image={item.image} ratio="wide" priority={index === 0} sizes="(max-width: 699px) 100vw, 33vw" />
              <div className="card-copy">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="demo-flag">{clinicalDisclaimer}</p>
        <AppointmentCTA />
      </div>
    </PageFrame>
  );
}
