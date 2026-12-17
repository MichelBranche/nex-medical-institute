import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/demo-forms";
import { PageFrame } from "@/components/page-frame";
import { SecondaryButton } from "@/components/secondary-button";
import { contacts, crumb, pages, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contatti",
  description: pages.contatti.seo,
  path: "/contatti",
});

export default async function ContattiPage({ searchParams }: { searchParams: Promise<{ esito?: string }> }) {
  const params = await searchParams;

  return (
    <PageFrame eyebrow={pages.contatti.eyebrow} title={pages.contatti.title} lede={pages.contatti.lede} crumbs={crumb({ label: "Contatti" })}>
      <div className="page-sections">
        <div className="contact-grid">
          <div className="info-card">
            <p className="kicker">{ui.demoBadge}</p>
            <div className="info-list">
              <a href={contacts.phoneHref}>
                <Phone aria-hidden="true" size={18} />
                <span>{contacts.phoneDisplay}</span>
              </a>
              <a href={contacts.emailHref}>
                <Mail aria-hidden="true" size={18} />
                <span>{contacts.email}</span>
              </a>
              <div>
                <MapPin aria-hidden="true" size={18} />
                <span>
                  {contacts.address}
                  <small>{contacts.addressNote}</small>
                </span>
              </div>
              <div>
                <Clock3 aria-hidden="true" size={18} />
                <span>
                  {contacts.hours.map((slot) => (
                    <small key={slot.label}>
                      {slot.label}: {slot.value}
                    </small>
                  ))}
                  <small>{contacts.hoursNote}</small>
                </span>
              </div>
            </div>
            <SecondaryButton href="#indicazioni">{ui.directions}</SecondaryButton>
          </div>
          <div className="map-panel" id="indicazioni">
            <p className="kicker">{ui.directions}</p>
            <h2>{pages.contatti.directionsTitle}</h2>
            <p>{pages.contatti.directions}</p>
            <p className="demo-flag">{contacts.address}</p>
          </div>
        </div>
        <ContactForm blocked={params.esito === "solo-browser"} />
      </div>
    </PageFrame>
  );
}
