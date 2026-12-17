"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { PrimaryButton } from "@/components/primary-button";
import { Wordmark } from "@/components/wordmark";
import { footerCopy, navigation, ui } from "@/content/site";
import { UI_SPRING, springLinear } from "@/lib/springs";
import "./site-header.css";

const PILL_IN = 12;
const PILL_OUT = 4;
const SPRING_CSS = springLinear(UI_SPRING);

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolledPill, setPill] = useState(false);
  const [open, setOpen] = useState(false);
  const pendingHref = useRef<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      setPill((on) => (on ? y > PILL_OUT : y > PILL_IN));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const openMobile = useCallback(() => {
    window.history.pushState({ ...window.history.state, nexMenu: true }, "");
    setOpen(true);
  }, []);

  const closeMobile = useCallback(() => {
    if (window.history.state?.nexMenu) window.history.back();
    else setOpen(false);
  }, []);

  const followFromMenu = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!window.history.state?.nexMenu) {
      setOpen(false);
      router.push(href);
      return;
    }
    pendingHref.current = href;
    window.history.back();
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const lenis = window.__lenis;
    html.classList.add("nav-open");
    lenis?.stop();
    const onPop = () => {
      setOpen(false);
      const href = pendingHref.current;
      pendingHref.current = null;
      if (href) router.push(href);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobile();
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    return () => {
      html.classList.remove("nav-open");
      lenis?.start();
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, closeMobile, router]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="hn" data-pill={scrolledPill ? "" : undefined} style={{ "--hn-spring": SPRING_CSS } as CSSProperties}>
      <div className="hn-bar">
        <div className="hn-row">
          <Wordmark />
          <nav className="hn-links" aria-label={footerCopy.mainNav}>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hn-link" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hn-end">
            <PrimaryButton href="/prenota" className="hn-cta">
              {ui.book}
            </PrimaryButton>
            <button
              type="button"
              className="hn-toggle"
              data-open={open ? "" : undefined}
              aria-expanded={open}
              aria-controls="hn-mobile"
              aria-label={open ? ui.closeMenu : ui.menu}
              onClick={() => (open ? closeMobile() : openMobile())}
            >
              <span className="hn-toggle-label" aria-hidden="true">
                {open ? ui.closeMenu : ui.menu}
              </span>
              <span className="hn-toggle-icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </div>

      <nav id="hn-mobile" className="hn-mobile" aria-label={footerCopy.mainNav} data-open={open ? "" : undefined} inert={!open} data-lenis-prevent>
        <div className="hn-mobile-inner">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="hn-mobile-link"
              style={{ "--i": index } as CSSProperties}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              onClick={(event) => followFromMenu(event, item.href)}
            >
              {item.label}
            </Link>
          ))}
          <PrimaryButton href="/prenota" className="hn-mobile-cta" onClick={(event) => followFromMenu(event as MouseEvent<HTMLAnchorElement>, "/prenota")}>
            {ui.book}
          </PrimaryButton>
        </div>
      </nav>

      <noscript>
        <nav className="hn-fallback" aria-label={footerCopy.mainNav}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="/prenota">{ui.book}</a>
        </nav>
      </noscript>
    </header>
  );
}
