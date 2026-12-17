"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { scheduleRefresh } from "@/lib/refresh";
import { ENTER_SPRING, TEXT_SPRING, springEase } from "@/lib/springs";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const STAGGER = ".spec-grid, .path-grid, .doctor-grid, .directory-grid, .card-grid, .env-grid, .value-grid, .proof ul, .approach-list";

export function SiteMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scope);
        const splits: SplitText[] = [];
        const enter = springEase(ENTER_SPRING);
        const text = springEase(TEXT_SPRING);

        const heroTitle = scope.querySelector<HTMLElement>("[data-hero] h1");
        if (heroTitle) {
          const split = SplitText.create(heroTitle, { type: "words", wordsClass: "reveal-word" });
          splits.push(split);
          gsap.from(split.words, {
            y: 28,
            opacity: 0,
            filter: "blur(8px)",
            duration: TEXT_SPRING.duration,
            stagger: 0.05,
            ease: text,
            clearProps: "filter",
          });
        }

        gsap.from(q("[data-hero] .lede, [data-hero] .hero-actions, [data-hero] .kicker"), {
          y: 16,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          delay: 0.2,
          ease: enter,
          clearProps: "transform,opacity",
        });

        const heroFrame = scope.querySelector<HTMLElement>("[data-hero] .image-frame");
        const heroImage = heroFrame?.querySelector("img");
        if (heroFrame) {
          gsap.fromTo(
            heroFrame,
            { clipPath: "inset(10% 10% 10% 10% round 1.25rem)" },
            { clipPath: "inset(0% round 1.25rem)", duration: 1.35, ease: enter, delay: 0.15, clearProps: "clipPath" },
          );
        }
        if (heroImage) {
          gsap.fromTo(heroImage, { scale: 1.08 }, { scale: 1, duration: 1.6, ease: enter, delay: 0.1, clearProps: "transform" });
        }

        gsap.utils.toArray<HTMLElement>(STAGGER, scope).forEach((group) => {
          const items = Array.from(group.children);
          if (!items.length) return;
          gsap.from(items, {
            y: 32,
            opacity: 0,
            duration: 0.95,
            stagger: 0.06,
            ease: enter,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });

        gsap.utils
          .toArray<HTMLElement>("main h1, main h2", scope)
          .filter((heading) => !heading.closest("[data-hero], .card-copy, .spec-card, .path-card, .doctor-card, .directory-card, .note-panel, .doctor-panel, .form-heading, .success-panel"))
          .forEach((heading) => {
            gsap.from(heading, {
              y: 24,
              opacity: 0,
              duration: 0.9,
              ease: enter,
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: heading, start: "top 90%", once: true },
            });
          });

        gsap.utils.toArray<HTMLElement>(".doctor-panel, .note-panel, .info-card, .map-panel, .demo-form, .booking-aside", scope).forEach((panel) => {
          gsap.from(panel, {
            y: 20,
            opacity: 0,
            duration: 0.85,
            ease: enter,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: panel, start: "top 92%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".image-frame", scope).forEach((frame) => {
          if (frame.closest("[data-hero], .spec-grid, .path-grid, .doctor-grid, .directory-grid, .card-grid, .env-grid")) return;
          gsap.fromTo(
            frame,
            { clipPath: "inset(8% round 1.25rem)" },
            {
              clipPath: "inset(0% round 1.25rem)",
              duration: 1.15,
              ease: enter,
              clearProps: "clipPath",
              scrollTrigger: { trigger: frame, start: "top 90%", once: true },
            },
          );
        });

        const scanner = scope.querySelector(".diagnostic-media img");
        if (scanner) {
          gsap.from(scanner, {
            scale: 1.08,
            duration: 1.2,
            ease: enter,
            clearProps: "transform",
            scrollTrigger: { trigger: scanner, start: "top 85%", once: true },
          });
        }

        scheduleRefresh();
        return () => splits.forEach((split) => split.revert());
      });
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={root} data-motion-root>
      {children}
    </div>
  );
}
