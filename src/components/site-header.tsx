"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { MobileNavigation } from "@/components/mobile-navigation";
import { PrimaryButton } from "@/components/primary-button";
import { Wordmark } from "@/components/wordmark";
import { footerCopy, navigation, ui } from "@/content/site";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  useEffect(() => {
    const details = document.getElementById("mobile-navigation");
    if (details instanceof HTMLDetailsElement) details.open = false;
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const details = document.getElementById("mobile-navigation");
      if (details instanceof HTMLDetailsElement && details.open) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function closeMenu() {
    const details = document.getElementById("mobile-navigation");
    if (details instanceof HTMLDetailsElement) details.open = false;
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label={footerCopy.mainNav}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <PrimaryButton href="/prenota" className="header-cta">
          {ui.book}
        </PrimaryButton>
        <details id="mobile-navigation" className="mobile-nav">
          <summary>
            <Menu aria-hidden="true" className="icon-open" size={22} />
            <X aria-hidden="true" className="icon-close" size={22} />
            <span className="visually-hidden">{ui.menu}</span>
          </summary>
          <MobileNavigation pathname={pathname} onNavigate={closeMenu} />
        </details>
      </div>
    </header>
  );
}
