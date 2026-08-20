"use client";

import type {
  PublicationCategory,
  PublicationFiltersState,
} from "../types";

interface PublicationFiltersProps {
  filters: PublicationFiltersState;
  onFiltersChange: (
    filters: PublicationFiltersState
  ) => void;
}

const categories: {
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

const languages = [
  "Hindi",
  "English",
  "Bengali",
  "Marathi",
  "Tamil",
];

const years = [
  "2026",
  "2025",
  "2024",
  "2023",
  "2022",
];

export function PublicationFilters({
  filters,
  onFiltersChange,
}: PublicationFiltersProps) {
  function updateFilters(
    changes: Partial<PublicationFiltersState>
  ) {
    onFiltersChange({
      ...filters,
      ...changes,
    });
  }

  function resetFilters() {
    onFiltersChange({
      search: "",
      category: "all",
      language: "",
      year: "",
    });
  }

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.language !== "" ||
    filters.year !== "";

  return (
    <div
      className="
        grid
        grid-cols-1
        gap-4
        rounded-xl
        border
        border-border
        bg-background
        p-5
        md:grid-cols-3
      "
    >
      {/* Category */}

      <div className="space-y-2">
        <label
          htmlFor="publication-category"
          className="text-sm font-medium"
        >
          Category
        </label>

        <select
          id="publication-category"
          value={filters.category}
          onChange={(event) =>
            updateFilters({
              category:
                event.target
                  .value as PublicationCategory,
            })
          }
          className="
            h-11
            w-full
            rounded-lg
            border
            border-border
            bg-background
            px-3
            text-sm
            text-foreground
            outline-none
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        >
          {categories.map((category) => (
            <option
              key={category.value}
              value={category.value}
            >
              {category.label}
            </option>
          ))}
        </select>
      </div>

      {/* Language */}

      <div className="space-y-2">
        <label
          htmlFor="publication-language"
          className="text-sm font-medium"
        >
          Language
        </label>

        <select
          id="publication-language"
          value={filters.language}
          onChange={(event) =>
            updateFilters({
              language: event.target.value,
            })
          }
          className="
            h-11
            w-full
            rounded-lg
            border
            border-border
            bg-background
            px-3
            text-sm
            text-foreground
            outline-none
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        >
          <option value="">
            All Languages
          </option>

          {languages.map((language) => (
            <option
              key={language}
              value={language}
            >
              {language}
            </option>
          ))}
        </select>
      </div>

      {/* Year */}

      <div className="space-y-2">
        <label
          htmlFor="publication-year"
          className="text-sm font-medium"
        >
          Publication Year
        </label>

        <select
          id="publication-year"
          value={filters.year}
          onChange={(event) =>
            updateFilters({
              year: event.target.value,
            })
          }
          className="
            h-11
            w-full
            rounded-lg
            border
            border-border
            bg-background
            px-3
            text-sm
            text-foreground
            outline-none
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        >
          <option value="">
            All Years
          </option>

          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Reset */}

      {hasActiveFilters && (
        <div className="md:col-span-3">
          <button
            type="button"
            onClick={resetFilters}
            className="
              text-sm
              font-medium
              text-primary
              underline-offset-4
              hover:underline
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
            "
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}