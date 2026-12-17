import type { Metadata } from "next";
import { defaultOg, site, type Photo } from "@/content/site";

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: Photo;
  absoluteTitle?: boolean;
}): Metadata {
  const image = input.image ?? defaultOg;
  const fullTitle = input.absoluteTitle ? input.title : `${input.title} | ${site.name}`;

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      type: "website",
      locale: "it_IT",
      siteName: site.name,
      title: fullTitle,
      description: input.description,
      url: input.path,
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
  };
}
