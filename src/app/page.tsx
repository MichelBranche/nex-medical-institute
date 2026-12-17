import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { AppointmentCTA } from "@/components/appointment-cta";
import { DoctorCard } from "@/components/doctor-card";
import { ImageSection } from "@/components/image-section";
import { LineIcon } from "@/components/line-icon";
import { PrimaryButton } from "@/components/primary-button";
import { SecondaryButton } from "@/components/secondary-button";
import { SectionHeading } from "@/components/section-heading";
import { SpecializationCard } from "@/components/specialization-card";
import { doctors, home, specialties, specialtySlugs, teamOrder, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: home.seoTitle,
  description: home.seoDescription,
  path: "/",
  absoluteTitle: true,
  image: home.hero.image,
});

export default function HomePage() {
  return (
    <main id="contenuto" tabIndex={-1}>
      <section className="hero" data-hero>
        <div className="band-inner hero-grid">
          <div className="hero-copy">
            <p className="kicker">{home.hero.kicker}</p>
            <h1>{home.hero.title}</h1>
            <p className="lede">{home.hero.lede}</p>
            <div className="hero-actions">
              <PrimaryButton href="/prenota">{ui.book}</PrimaryButton>
              <SecondaryButton href="/la-clinica">{ui.discoverClinic}</SecondaryButton>
            </div>
          </div>
          <ImageSection image={home.hero.image} ratio="wide" priority sizes="(max-width: 1099px) 100vw, 54vw" />
        </div>
      </section>

      <section className="proof" aria-label={home.specialties.kicker}>
        <div className="band-inner">
          <ul>
            {home.proof.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <LineIcon name={item.icon} />
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <SectionHeading
            kicker={home.specialties.kicker}
            title={home.specialties.title}
            action={{ href: "/specializzazioni", label: ui.allSpecialties }}
          />
          <div className="spec-grid">
            {specialtySlugs.map((slug) => (
              <SpecializationCard key={slug} specialty={specialties[slug]} />
            ))}
          </div>
        </div>
      </section>

      <section className="band band-sand">
        <div className="band-inner approach-grid">
          <ImageSection image={home.approach.image} ratio="portrait" sizes="(max-width: 1023px) 100vw, 32vw" />
          <div className="intro-copy">
            <div>
              <p className="kicker">{home.approach.kicker}</p>
              <h2>{home.approach.title}</h2>
            </div>
            <p className="lede">{home.approach.lede}</p>
            <PrimaryButton href="/la-clinica">{ui.discoverApproach}</PrimaryButton>
          </div>
          <ul className="approach-list">
            {home.approach.points.map((point) => (
              <li key={point}>
                <Check aria-hidden="true" size={18} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="band-inner prevention-grid">
          <div className="intro-copy">
            <div>
              <p className="kicker">{home.prevention.kicker}</p>
              <h2>{home.prevention.title}</h2>
            </div>
            <p className="lede">{home.prevention.lede}</p>
            <PrimaryButton href="/prevenzione">{ui.discoverPaths}</PrimaryButton>
          </div>
          <div className="path-grid">
            {home.prevention.cards.map((card) => (
              <Link className="path-card" href="/prevenzione" key={card.title}>
                <div className="image-frame">
                  <Image src={card.image.src} alt="" fill sizes="(max-width: 799px) 100vw, 28vw" />
                </div>
                <span className="path-card-copy">
                  <LineIcon name={card.icon} />
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </span>
                <span className="spec-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="diagnostic-band">
            <div className="diagnostic-copy">
              <p className="kicker">{home.diagnostics.kicker}</p>
              <h2>{home.diagnostics.title}</h2>
              <p>{home.diagnostics.lede}</p>
              <SecondaryButton href="/diagnostica" tone="inverse">{ui.discoverDiagnostics}</SecondaryButton>
            </div>
            <div className="diagnostic-media">
              <Image src={home.diagnostics.image.src} alt={home.diagnostics.image.alt} fill sizes="(max-width: 899px) 100vw, 55vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <SectionHeading
            kicker={home.environments.kicker}
            title={home.environments.title}
            action={{ href: "/la-clinica", label: ui.discoverClinic }}
          />
          <div className="env-grid">
            {home.environments.items.map((item) => (
              <ImageSection key={item.image.src} image={item.image} sizes="(max-width: 799px) 100vw, 50vw" caption={item.caption} />
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <SectionHeading kicker={home.team.kicker} title={home.team.title} action={{ href: "/medici", label: ui.meetTeam }} />
          <div className="doctor-grid home-doctors">
            {teamOrder.map((slug) => (
              <DoctorCard key={slug} doctor={doctors[slug]} linked />
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </main>
  );
}
