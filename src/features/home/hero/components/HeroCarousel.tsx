import { useHero } from "../hooks/useHero";

import { HeroSlide } from "./HeroSlide";

export function HeroCarousel() {
  const { heroSlides } = useHero();

  if (heroSlides.length === 0) {
    return null;
  }

  const activeSlide = heroSlides[0];

  return (
  <HeroSlide
    slide={activeSlide}
    active={0}
    total={heroSlides.length}
  />
);
}