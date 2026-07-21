import type {
  GovernmentLogo,
  GovernmentUtilityLink,
} from "./GovernmentBar.types";

export const governmentLogos: GovernmentLogo[] = [
  {
    id: "goi",
    alt: "Government of India",
    image: "/logos/goi.svg",
    href: "#",
  },
  {
    id: "moc",
    alt: "Ministry of Culture",
    image: "/logos/ministry-culture.svg",
    href: "#",
  },
  {
    id: "akam",
    alt: "Azadi Ka Amrit Mahotsav",
    image: "/logos/akam.svg",
    href: "#",
  },
];

export const utilityLinks: GovernmentUtilityLink[] = [
  {
    id: "skip",
    label: "Skip to main content",
    href: "#main-content",
  },
  {
    id: "screen-reader",
    label: "Screen Reader Access",
    href: "#",
  },
  {
    id: "read-aloud",
    label: "Read Aloud",
    href: "#",
  },
];