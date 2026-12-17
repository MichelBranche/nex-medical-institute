"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { PrimaryButton } from "@/components/primary-button";
import { forms, isSpecialtySlug, specialtySlugs, specialties, ui } from "@/content/site";

type ErrorKey = keyof typeof forms.errors;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function textValue(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

function phoneError(value: string, required: boolean): string | undefined {
  if (!value) return required ? forms.errors.tel : undefined;
  const count = value.replace(/\D/g, "").length;
  if (count < 8 || count > 15) return forms.errors.tel;
  return undefined;
}

function validateBooking(data: FormData): Partial<Record<ErrorKey, string>> {
  const errors: Partial<Record<ErrorKey, string>> = {};
  if (textValue(data, "given-name").length < 2) errors["given-name"] = forms.errors["given-name"];
  if (textValue(data, "family-name").length < 2) errors["family-name"] = forms.errors["family-name"];
  if (!emailPattern.test(textValue(data, "email"))) errors.email = forms.errors.email;
  const tel = phoneError(textValue(data, "tel"), true);
  if (tel) errors.tel = tel;
  if (!textValue(data, "specializzazione")) errors.specializzazione = forms.errors.specializzazione;
  if (!textValue(data, "contatto")) errors.contatto = forms.errors.contatto;
  if (textValue(data, "message").length > 400) errors.message = forms.errors.message;
  if (data.get("privacy") !== "on") errors.privacy = forms.errors.privacy;
  return errors;
}

function validateContact(data: FormData): Partial<Record<ErrorKey, string>> {
  const errors: Partial<Record<ErrorKey, string>> = {};
  if (textValue(data, "name").length < 2) errors.name = forms.errors.name;
  if (!emailPattern.test(textValue(data, "email"))) errors.email = forms.errors.email;
  const tel = phoneError(textValue(data, "tel"), false);
  if (tel) errors.tel = tel;
  if (!textValue(data, "argomento")) errors.argomento = forms.errors.argomento;
  const message = textValue(data, "messaggio");
  if (message.length < 8) errors.messaggio = forms.errors.messaggio;
  if (message.length > 400) errors.messaggio = forms.errors.message;
  if (data.get("privacy") !== "on") errors.privacy = forms.errors.privacy;
  return errors;
}

function Success({ title, text }: { title: string; text: string }) {
  return (
    <div className="success-panel" role="status" aria-live="polite">
      <p className="kicker">{ui.demoBadge}</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <Link className="text-link" href="/">
        {ui.backHome}
      </Link>
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error">
      {message}
    </p>
  );
}

export function BookingForm({ preferredArea = "", blocked = false }: { preferredArea?: string; blocked?: boolean }) {
  return (
    <DemoForm
      kind="booking"
      blocked={blocked}
      defaultSpecialty={isSpecialtySlug(preferredArea) ? preferredArea : ""}
    />
  );
}

export function ContactForm({ blocked = false }: { blocked?: boolean }) {
  return <DemoForm kind="contact" blocked={blocked} />;
}

function DemoForm({
  kind,
  blocked,
  defaultSpecialty = "",
}: {
  kind: "booking" | "contact";
  blocked: boolean;
  defaultSpecialty?: string;
}) {
  const copy = kind === "booking" ? forms.booking : forms.contact;
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const baseId = useId();

  useEffect(() => {
    if (!announcement) return;
    const timer = window.setTimeout(() => setAnnouncement(""), 2500);
    return () => window.clearTimeout(timer);
  }, [announcement]);

  function shown(name: ErrorKey) {
    return Boolean((submitted || touched[name]) && errors[name]);
  }

  function describedBy(name: ErrorKey, hintId?: string) {
    return [hintId, shown(name) ? `${baseId}-${name}-error` : undefined].filter(Boolean).join(" ") || undefined;
  }

  function revalidate(form: HTMLFormElement) {
    const data = new FormData(form);
    setErrors(kind === "booking" ? validateBooking(data) : validateContact(data));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = kind === "booking" ? validateBooking(new FormData(event.currentTarget)) : validateContact(new FormData(event.currentTarget));
    setErrors(next);
    setSubmitted(true);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`${baseId}-${first}`)?.focus();
      return;
    }
    setDone(true);
  }

  if (done) return <Success title={copy.successTitle} text={copy.success} />;

  return (
    <form ref={formRef} className="demo-form" method="post" action={forms.action} noValidate onSubmit={onSubmit} onBlur={(event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
      if (!target.name) return;
      setTouched((current) => ({ ...current, [target.name]: true }));
      const next = kind === "booking" ? validateBooking(new FormData(event.currentTarget)) : validateContact(new FormData(event.currentTarget));
      setErrors(next);
      const message = next[target.name as ErrorKey];
      if (message) window.setTimeout(() => setAnnouncement(message), 120);
    }} onChange={(event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
      if (submitted || touched[target.name]) revalidate(event.currentTarget);
    }}>
      <div className="form-heading">
        <p className="kicker">{copy.kicker}</p>
        <h2>{copy.title}</h2>
        <p>{copy.lede}</p>
      </div>
      {blocked ? <p className="form-alert">{forms.blocked}</p> : null}
      {submitted && Object.keys(errors).length > 0 ? <p className="form-alert">{forms.summary}</p> : null}
      <div className="visually-hidden" aria-live="polite">{announcement}</div>

      {kind === "booking" ? (
        <div className="form-grid">
          <TextField id={`${baseId}-given-name`} name="given-name" label={forms.labels.givenName} autoComplete="given-name" invalid={shown("given-name")} describedBy={describedBy("given-name")} error={errors["given-name"]} errorId={`${baseId}-given-name-error`} />
          <TextField id={`${baseId}-family-name`} name="family-name" label={forms.labels.familyName} autoComplete="family-name" invalid={shown("family-name")} describedBy={describedBy("family-name")} error={errors["family-name"]} errorId={`${baseId}-family-name-error`} />
          <TextField id={`${baseId}-email`} name="email" type="email" label={forms.labels.email} autoComplete="email" inputMode="email" invalid={shown("email")} describedBy={describedBy("email")} error={errors.email} errorId={`${baseId}-email-error`} />
          <TextField id={`${baseId}-tel`} name="tel" type="tel" label={forms.labels.tel} autoComplete="tel" inputMode="tel" invalid={shown("tel")} describedBy={describedBy("tel")} error={errors.tel} errorId={`${baseId}-tel-error`} />
          <SelectField id={`${baseId}-specializzazione`} name="specializzazione" label={forms.labels.specialty} defaultValue={defaultSpecialty} invalid={shown("specializzazione")} describedBy={describedBy("specializzazione")} error={errors.specializzazione} errorId={`${baseId}-specializzazione-error`} options={specialtySlugs.map((slug) => ({ value: slug, label: specialties[slug].name }))} />
          <SelectField id={`${baseId}-contatto`} name="contatto" label={forms.labels.contact} invalid={shown("contatto")} describedBy={describedBy("contatto")} error={errors.contatto} errorId={`${baseId}-contatto-error`} options={forms.contactMethods.map((item) => ({ value: item.value, label: item.label }))} />
          <TextArea id={`${baseId}-message`} name="message" label={forms.labels.message} hint={forms.labels.optional} hintId={`${baseId}-message-hint`} invalid={shown("message")} describedBy={describedBy("message", `${baseId}-message-hint`)} error={errors.message} errorId={`${baseId}-message-error`} />
          <Consent id={`${baseId}-privacy`} invalid={shown("privacy")} describedBy={describedBy("privacy")} error={errors.privacy} errorId={`${baseId}-privacy-error`} />
        </div>
      ) : (
        <div className="form-grid">
          <TextField id={`${baseId}-name`} name="name" label={forms.labels.fullName} autoComplete="name" invalid={shown("name")} describedBy={describedBy("name")} error={errors.name} errorId={`${baseId}-name-error`} />
          <TextField id={`${baseId}-email`} name="email" type="email" label={forms.labels.email} autoComplete="email" inputMode="email" invalid={shown("email")} describedBy={describedBy("email")} error={errors.email} errorId={`${baseId}-email-error`} />
          <TextField id={`${baseId}-tel`} name="tel" type="tel" label={forms.labels.tel} autoComplete="tel" inputMode="tel" required={false} invalid={shown("tel")} describedBy={describedBy("tel", `${baseId}-tel-hint`)} error={errors.tel} errorId={`${baseId}-tel-error`} hint={forms.labels.optional} hintId={`${baseId}-tel-hint`} />
          <SelectField id={`${baseId}-argomento`} name="argomento" label={forms.labels.topic} full invalid={shown("argomento")} describedBy={describedBy("argomento")} error={errors.argomento} errorId={`${baseId}-argomento-error`} options={forms.topics.map((item) => ({ value: item.value, label: item.label }))} />
          <TextArea id={`${baseId}-messaggio`} name="messaggio" label={forms.labels.message} hint={forms.labels.requiredMessage} hintId={`${baseId}-messaggio-hint`} required invalid={shown("messaggio")} describedBy={describedBy("messaggio", `${baseId}-messaggio-hint`)} error={errors.messaggio} errorId={`${baseId}-messaggio-error`} />
          <Consent id={`${baseId}-privacy`} invalid={shown("privacy")} describedBy={describedBy("privacy")} error={errors.privacy} errorId={`${baseId}-privacy-error`} />
        </div>
      )}
      <PrimaryButton type="submit">{copy.submit}</PrimaryButton>
    </form>
  );
}

