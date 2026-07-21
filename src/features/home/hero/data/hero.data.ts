import type { HeroSlide } from "../types";

export const heroSlides: HeroSlide[] = [
  {
    id: "hero-1",
    title: "India's Literary Heritage",
    subtitle: "Across 24 Languages Since 1954",
    description:
      "Sahitya Akademi promotes and preserves the rich literary traditions of India and fosters creativity across languages and cultures.",
    image: "/hero/hero-slide-1.jpg",
    alt: "Books and pen representing India's literary heritage",
    buttons: [
      {
        label: "Explore Publications",
        href: "/publications",
        variant: "primary",
      },
      {
        label: "Upcoming Events",
        href: "/events",
        variant: "secondary",
      },
    ],
  },
];