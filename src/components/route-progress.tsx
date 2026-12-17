"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { UI_SPRING, springEase } from "@/lib/springs";

gsap.registerPlugin(useGSAP);

export function RouteProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const first = useRef(true);

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      if (!bar.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        bar.current,
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, opacity: 0, duration: 0.7, ease: springEase(UI_SPRING), transformOrigin: "left center" },
      );
    },
    { dependencies: [pathname] },
  );

  return <div ref={bar} className="route-progress" aria-hidden="true" />;
}
