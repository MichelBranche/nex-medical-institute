import { Heart, ScanLine, Stethoscope, Users, Waypoints, type LucideIcon } from "lucide-react";
import type { SVGProps } from "react";
import type { LineIconName } from "@/content/site";

function Venus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <circle cx="12" cy="8.5" r="4.5" />
      <path d="M12 13v8M9 17.5h6" />
    </svg>
  );
}

function Mars(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <circle cx="9.5" cy="14.5" r="4.5" />
      <path d="M13 11 19.5 4.5M15 4.5h4.5V9" />
    </svg>
  );
}

const icons: Record<LineIconName, LucideIcon | typeof Venus> = {
  stethoscope: Stethoscope,
  scan: ScanLine,
  team: Users,
  path: Waypoints,
  heart: Heart,
  venus: Venus,
  mars: Mars,
};

export function LineIcon({ name }: { name: LineIconName }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.5} />;
}
