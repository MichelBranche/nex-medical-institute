import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export function PageFrame({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumbs: { href?: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <main id="contenuto" tabIndex={-1} className="page">
      <div className="page-inner">
        <Breadcrumbs items={crumbs} />
        <header className="page-intro">
          <p className="kicker">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
        </header>
        {children}
      </div>
    </main>
  );
}
