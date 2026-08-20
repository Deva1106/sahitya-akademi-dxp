import Link from "next/link";

import type { DigitalResource } from "../types";

interface ResourceWideCardProps {
  resource: DigitalResource;
}

export function ResourceWideCard({
  resource,
}: ResourceWideCardProps) {
  return (
    <article
      className="
        group
        rounded-2xl
        border
        border-border
        bg-primary
        p-7
        text-primary-foreground
        transition-all
        duration-300
        hover:shadow-lg
        md:p-8
      "
    >
      <div
        className="
          flex
          flex-col
          gap-6
          md:flex-row
          md:items-center
          md:justify-between
        "
      >
        <div className="flex items-start gap-5">
          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-white/10
              text-xl
            "
            aria-hidden="true"
          >
            {resource.icon}
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-white/60">
              Literary Resources
            </p>

            <h3 className="mt-1 font-heading text-2xl font-bold">
              {resource.title}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
              {resource.description}
            </p>
          </div>
        </div>

        <Link
          href={resource.href}
          className="
            inline-flex
            shrink-0
            items-center
            rounded-full
            bg-white
            px-5
            py-2.5
            text-sm
            font-semibold
            text-primary
            transition-transform
            hover:-translate-y-0.5
          "
        >
          Explore →
        </Link>
      </div>
    </article>
  );
}