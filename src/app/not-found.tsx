import { PrimaryButton } from "@/components/primary-button";
import { pages, ui } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pagina non trovata",
  description: pages.notFound.lede,
  path: "/404",
});

export default function NotFound() {
  return (
    <main id="contenuto" tabIndex={-1} className="page">
      <div className="page-inner">
        <header className="page-intro">
          <p className="kicker">{ui.demoBadge}</p>
          <h1>{pages.notFound.title}</h1>
          <p className="lede">{pages.notFound.lede}</p>
        </header>
        <PrimaryButton href="/">{ui.backHome}</PrimaryButton>
      </div>
    </main>
  );
}
