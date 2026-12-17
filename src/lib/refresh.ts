import { ScrollTrigger } from "gsap/ScrollTrigger";

let frame = 0;

/** Coalesce ScrollTrigger.refresh calls into one frame. */
export function scheduleRefresh() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    ScrollTrigger.refresh();
  });
}
