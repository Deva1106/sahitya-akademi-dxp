"use client";

import { useState } from "react";

import { publications } from "@/features/publications/data/publication.data";

export function PublicationCarousel() {
  const featuredPublications = publications.filter(
    (publication) => publication.isFeatured
  );

  const [activeIndex, setActiveIndex] = useState(0);

  if (featuredPublications.length === 0) {
    return null;
  }

  const publication =
    featuredPublications[activeIndex];

  const goPrevious = () => {
    setActiveIndex((current) =>
      current === 0
        ? featuredPublications.length - 1
        : current - 1
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      current === featuredPublications.length - 1
        ? 0
        : current + 1
    );
  };

  return (
    <section aria-labelledby="featured-publications-heading">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-primary">
            Sahitya Akademi
          </p>

          <h2
            id="featured-publications-heading"
            className="
              mt-1
              font-heading
              text-2xl
              font-bold
              lg:text-3xl
            "
          >
            Featured Publications
          </h2>
        </div>

        <a
          href="/publications"
          className="
            text-sm
            font-medium
            text-primary
            underline-offset-4
            hover:underline
          "
        >
          View all
        </a>
      </div>

      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-border
          bg-background
        "
      >
        <div
          className="
            grid
            min-h-[420px]
            grid-cols-1
            md:grid-cols-2
          "
        >
          {/* Publication visual */}

          <div
            className="
              flex
              items-center
              justify-center
              bg-muted
              p-8
            "
          >
            {publication.coverImage ? (
              <img
                src={publication.coverImage.src}
                alt={publication.coverImage.alt}
                className="
                  h-72
                  w-52
                  rounded-md
                  object-cover
                  shadow-lg
                "
              />
            ) : (
              <div
                className="
                  flex
                  h-72
                  w-52
                  items-center
                  justify-center
                  rounded-md
                  border
                  border-border
                  bg-background
                  p-6
                  text-center
                  shadow-md
                "
              >
                <span className="font-heading text-xl font-semibold">
                  {publication.title}
                </span>
              </div>
            )}
          </div>

          {/* Publication information */}

          <div className="flex flex-col justify-between p-8">
            <div>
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

              <h3
                className="
                  mt-5
                  font-heading
                  text-2xl
                  font-bold
                  lg:text-3xl
                "
              >
                {publication.title}
              </h3>

              {publication.subtitle && (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {publication.subtitle}
                </p>
              )}

              <div className="mt-6 space-y-2 text-sm">
                <p>
                  <span className="text-muted-foreground">
                    Author:
                  </span>{" "}
                  {publication.author}
                </p>

                <p>
                  <span className="text-muted-foreground">
                    Language:
                  </span>{" "}
                  {publication.language}
                </p>

                <p>
                  <span className="text-muted-foreground">
                    Published:
                  </span>{" "}
                  {publication.publishedYear}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <a
                href={publication.href}
                className="
                  rounded-full
                  bg-primary
                  px-5
                  py-2.5
                  text-sm
                  font-medium
                  text-primary-foreground
                  transition-opacity
                  hover:opacity-90
                "
              >
                View Publication
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrevious}
                  aria-label="Previous featured publication"
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-border
                    transition-colors
                    hover:bg-muted
                  "
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next featured publication"
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-border
                    transition-colors
                    hover:bg-muted
                  "
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel indicators */}

        <div className="flex justify-center gap-2 border-t border-border p-4">
          {featuredPublications.map(
            (item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setActiveIndex(index)
                }
                aria-label={`Show ${item.title}`}
                aria-current={
                  index === activeIndex
                    ? "true"
                    : undefined
                }
                className={`
                  h-2
                  rounded-full
                  transition-all
                  ${
                    index === activeIndex
                      ? "w-6 bg-primary"
                      : "w-2 bg-muted-foreground/30"
                  }
                `}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}