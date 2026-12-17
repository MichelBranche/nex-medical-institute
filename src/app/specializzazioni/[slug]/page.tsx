import { notFound } from "next/navigation";
import { AppointmentCTA } from "@/components/appointment-cta";
import { DoctorCard } from "@/components/doctor-card";
import { ImageSection } from "@/components/image-section";
import { PageFrame } from "@/components/page-frame";
import { PrimaryButton } from "@/components/primary-button";
import { clinicalDisclaimer, crumb, doctors, isSpecialtySlug, navigation, specialties, specialtySlugs, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return specialtySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSpecialtySlug(slug)) return { title: "Specializzazione" };
  const item = specialties[slug];
  return pageMetadata({
    title: item.name,
    description: item.seo,
    path: `/specializzazioni/${slug}`,
    image: item.room,
  });
}

export default async function SpecialtyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSpecialtySlug(slug)) notFound();
  const item = specialties[slug];
  const doctor = doctors[slug];

  return (
    <PageFrame
      eyebrow={item.name}
      title={item.name}
      lede={item.summary}
      crumbs={crumb({ href: "/specializzazioni", label: navigation[0].label }, { label: item.name })}
    >
      <div className="page-sections">
        <section className="detail-grid">
          <div className="intro-copy">
            <h2>{item.servicesTitle}</h2>
            <p className="lede">{item.servicesLede}</p>
            <ul className="service-list">
              {item.services.map((service, index) => (
                <li key={service}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {service}
                </li>
              ))}
            </ul>
            <p>{item.visit}</p>
            <PrimaryButton href={`/prenota?area=${slug}`}>{ui.requestVisit}</PrimaryButton>
          </div>
          <ImageSection image={item.image} ratio="square" priority sizes="(max-width: 1023px) 100vw, 46vw" />
        </section>
        <DoctorCard doctor={doctor} variant="panel" />
        <ImageSection image={item.room} ratio="wide" caption={item.roomCaption} sizes="100vw" />
        <p className="demo-flag">{clinicalDisclaimer}</p>
        <AppointmentCTA href={`/prenota?area=${slug}`} text={item.cardText} />
      </div>
    </PageFrame>
  );
}
