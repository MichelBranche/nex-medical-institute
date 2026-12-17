import Link from "next/link";
import { AppointmentCTA } from "@/components/appointment-cta";
import { ImageSection } from "@/components/image-section";
import { PageFrame } from "@/components/page-frame";
import { clinicalDisclaimer, crumb, pages, photos, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "La clinica",
  description: pages.clinica.seo,
  path: "/la-clinica",
  image: photos.waiting,
});

export default function ClinicaPage() {
  return (
    <PageFrame eyebrow={pages.clinica.eyebrow} title={pages.clinica.title} lede={pages.clinica.lede} crumbs={crumb({ label: "La struttura" })}>
      <div className="page-sections">
        <section className="detail-grid">
          <ImageSection image={photos.reception} ratio="wide" priority sizes="(max-width: 1023px) 100vw, 52vw" />
          <div className="intro-copy">
            <h2>{pages.clinica.storyTitle}</h2>
            <p className="lede">{pages.clinica.story}</p>
            <Link className="text-link" href="/medici">{ui.meetTeam}</Link>
          </div>
        </section>
        <div className="value-grid">
          {pages.clinica.values.map((value) => (
            <article key={value.index}>
              <span>{value.index}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
        <ImageSection image={photos.waiting} ratio="wide" caption={photos.waiting.alt} sizes="100vw" />
        <div className="env-grid">
          <ImageSection image={photos.corridor} caption={photos.corridor.alt} sizes="(max-width: 799px) 100vw, 50vw" />
          <ImageSection image={photos.architecture} caption={photos.architecture.alt} sizes="(max-width: 799px) 100vw, 50vw" />
          <ImageSection image={photos.physiotherapyRoom} caption={photos.physiotherapyRoom.alt} sizes="(max-width: 799px) 100vw, 50vw" />
        </div>
        <p className="demo-flag">{clinicalDisclaimer}</p>
        <AppointmentCTA />
      </div>
    </PageFrame>
  );
}
