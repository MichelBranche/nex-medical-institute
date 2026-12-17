import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { doctorName, doctors, ui, type Specialty } from "@/content/site";

export function SpecializationCard({
  specialty,
  variant = "overlay",
  headingLevel = "h3",
}: {
  specialty: Specialty;
  variant?: "overlay" | "directory";
  headingLevel?: "h2" | "h3";
}) {
  const Title = headingLevel;
  const doctor = doctors[specialty.slug];

  if (variant === "directory") {
    return (
      <article className="directory-card">
        <Link href={`/specializzazioni/${specialty.slug}`} className="directory-card-link">
          <div className="image-frame ratio-square">
            <Image src={specialty.image.src} alt="" fill sizes="(max-width: 799px) 100vw, (max-width: 1179px) 50vw, 33vw" />
          </div>
          <div className="directory-card-copy">
            <p className="kicker">{ui.sheet}</p>
            <Title>{specialty.name}</Title>
            <p>{specialty.summary}</p>
            <p className="directory-doctor">{doctorName(doctor)}</p>
            <span className="text-link">
              {ui.openArea}
              <ArrowUpRight aria-hidden="true" size={16} />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <Link href={`/specializzazioni/${specialty.slug}`} className="spec-card">
      <Image src={specialty.image.src} alt="" fill sizes="(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 25vw" />
      <span className="spec-card-copy">
        <Title>{specialty.name}</Title>
        <span>{specialty.cardText}</span>
      </span>
      <span className="spec-arrow" aria-hidden="true">
        <ArrowUpRight size={18} strokeWidth={1.75} />
      </span>
    </Link>
  );
}