function TextField({
  id, name, label, type = "text", autoComplete, inputMode, required = true, hint, hintId, invalid, describedBy, error, errorId,
}: {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete: string;
  inputMode?: "email" | "tel";
  required?: boolean;
  hint?: string;
  hintId?: string;
  invalid: boolean;
  describedBy?: string;
  error?: string;
  errorId: string;
}) {
  return (
    <div className={hint ? "field field-full" : "field"}>
      <label htmlFor={id}>{label}</label>
      {hint ? <p id={hintId} className="field-hint">{hint}</p> : null}
      <input id={id} name={name} type={type} autoComplete={autoComplete} inputMode={inputMode} required={required} aria-invalid={invalid} aria-describedby={describedBy} className={invalid ? "is-invalid" : undefined} />
      <FieldError id={errorId} message={invalid ? error : undefined} />
    </div>
  );
}

function SelectField({
  id, name, label, options, defaultValue = "", full = false, invalid, describedBy, error, errorId,
}: {
  id: string;
  name: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  full?: boolean;
  invalid: boolean;
  describedBy?: string;
  error?: string;
  errorId: string;
}) {
  return (
    <div className={full ? "field field-full" : "field"}>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} defaultValue={defaultValue} required aria-invalid={invalid} aria-describedby={describedBy} className={invalid ? "is-invalid" : undefined}>
        <option value="">{forms.labels.select}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      <FieldError id={errorId} message={invalid ? error : undefined} />
    </div>
  );
}

