import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PrimaryButton } from "@/components/primary-button";
import { SecondaryButton } from "@/components/secondary-button";
import { doctorName, pages, ui, type Doctor } from "@/content/site";

export function DoctorCard({
  doctor,
  variant = "card",
  linked = false,
}: {
  doctor: Doctor;
  variant?: "card" | "profile" | "panel";
  linked?: boolean;
}) {
  const name = doctorName(doctor);
  const profileHref = `/medici#${doctor.id}`;
  const bookHref = `/prenota?area=${doctor.specialtySlug}`;

  if (variant === "panel") {
    return (
      <aside className="doctor-panel">
        <div className="image-frame ratio-portrait">
          <Image src={doctor.portrait.src} alt={doctor.portrait.alt} fill sizes="(max-width: 799px) 100vw, 280px" />
        </div>
        <div>
          <p className="kicker">{pages.medici.profileNote}</p>
          <h2>{name}</h2>
          <p className="doctor-role">{doctor.specialty}</p>
          <p>{doctor.intro}</p>
          <SecondaryButton href={profileHref}>{ui.openProfile}</SecondaryButton>
        </div>
      </aside>
    );
  }

  const Title = variant === "profile" ? "h2" : "h3";
  const body = (
    <>
      <div className="image-frame ratio-portrait">
        <Image
          src={doctor.portrait.src}
          alt={linked ? "" : doctor.portrait.alt}
          fill
          sizes={variant === "profile" ? "(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 33vw" : "(max-width: 699px) 50vw, 20vw"}
        />
      </div>
      <div className="doctor-meta">
        <div>
          <Title>{name}</Title>
          <p>{doctor.specialty}</p>
        </div>
        <ArrowUpRight aria-hidden="true" className="doctor-arrow" size={18} />
      </div>
    </>
  );

  if (linked) {
    return (
      <Link href={profileHref} className="doctor-card">
        {body}
      </Link>
    );
  }

  return (
    <article className="doctor-card doctor-profile" id={doctor.id}>
      {body}
      <p>{doctor.intro}</p>
      <ul className="focus-list">
        {doctor.focus.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="demo-flag">{pages.medici.profileNote}</p>
      <PrimaryButton href={bookHref}>{ui.requestVisit}</PrimaryButton>
    </article>
  );
}
