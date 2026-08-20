export type PublicationCategory =
  | "all"
  | "poetry"
  | "fiction"
  | "essays"
  | "criticism"
  | "translation"
  | "children";
export interface PublicationFiltersState {
  search: string;
  category: PublicationCategory;
  language: string;
  year: string;
}
export interface Publication {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  language: string;
  category: PublicationCategory;
  publishedYear: number;
  coverImage: {
    src: string;
    alt: string;
  };
  isFeatured?: boolean;
  isNewRelease?: boolean;
  isAwardWinner?: boolean;
  href: string;
}