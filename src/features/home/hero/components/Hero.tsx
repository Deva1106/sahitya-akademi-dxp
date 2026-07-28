import { PageContainer, Section } from "@/components/layout";

import { HeroCarousel } from "./HeroCarousel";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="
        relative
        overflow-hidden
        bg-[#F8F4EC]
      "
    >
      <PageContainer>
        <Section className="py-16 lg:py-24">
          <HeroCarousel />
        </Section>
      </PageContainer>
    </section>
  );
}