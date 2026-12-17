import Image from "next/image";
import { AppointmentCTA } from "@/components/appointment-cta";
import { PageFrame } from "@/components/page-frame";
import { PrimaryButton } from "@/components/primary-button";
import { clinicalDisclaimer, crumb, pages, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Prevenzione",
  description: pages.prevenzione.seo,
  path: "/prevenzione",
  image: pages.prevenzione.paths[0].image,
});

export default function PrevenzionePage() {
  return (
    <PageFrame eyebrow={pages.prevenzione.eyebrow} title={pages.prevenzione.title} lede={pages.prevenzione.lede} crumbs={crumb({ label: "Prevenzione" })}>
      <div className="page-sections">
        <div className="card-grid">
          {pages.prevenzione.paths.map((path, index) => (
            <article key={path.title}>
              <div className="image-frame ratio-square">
                <Image src={path.image.src} alt={path.image.alt} fill sizes="(max-width: 699px) 100vw, 33vw" priority={index === 0} />
              </div>
              <div className="card-copy">
                <h2>{path.title}</h2>
                <p>{path.text}</p>
              </div>
            </article>
          ))}
        </div>
        <section className="note-panel">
          <p className="kicker">{pages.prevenzione.eyebrow}</p>
          <h2>{pages.prevenzione.philosophyTitle}</h2>
          <p>{pages.prevenzione.philosophy}</p>
          <PrimaryButton href="/prenota">{ui.book}</PrimaryButton>
        </section>
        <p className="demo-flag">{clinicalDisclaimer}</p>
        <AppointmentCTA />
      </div>
    </PageFrame>
  );
}
