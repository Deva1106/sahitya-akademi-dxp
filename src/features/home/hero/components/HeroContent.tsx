import { Stack } from "@/components/layout";

import type { HeroSlide } from "../types";

import { HeroButtons } from "./HeroButtons";

interface HeroContentProps {
  slide: HeroSlide;
}

export function HeroContent({
  slide,
}: HeroContentProps) {
  return (
    <Stack
      gap="lg"
      className="max-w-xl"
    >
      <header>
        <Stack gap="md">
          <h1
            id="hero-title"
            className="
              font-heading
              text-5xl
              font-bold
              leading-tight
              text-primary
            "
          >
            {slide.title}
          </h1>

          <h2
            className="
              text-2xl
              font-semibold
              text-foreground
            "
          >
            {slide.subtitle}
          </h2>
        </Stack>
      </header>

      <p
        className="
          text-lg
          leading-8
          text-muted-foreground
        "
      >
        {slide.description}
      </p>

      <HeroButtons buttons={slide.buttons} />
    </Stack>
  );
}