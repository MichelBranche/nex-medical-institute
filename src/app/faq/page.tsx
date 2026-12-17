import { PageFrame } from "@/components/page-frame";
import { crumb, faq, pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Domande frequenti",
  description: pages.faq.seo,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <PageFrame eyebrow={pages.faq.eyebrow} title={pages.faq.title} lede={pages.faq.lede} crumbs={crumb({ label: "Domande frequenti" })}>
      <div className="faq-list">
        {faq.map((item, index) => (
          <details key={item.question} name="faq">
            <summary>
              <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="faq-q">{item.question}</span>
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <div className="faq-panel">
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </PageFrame>
  );
}
