import type { AwardItem } from "../types";

export const awards: AwardItem[] = [
  {
    id: "award-001",
    title: "Sahitya Akademi Awards",
    description:
      "Recognising outstanding literary works across India's diverse languages.",
    type: "award",
    href: "/awards",
    icon: "✦",
  },
  {
    id: "award-002",
    title: "Translation Awards",
    description:
      "Honouring excellence in bringing Indian literature across languages.",
    type: "translation",
    href: "/awards/translation",
    icon: "文",
  },
  {
    id: "award-003",
    title: "Sahitya Akademi Fellowships",
    description:
      "Recognising distinguished contribution to Indian literature and literary culture.",
    type: "fellowship",
    href: "/fellowships",
    icon: "★",
  },
];