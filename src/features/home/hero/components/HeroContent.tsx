import { Stack } from "@/components/layout";
import { Heading, Text } from "@/components/ui";

import { HeroButtons } from "./HeroButtons";

import { HeroSlide as HeroSlideType } from "../types";

interface HeroContentProps {
  slide: HeroSlideType;
}

export function HeroContent({ slide }: HeroContentProps) {
  return (
    <Stack gap="lg" className="max-w-xl">
      <header>
        <Stack gap="sm">
          <Heading
            level={1}
            size="display"
          >
            {slide.title}
          </Heading>

          <Text
            as="p"
            variant="lead"
            color="primary"
            className="font-semibold"
          >
            {slide.subtitle}
          </Text>
        </Stack>
      </header>

      <Text
        variant="body"
        color="muted"
        className="max-w-lg"
      >
        {slide.description}
      </Text>

      <HeroButtons buttons={slide.buttons} />
    </Stack>
  );
}