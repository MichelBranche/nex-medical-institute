/** Damped springs shared by CSS and GSAP. Fitted on the CTRL reference capture. */
export type Spring = { zeta: number; omega: number; duration: number };

export const UI_SPRING: Spring = { zeta: 0.8, omega: 22.5, duration: 0.4 };
export const TEXT_SPRING: Spring = { zeta: 1, omega: 4.6, duration: 2 };
export const ENTER_SPRING: Spring = { zeta: 0.86, omega: 7.5, duration: 1.2 };

function position({ zeta, omega }: Spring, t: number) {
  if (zeta < 1) {
    const wd = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t));
  }
  return 1 - Math.exp(-omega * t) * (1 + omega * t);
}

export function springEase(spring: Spring) {
  return (progress: number) => (progress >= 1 ? 1 : position(spring, progress * spring.duration));
}

export function springLinear(spring: Spring, steps = 40) {
  const stops: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const progress = i / steps;
    const value = i === steps ? 1 : position(spring, progress * spring.duration);
    stops.push(`${Number(value.toFixed(4))} ${Number((progress * 100).toFixed(2))}%`);
  }
  return `linear(${stops.join(", ")})`;
}
