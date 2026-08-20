export type PublicationCategory =
  | "all"
  | "poetry"
  | "fiction"
  | "essays"
  | "criticism"
  | "translation"
  | "children";

export interface PublicationImage {
  src: string;
  alt: string;
}

export interface Publication {
  id: string;
  slug: string;

  title: string;
  subtitle?: string;

  author: string;

  language: string;
  category: PublicationCategory;

  isbn?: string;

  publishedYear: number;

  coverImage: PublicationImage;

  isFeatured: boolean;
  isNewRelease?: boolean;
  isAwardWinner?: boolean;

  href: string;
}