import type { HeroSlide } from "../types";

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",

    title: "India's Literary Heritage",

    subtitle: "Across 24 Languages Since 1954",

    description:
      "Sahitya Akademi is India's National Academy of Letters dedicated to the promotion of literature through publications, awards, translations, literary events, and cultural exchange.",

    image: {
      src: "/hero/hero-slide-1.webp",
      alt: "Books, manuscripts and pen representing India's literary heritage",
    },

    buttons: [
      {
        label: "Explore Publications",
        href: "/publications",
        variant: "default",
      },
      {
        label: "Upcoming Events",
        href: "/events",
        variant: "outline",
      },
    ],
  },
];