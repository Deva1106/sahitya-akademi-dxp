import Image from "next/image";

import { cn } from "@/lib/utils";

import type { HeroSlide as HeroSlideType } from "../types";

interface HeroImageProps {
  slide: HeroSlideType;
  className?: string;
}

export function HeroImage({
  slide,
  className,
}: HeroImageProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-2xl",
        className
      )}
    >
      <div className="relative aspect-4/3 w-full">
        <Image
          src={slide.image.src}
          alt={slide.image.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw,
                 (max-width: 1200px) 50vw,
                 600px"
          className="
            object-contain
            drop-shadow-2xl
            select-none
          "
        />
      </div>
    </div>
  );
}