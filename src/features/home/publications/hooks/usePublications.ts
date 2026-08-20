import { publications } from "../data/publication.data";

export function usePublications() {
  return {
    publications,

    featuredPublications: publications.filter(
      (publication) => publication.isFeatured
    ),
  };
}