import Link from "next/link";

import type { AwardItem } from "../types";

interface AwardCardProps {
  award: AwardItem;
}

export function AwardCard({
  award,
}: AwardCardProps) {
  return (
    <article
      className="
        group
        flex
        min-h-[280px]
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
        hover:shadow-md
      "
    >
      <div>
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-primary/10
            text-xl
            text-primary
          "
          aria-hidden="true"
        >
          {award.icon}
        </div>

        <p
          className="
            mt-6
            text-xs
            font-medium
            uppercase
            tracking-wider
            text-primary
          "
        >
          {award.type}
        </p>

        <h3
          className="
            mt-2
            font-heading
            text-xl
            font-bold
            lg:text-2xl
          "
        >
          {award.title}
        </h3>

        <p
          className="
            mt-3
            text-sm
            leading-6
            text-muted-foreground
          "
        >
          {award.description}
        </p>
      </div>

      <Link
        href={award.href}
        className="
          mt-8
          inline-flex
          w-fit
          text-sm
          font-medium
          text-primary
          underline-offset-4
          group-hover:underline
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-primary
        "
      >
        Explore →
      </Link>
    </article>
  );
}