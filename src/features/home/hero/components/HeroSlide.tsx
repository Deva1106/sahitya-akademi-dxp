import { Grid, Stack } from "@/components/layout";

import { HeroContent } from "./HeroContent";
import { HeroImage } from "./HeroImage";
import { HeroIndicators } from "./HeroIndicators";

import type { HeroSlide as HeroSlideType } from "../types";

interface HeroSlideProps {
  slide: HeroSlideType;
  active: number;
  total: number;
}

export function HeroSlide({
  slide,
  active,
  total,
}: HeroSlideProps) {
  return (
    <Stack gap="xl">
      <Grid
        columns={2}
        gap="xl"
        className="
          items-center
          min-h-[550px]
        "
      >
        <HeroContent slide={slide} />

        <HeroImage slide={slide} />
      </Grid>

      <HeroIndicators
        active={active}
        total={total}
      />
    </Stack>
  );
}