import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Props = {
  children: ReactNode;
  className?: string;
  href: string;
  tone?: "default" | "inverse";
};

export function SecondaryButton({ children, className, href, tone = "default" }: Props) {
  const classNames = ["button", tone === "inverse" ? "button-inverse" : "button-secondary", className].filter(Boolean).join(" ");

  return (
    <Link className={classNames} href={href}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" className="button-icon" size={16} strokeWidth={1.75} />
    </Link>
  );
}
