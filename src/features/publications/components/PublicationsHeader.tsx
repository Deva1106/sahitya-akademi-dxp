import { Search } from "lucide-react";

import { Heading } from "@/components/ui";

interface PublicationsHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export function PublicationsHeader({
  search,
  onSearchChange,
}: PublicationsHeaderProps) {
  return (
    <header className="space-y-6">
      <div className="max-w-3xl space-y-3">
        <Heading
          level={1}
          size="h1"
        >
          Publications
        </Heading>

        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          Explore publications from Sahitya Akademi representing
          India&apos;s diverse literary traditions, languages and genres.
        </p>
      </div>

      <div className="relative max-w-2xl">
        <label
          htmlFor="publication-search"
          className="sr-only"
        >
          Search publications
        </label>

        <Search
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-4
            top-1/2
            h-5
            w-5
            -translate-y-1/2
            text-muted-foreground
          "
        />

        <input
          id="publication-search"
          type="search"
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Search publications..."
          className="
            h-12
            w-full
            rounded-lg
            border
            border-border
            bg-background
            pl-12
            pr-4
            text-sm
            text-foreground
            outline-none
            transition-colors
            placeholder:text-muted-foreground
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        />
      </div>
    </header>
  );
}