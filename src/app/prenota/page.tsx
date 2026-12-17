import { BookingForm } from "@/components/demo-forms";
import { PageFrame } from "@/components/site-shell";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Prenota una visita", description: "Prova il flusso dimostrativo di richiesta appuntamento NEX. Nessuna informazione viene inviata o salvata.", alternates: { canonical: "/prenota" } };

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const { area = "" } = await searchParams;
  const preferredArea = ["odontoiatria", "cardiologia", "ortopedia", "dermatologia", "psicologia"].includes(area) ? area[0].toUpperCase() + area.slice(1) : "";
  return <PageFrame eyebrow="Prenotazioni" title={<>Un primo passo,<br/>con semplicità.</>} lead="Scegli un’area e indicaci come ricontattarti. Questa esperienza è una simulazione e non gestisce appuntamenti reali."><div className="booking-layout"><BookingForm preferredArea={preferredArea}/><aside className="booking-aside"><span className="eyebrow">Prima di iniziare</span><h2>Una simulazione, pensata con cura.</h2><p>Non inserire dati personali reali né informazioni relative alla salute. I campi sono utilizzati solo per mostrarti il flusso e non vengono trasmessi o salvati.</p><span className="aside-rule"/><p>Se stai cercando assistenza medica, rivolgiti a un servizio sanitario operativo.</p></aside></div></PageFrame>;
}
