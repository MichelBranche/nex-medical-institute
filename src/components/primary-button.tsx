import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
};

export function PrimaryButton({ children, className, href, type = "button", onClick }: Props) {
  const classNames = ["button", "button-primary", className].filter(Boolean).join(" ");
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" className="button-icon" size={16} strokeWidth={1.75} />
    </>
  );

  if (href) {
    return (
      <Link className={classNames} href={href} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classNames} type={type}>
      {content}
    </button>
  );
}
