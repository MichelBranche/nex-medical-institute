import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PrimaryButton } from "@/components/primary-button";
import { navigation, ui } from "@/content/site";

export function MobileNavigation({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div className="mobile-panel">
      <ul>
        {navigation.map((item) => {
          const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link href={item.href} aria-current={current ? "page" : undefined} onClick={onNavigate}>
                <span>{item.label}</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </li>
          );
        })}
      </ul>
      <PrimaryButton href="/prenota" className="mobile-cta" onClick={onNavigate}>
        {ui.book}
      </PrimaryButton>
    </div>
  );
}
