"use client";

import { cn } from "@/lib/utils";

import type { PublicationCategory } from "../types";
import { publicationCategories } from "../constants/publication.constants";

interface PublicationCategoriesProps {
  activeCategory: PublicationCategory;
  onCategoryChange: (
    category: PublicationCategory
  ) => void;
}

export function PublicationCategories({
  activeCategory,
  onCategoryChange,
}: PublicationCategoriesProps) {
  return (
    <div
      className="
        flex
        gap-2
        overflow-x-auto
        pb-2
        scrollbar-hide
      "
      role="tablist"
      aria-label="Publication categories"
    >
      {publicationCategories.map((category) => {
        const isActive =
          activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() =>
              onCategoryChange(category.value)
            }
            className={cn(
              `
                shrink-0
                rounded-full
                border
                px-4
                py-2
                text-sm
                font-medium
                transition-colors
              `,
              isActive
                ? `
                  border-primary
                  bg-primary
                  text-primary-foreground
                `
                : `
                  border-border
                  bg-background
                  text-muted-foreground
                  hover:border-primary
                  hover:text-primary
                `
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}