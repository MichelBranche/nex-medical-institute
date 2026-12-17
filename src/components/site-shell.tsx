"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, MapPin, Menu, X } from "lucide-react";

const links = [
  ["Specializzazioni", "/specializzazioni"], ["Équipe", "/medici"],
  ["La struttura", "/la-clinica"], ["Diagnostica", "/diagnostica"],
  ["Prevenzione", "/prevenzione"], ["Contatti", "/contatti"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <>
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="NEX Medical Institute, homepage"><strong>NEX</strong><span>MEDICAL<br/>INSTITUTE</span></Link>
      <nav className="desktop-nav" aria-label="Navigazione principale">{links.map(([name, href]) => <Link key={href} href={href} aria-current={pathname === href || (href === "/la-clinica" && pathname === "/clinica") ? "page" : undefined}>{name}</Link>)}</nav>
      <Link className="button header-cta" href="/prenota">Prenota una visita <ArrowUpRight size={16}/></Link>
      <button className="mobile-menu" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Chiudi menu" : "Apri menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X/> : <Menu/>}</button>
    </header>
    <nav id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} aria-label="Navigazione mobile" aria-hidden={!open}>
      {links.map(([name, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{name}<ArrowUpRight size={16}/></Link>)}
      <Link className="button" href="/prenota" onClick={() => setOpen(false)}>Prenota una visita <ArrowUpRight size={16}/></Link>
    </nav>
  </>;
}

export function SiteFooter() {
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand"><Link href="/" className="footer-wordmark" aria-label="NEX Medical Institute, homepage"><strong>NEX</strong><span>MEDICAL<br/>INSTITUTE</span></Link><p>Un progetto dimostrativo per un istituto medico polispecialistico, dedicato alla salute, alla prevenzione e al benessere.</p></div>
      <div className="footer-col"><strong>Navigazione</strong>{links.slice(0, 5).map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</div>
      <div className="footer-col"><strong>Informazioni</strong><Link href="/contatti">Contatti</Link><Link href="/faq">Domande frequenti</Link><Link href="/area-paziente">Area paziente</Link><Link href="/privacy">Privacy</Link><Link href="/cookie">Cookie</Link><Link href="/note-legali">Note legali</Link></div>
      <div className="footer-col footer-contact"><strong>Contatti dimostrativi</strong><span><MapPin size={15}/> Milano · Italia<br/>Indirizzo esemplificativo</span><a href="tel:+390212345678">+39 02 1234 5678</a><a href="mailto:info@nexmedical.it">info@nexmedical.it</a><Link href="/contatti">Come raggiungerci <ArrowUpRight size={14}/></Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 NEX Medical Institute · Progetto dimostrativo</span><span>Non riferito a una struttura sanitaria operativa</span></div>
  </footer>;
}

export function PageFrame({ eyebrow, title, lead, children }: { eyebrow: string; title: React.ReactNode; lead: string; children: React.ReactNode }) {
  return <><SiteHeader/><main className="inner-page"><div className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="lead">{lead}</p></div>{children}</main><SiteFooter/></>;
}
