import type { PublicationCategory } from "../types";

export const publicationCategories: {
  value: PublicationCategory;
  label: string;
}[] = [
  {
    value: "all",
    label: "All",
  },
  {
    value: "poetry",
    label: "Poetry",
  },
  {
    value: "fiction",
    label: "Fiction",
  },
  {
    value: "essays",
    label: "Essays",
  },
  {
    value: "criticism",
    label: "Criticism",
  },
  {
    value: "translation",
    label: "Translation",
  },
  {
    value: "children",
    label: "Children",
  },
];