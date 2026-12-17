import type { MetadataRoute } from "next";

const base = "https://nex-medical-institute.vercel.app";
const routes = ["", "/specializzazioni", "/specializzazioni/odontoiatria", "/specializzazioni/cardiologia", "/specializzazioni/ortopedia", "/specializzazioni/dermatologia", "/specializzazioni/psicologia", "/medici", "/prenota", "/la-clinica", "/diagnostica", "/prevenzione", "/contatti", "/faq", "/area-paziente", "/privacy", "/cookie", "/note-legali"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${base}${route}`, changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : route.startsWith("/specializzazioni/") ? 0.75 : 0.65 }));
}
