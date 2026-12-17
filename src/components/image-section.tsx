import Image from "next/image";
import type { Photo } from "@/content/site";

type Ratio = "wide" | "square" | "portrait" | "cinema";

export function ImageSection({
  image,
  sizes,
  ratio = "wide",
  priority = false,
  caption,
  className,
  position,
}: {
  image: Photo;
  sizes: string;
  ratio?: Ratio;
  priority?: boolean;
  caption?: string;
  className?: string;
  position?: string;
}) {
  return (
    <figure className={["image-section", className].filter(Boolean).join(" ")}>
      <div className={`image-frame ratio-${ratio}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
