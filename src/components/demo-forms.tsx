"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const specialties = ["Odontoiatria", "Cardiologia", "Ortopedia", "Dermatologia", "Psicologia"];

function DemoSuccess({ title }: { title: string }) {
  return <div className="success-panel" role="status" aria-live="polite"><span className="eyebrow">Simulazione completata</span><h2>{title}</h2><p>Non è stata inviata alcuna comunicazione e nessuna informazione è stata salvata.</p><Link className="text-link" href="/">Torna alla homepage <ArrowUpRight size={16}/></Link></div>;
}

export function BookingForm({ preferredArea = "" }: { preferredArea?: string }) {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (event.currentTarget.reportValidity()) setSent(true); }
  if (sent) return <DemoSuccess title="La richiesta dimostrativa è pronta."/>;
  return <form className="booking-form" onSubmit={submit}>
    <div className="form-heading"><span className="eyebrow">Modulo dimostrativo</span><h2>Raccontaci come ricontattarti.</h2><p>Usa dati di esempio. Non inserire informazioni sanitarie o personali reali.</p></div>
    <label>Nome<input name="given-name" autoComplete="given-name" required/></label>
    <label>Cognome<input name="family-name" autoComplete="family-name" required/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required/></label>
    <label>Telefono<input name="tel" type="tel" autoComplete="tel" required/></label>
    <label>Specializzazione<select name="specializzazione" defaultValue={preferredArea} required><option value="" disabled>Seleziona un’area</option>{specialties.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Preferenza di contatto<select name="contatto" defaultValue="" required><option value="" disabled>Seleziona</option><option>Email</option><option>Telefono</option></select></label>
    <label className="form-full">Messaggio <span className="optional">facoltativo · niente dati sanitari</span><textarea name="message" rows={4} maxLength={400} placeholder="Solo informazioni organizzative"/></label>
    <label className="consent form-full"><input type="checkbox" required/><span>Ho letto l’<Link href="/privacy">informativa dimostrativa</Link> e acconsento alla simulazione di questa richiesta.</span></label>
    <button className="button form-full" type="submit">Invia richiesta dimostrativa <ArrowUpRight size={17}/></button>
  </form>;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (event.currentTarget.reportValidity()) setSent(true); }
  if (sent) return <DemoSuccess title="La simulazione del contatto è completata."/>;
  return <form className="booking-form contact-form" onSubmit={submit}>
    <div className="form-heading"><span className="eyebrow">Scrivici</span><h2>Un contatto, senza invio di dati.</h2><p>La simulazione resta nel browser: il modulo non invia né archivia informazioni.</p></div>
    <label>Nome<input name="name" autoComplete="name" required/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required/></label>
    <label className="form-full">Argomento<select defaultValue="" required><option value="" disabled>Seleziona</option><option>Informazioni generali</option><option>Specializzazioni</option><option>Accessibilità</option><option>Altro</option></select></label>
    <label className="form-full">Messaggio<textarea rows={4} maxLength={400} required placeholder="Non includere dati sanitari o informazioni personali reali"/></label>
    <label className="consent form-full"><input type="checkbox" required/><span>Ho letto l’<Link href="/privacy">informativa dimostrativa</Link>.</span></label>
    <button className="button form-full" type="submit">Simula l’invio <ArrowUpRight size={17}/></button>
  </form>;
}
