import { SecondaryButton } from "@/components/secondary-button";

export function SectionHeading({
  kicker,
  title,
  action,
}: {
  kicker: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {action ? <SecondaryButton href={action.href}>{action.label}</SecondaryButton> : null}
    </div>
  );
}
