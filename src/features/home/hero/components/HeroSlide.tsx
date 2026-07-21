import { Grid, Stack } from "@/components/layout";

import type { HeroSlide as HeroSlideType } from "../types";

import { HeroContent } from "./HeroContent";
import { HeroImage } from "./HeroImage";
import { HeroIndicators } from "./HeroIndicators";

interface HeroSlideProps {
  slide: HeroSlideType;
}

export function HeroSlide({
  slide,
}: HeroSlideProps) {
  return (
    <Stack gap="lg">
      <Grid
        columns={2}
        className="
          items-center
          gap-12
        "
      >
        <HeroContent slide={slide} />

        <HeroImage slide={slide} />
      </Grid>

      <HeroIndicators />
    </Stack>
  );
}