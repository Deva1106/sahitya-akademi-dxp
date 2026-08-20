import Image from "next/image";
import Link from "next/link";

import type { Publication } from "../types";

interface PublicationCardProps {
  publication: Publication;
}

export function PublicationCard({
  publication,
}: PublicationCardProps) {
  return (
    <article
      className="
        group
        overflow-hidden
        rounded-xl
        border
        border-border
        bg-background
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-md
      "
    >
      <Link
        href={publication.href}
        className="
          block
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-primary
          focus-visible:ring-inset
        "
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <Image
            src={publication.coverImage.src}
            alt={publication.coverImage.alt}
            fill
            sizes="
              (max-width: 640px) 100vw,
              (max-width: 1024px) 50vw,
              25vw
            "
            className="
              object-cover
              transition-transform
              duration-300
              group-hover:scale-105
            "
          />
        </div>

        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-3">
            <span
              className="
                rounded-full
                bg-primary/10
                px-3
                py-1
                text-xs
                font-medium
                capitalize
                text-primary
              "
            >
              {publication.category}
            </span>

            <span className="text-xs text-muted-foreground">
              {publication.publishedYear}
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="line-clamp-2 text-lg font-semibold text-foreground">
              {publication.title}
            </h2>

            <p className="text-sm text-muted-foreground">
              {publication.author}
            </p>

            <p className="text-xs text-muted-foreground">
              {publication.language}
            </p>
          </div>

          <span
            className="
              inline-flex
              text-sm
              font-medium
              text-primary
              underline-offset-4
              group-hover:underline
            "
          >
            View publication →
          </span>
        </div>
      </Link>
    </article>
  );
}