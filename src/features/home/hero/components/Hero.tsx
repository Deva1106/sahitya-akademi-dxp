import { PageContainer, Section } from "@/components/layout";

import { HeroCarousel } from "./HeroCarousel";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-background"
    >
      <PageContainer>
        <Section>
          <HeroCarousel />
        </Section>
      </PageContainer>
    </section>
  );
}