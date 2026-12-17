import { PageFrame } from "@/components/page-frame";
import { crumb, pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

type Section = { title: string; paragraphs: readonly string[] };

const pageCopy = {
  privacy: pages.privacy,
  cookie: pages.cookie,
  legal: pages.legal,
} as const;

export function legalMetadata(path: string, title: string, description: string) {
  return pageMetadata({ title, description, path });
}

export function LegalPage({
  kind,
  sections,
  title,
}: {
  kind: keyof typeof pageCopy;
  sections: readonly Section[];
  title: string;
}) {
  const copy = pageCopy[kind];
  return (
    <PageFrame eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} crumbs={crumb({ label: title })}>
      <div className="legal-stack">
        {sections.map((section) => (
          <section key={section.title} id={section.title === "Canali social" ? "canali" : undefined}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </PageFrame>
  );
}
