import type { Publication } from "../types";
import { PublicationCard } from "./PublicationCard";

interface PublicationGridProps {
  publications: Publication[];
}

export function PublicationGrid({
  publications,
}: PublicationGridProps) {
  if (publications.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-background p-10 text-center">
        <h2 className="text-lg font-semibold">
          No publications found
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Publication results"
      className="
        grid
        grid-cols-1
        gap-6
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
    >
      {publications.map((publication) => (
        <PublicationCard
          key={publication.id}
          publication={publication}
        />
      ))}
    </section>
  );
}