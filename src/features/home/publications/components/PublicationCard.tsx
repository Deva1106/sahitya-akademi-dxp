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
    <article className="group">
      <Link
        href={publication.href}
        className="
          block
          rounded-xl
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-primary
          focus-visible:ring-offset-4
        "
      >
        {/* Book Cover */}
        <div
          className="
            relative
            aspect-[3/4]
            overflow-hidden
            rounded-lg
            bg-muted
            shadow-sm
            transition-all
            duration-300
            group-hover:-translate-y-1
            group-hover:shadow-lg
          "
        >
          <Image
            src={publication.coverImage.src}
            alt={publication.coverImage.alt}
            fill
            sizes="
              (max-width: 640px) 75vw,
              (max-width: 1024px) 45vw,
              23vw
            "
            className="
              object-cover
              transition-transform
              duration-500
              group-hover:scale-[1.03]
            "
          />

          {publication.isNewRelease && (
            <span
              className="
                absolute
                left-3
                top-3
                rounded-full
                bg-primary
                px-3
                py-1
                text-xs
                font-medium
                text-primary-foreground
                shadow-sm
              "
            >
              New
            </span>
          )}

          {publication.isAwardWinner && (
            <span
              className="
                absolute
                right-3
                top-3
                rounded-full
                bg-secondary
                px-3
                py-1
                text-xs
                font-medium
                text-secondary-foreground
                shadow-sm
              "
            >
              Award
            </span>
          )}
        </div>

        {/* Publication Information */}
        <div className="pt-4">
          <p
            className="
              text-xs
              font-medium
              uppercase
              tracking-wide
              text-primary
            "
          >
            {publication.language}
          </p>

          <h3
            className="
              mt-1
              font-heading
              text-lg
              font-semibold
              leading-snug
              text-foreground
            "
          >
            {publication.title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {publication.author}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            {publication.publishedYear}
          </p>
        </div>
      </Link>
    </article>
  );
}