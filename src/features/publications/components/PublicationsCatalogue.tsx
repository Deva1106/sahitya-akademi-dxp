"use client";

import { useState } from "react";

import {
  PageContainer,
  Section,
  Stack,
} from "@/components/layout";

import { usePublications } from "../hooks/usePublications";

import { PublicationsHeader } from "./PublicationsHeader";
import { PublicationFilters } from "./PublicationFilters";
import { PublicationGrid } from "./PublicationGrid";

import type { PublicationFiltersState } from "../types";

const initialFilters: PublicationFiltersState = {
  search: "",
  category: "all",
  language: "",
  year: "",
};

export function PublicationsCatalogue() {
  const [filters, setFilters] =
    useState<PublicationFiltersState>(
      initialFilters
    );

  const {
    publications,
    total,
  } = usePublications({
    filters,
  });

  return (
    <Section>
      <PageContainer>
        <Stack>
          <PublicationsHeader
            search={filters.search}
            onSearchChange={(value) =>
              setFilters((current) => ({
                ...current,
                search: value,
              }))
            }
          />

          <PublicationFilters
            filters={filters}
            onFiltersChange={setFilters}
          />

          <div className="text-sm text-muted-foreground">
            {total} publications found
          </div>

          <PublicationGrid
  publications={publications}
/>
        </Stack>
      </PageContainer>
    </Section>
  );
}