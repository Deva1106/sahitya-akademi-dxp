import type {
  PublicationCategory,
} from "../types";

export const publicationCategories: {
  value: PublicationCategory;
  label: string;
}[] = [
  {
    value: "all",
    label: "All Categories",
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

export const publicationLanguages = [
  "All Languages",
  "Assamese",
  "Bengali",
  "Bodo",
  "Dogri",
  "English",
  "Gujarati",
  "Hindi",
  "Kannada",
  "Kashmiri",
  "Konkani",
  "Maithili",
  "Malayalam",
  "Manipuri",
  "Marathi",
  "Nepali",
  "Odia",
  "Punjabi",
  "Rajasthani",
  "Sanskrit",
  "Santali",
  "Sindhi",
  "Tamil",
  "Telugu",
  "Urdu",
];

export const publicationYears = [
  "All Years",
  "2026",
  "2025",
  "2024",
  "2023",
  "2022",
  "2021",
  "2020",
];