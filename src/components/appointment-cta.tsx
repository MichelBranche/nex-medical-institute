import { ImageSection } from "@/components/image-section";
import { PrimaryButton } from "@/components/primary-button";
import { appointment } from "@/content/site";

export function AppointmentCTA({
  href = appointment.href,
  title = appointment.title,
  text = appointment.text,
  label = appointment.label,
}: {
  href?: string;
  title?: string;
  text?: string;
  label?: string;
}) {
  return (
    <section className="appointment" aria-labelledby="appointment-title">
      <div className="appointment-copy">
        <p className="kicker">{appointment.kicker}</p>
        <h2 id="appointment-title">{title}</h2>
      </div>
      <div className="appointment-action">
        <p>{text}</p>
        <p className="demo-flag">{appointment.note}</p>
        <PrimaryButton href={href}>{label}</PrimaryButton>
      </div>
      <ImageSection className="appointment-photo" image={appointment.image} ratio="cinema" position="18% 82%" sizes="(max-width: 799px) 100vw, 90vw" />
    </section>
  );
}
