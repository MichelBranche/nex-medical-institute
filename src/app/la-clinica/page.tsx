import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "La clinica", description: "Architettura, ambienti e approccio dimostrativo di NEX Medical Institute.", alternates: { canonical: "/la-clinica" } };

export default function Clinic() {
  return <PageFrame eyebrow="NEX Medical Institute · La struttura" title={<>Un luogo pensato<br/>intorno alla persona.</>} lead="Un ambiente accogliente, competenze multidisciplinari e tecnologie selezionate: ogni dettaglio è pensato per accompagnare la persona con attenzione.">
    <section className="feature-split"><div className="feature-photo"><Image src="/images/01-Ambienti/01-reception/reception-main.webp" alt="Reception dimostrativa di NEX Medical Institute" fill sizes="(max-width: 760px) 90vw, 45vw" priority/></div><div><span className="eyebrow">Il nostro modo di prenderci cura</span><h2>Competenza clinica.<br/>Attenzione umana.</h2><p>Crediamo in una medicina che sappia ascoltare. La proposta NEX mette in relazione aree specialistiche, percorsi diagnostici e servizi, con una visione coordinata della salute.</p><Link className="text-link" href="/medici">Incontra l’équipe <ArrowUpRight size={17}/></Link></div></section>
    <section className="value-grid"><article><b>01</b><h3>Un approccio integrato</h3><p>Specialisti di aree diverse possono collaborare per costruire percorsi coerenti.</p></article><article><b>02</b><h3>Spazi accoglienti</h3><p>Ambienti pensati per offrire comfort, riservatezza e semplicità.</p></article><article><b>03</b><h3>Tecnologia consapevole</h3><p>Strumenti diagnostici presentati come parte del concept, senza dichiarazioni di certificazione o disponibilità effettiva.</p></article></section>
    <section className="wide-photo"><Image src="/images/01-Ambienti/03-spazi-comuni/waiting-room.webp" alt="Sala d’attesa dimostrativa" fill sizes="(max-width: 760px) 100vw, 90vw"/><div><span className="eyebrow">Gli ambienti</span><h2>Accoglienza, calma,<br/>cura dei dettagli.</h2></div></section>
    <section className="environment-gallery" aria-label="Dettagli degli ambienti"><figure><div><Image src="/images/01-Ambienti/01-reception/clinic-corridor.webp" alt="Corridoio dimostrativo della struttura" fill sizes="(max-width: 700px) 90vw, 44vw"/></div><figcaption>Il percorso · corridoio</figcaption></figure><figure><div><Image src="/images/01-Ambienti/02-architettura/architectural-detail.webp" alt="Dettaglio architettonico dimostrativo" fill sizes="(max-width: 700px) 90vw, 44vw"/></div><figcaption>La materia · dettaglio architettonico</figcaption></figure></section>
    <p className="disclaimer">NEX Medical Institute è un progetto dimostrativo: gli ambienti e i servizi illustrati non rappresentano una struttura sanitaria operativa.</p>
  </PageFrame>;
}
