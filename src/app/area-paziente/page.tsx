import { PageFrame } from "@/components/page-frame";
import { PrimaryButton } from "@/components/primary-button";
import { SecondaryButton } from "@/components/secondary-button";
import { crumb, legalNav, navigation, pages, site, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Area paziente",
  description: pages.area.seo,
  path: "/area-paziente",
});

export default function AreaPazientePage() {
  const contactLink = navigation.find((item) => item.href === "/contatti");
  const faqLink = legalNav.find((item) => item.href === "/faq");
  const privacyLink = legalNav.find((item) => item.href === "/privacy");

  return (
    <PageFrame eyebrow={pages.area.eyebrow} title={pages.area.title} lede={pages.area.lede} crumbs={crumb({ label: "Area paziente" })}>
      <div className="page-sections">
        <div className="value-grid">
          {pages.area.points.map((point) => (
            <article key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
        <section className="note-panel">
          <p className="kicker">{ui.demoBadge}</p>
          <h2>{site.demoShort}</h2>
          <p>{site.demoLong}</p>
          <div className="stack-actions">
            {contactLink ? <PrimaryButton href={contactLink.href}>{contactLink.label}</PrimaryButton> : null}
            {faqLink ? <SecondaryButton href={faqLink.href}>{faqLink.label}</SecondaryButton> : null}
            {privacyLink ? <SecondaryButton href={privacyLink.href}>{privacyLink.label}</SecondaryButton> : null}
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
