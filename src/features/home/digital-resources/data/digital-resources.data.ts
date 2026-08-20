import type { DigitalResource } from "../types";

export const digitalResources: DigitalResource[] = [
  {
    id: "resource-library",
    title: "Digital Library",
    description:
      "Explore Sahitya Akademi's digital literary resources and publications.",
    type: "library",
    href: "/library",
    icon: "▤",
  },
  {
    id: "resource-archive",
    title: "Archive",
    description:
      "Discover literary records, historical material and the Akademi's cultural heritage.",
    type: "archive",
    href: "/archive",
    icon: "▥",
  },
  {
    id: "resource-journals",
    title: "Journals & Periodicals",
    description:
      "Explore literary journals, periodicals and continuing publications.",
    type: "journals",
    href: "/journals",
    icon: "▧",
  },
];