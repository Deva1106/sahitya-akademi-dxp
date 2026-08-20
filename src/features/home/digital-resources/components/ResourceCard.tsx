import Link from "next/link";

import type { DigitalResource } from "../types";

interface ResourceCardProps {
  resource: DigitalResource;
}

export function ResourceCard({
  resource,
}: ResourceCardProps) {
  return (
    <article
      className="
        group
        flex
        min-h-[300px]
        flex-col
        justify-between
        rounded-2xl
        border
        border-border
        bg-background
        p-7
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <div>
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-xl
            bg-primary/10
            text-2xl
            text-primary
          "
          aria-hidden="true"
        >
          {resource.icon}
        </div>

        <h3
          className="
            mt-7
            font-heading
            text-2xl
            font-bold
          "
        >
          {resource.title}
        </h3>

        <p
          className="
            mt-3
            text-sm
            leading-6
            text-muted-foreground
          "
        >
          {resource.description}
        </p>
      </div>

      <Link
        href={resource.href}
        className="
          mt-8
          inline-flex
          w-fit
          text-sm
          font-semibold
          text-primary
          underline-offset-4
          group-hover:underline
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-primary
        "
      >
        Explore resource →
      </Link>
    </article>
  );
}