function TextArea({
  id, name, label, hint, hintId, required = false, invalid, describedBy, error, errorId,
}: {
  id: string;
  name: string;
  label: string;
  hint: string;
  hintId: string;
  required?: boolean;
  invalid: boolean;
  describedBy?: string;
  error?: string;
  errorId: string;
}) {
  return (
    <div className="field field-full">
      <label htmlFor={id}>{label}</label>
      <p id={hintId} className="field-hint">{hint}</p>
      <textarea id={id} name={name} rows={4} maxLength={400} required={required} aria-invalid={invalid} aria-describedby={describedBy} className={invalid ? "is-invalid" : undefined} />
      <FieldError id={errorId} message={invalid ? error : undefined} />
    </div>
  );
}

function Consent({ id, invalid, describedBy, error, errorId }: { id: string; invalid: boolean; describedBy?: string; error?: string; errorId: string }) {
  return (
    <div className="field field-full consent">
      <div className="consent-row">
        <input id={id} name="privacy" type="checkbox" required aria-invalid={invalid} aria-describedby={describedBy} className={invalid ? "is-invalid" : undefined} />
        <label htmlFor={id}>{forms.consentLabel}</label>
      </div>
      <Link href="/privacy">{ui.readPrivacy}</Link>
      <FieldError id={errorId} message={invalid ? error : undefined} />
    </div>
  );
}
