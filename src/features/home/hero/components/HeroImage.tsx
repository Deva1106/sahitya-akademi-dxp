import Image from "next/image";

import type { HeroSlide } from "../types";

interface HeroImageProps {
  slide: HeroSlide;
}

export function HeroImage({
  slide,
}: HeroImageProps) {
  return (
    <div
      className="
        relative
        h-[500px]
        w-full
        overflow-hidden
        rounded-2xl
      "
    >
      <Image
        src={slide.image.src}
        alt={slide.image.alt}
        fill
        priority
        className="object-cover"
        sizes="(min-width:1024px) 60vw, 100vw"
      />
    </div>
  );
}