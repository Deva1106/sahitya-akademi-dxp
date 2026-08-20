import { publications } from "../data/publication.data";

import type {
  PublicationFiltersState,
} from "../types";

interface UsePublicationsOptions {
  filters?: PublicationFiltersState;
}

const defaultFilters: PublicationFiltersState = {
  search: "",
  category: "all",
  language: "",
  year: "",
};

export function usePublications(
  options: UsePublicationsOptions = {}
) {
  const filters = {
    ...defaultFilters,
    ...options.filters,
  };

  const normalizedSearch =
    filters.search.trim().toLowerCase();

  const filteredPublications = publications.filter(
    (publication) => {
      // Search
      const matchesSearch =
        normalizedSearch === "" ||
        publication.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        publication.author
          .toLowerCase()
          .includes(normalizedSearch) ||
        publication.subtitle
          ?.toLowerCase()
          .includes(normalizedSearch);

      // Category
      const matchesCategory =
        filters.category === "all" ||
        publication.category === filters.category;

      // Language
      const matchesLanguage =
        filters.language === "" ||
        publication.language === filters.language;

      // Year
      const matchesYear =
        filters.year === "" ||
        publication.publishedYear.toString() ===
          filters.year;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLanguage &&
        matchesYear
      );
    }
  );

  return {
    publications: filteredPublications,
    total: filteredPublications.length,
  };
}