import Link from 'next/link';

export function SalesCatalogue() {
  return (
    <section aria-labelledby="sales-catalogue-heading">
      <div className="mb-6">
        <p className="text-sm font-medium text-secondary">Explore & Purchase</p>

        <h2
          id="sales-catalogue-heading"
          className="
            mt-1
            font-heading
            text-2xl
            font-bold
            lg:text-3xl
          "
        >
          Sales Catalogue
        </h2>
      </div>

      <div
        className="
          flex
          min-h-[420px]
          flex-col
          justify-between
          overflow-hidden
          rounded-2xl
          bg-primary
          p-8
          text-primary-foreground
          lg:p-10
        "
      >
        <div>
          <div
            className="
              mb-8
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-white/10
              text-2xl
            "
            aria-hidden="true"
          >
            📚
          </div>

          <h3
            className="
              max-w-md
              font-heading
              text-3xl
              font-bold
              lg:text-4xl
            "
          >
            Discover the World of Indian Literature
          </h3>

          <p className="mt-5 max-w-md text-sm leading-6 text-white/80">
            Explore Sahitya Akademi*apos logue of literary publications across India&apos diverse
            languages and literary traditions.
          </p>
        </div>

        <div className="mt-10">
          <div className="mb-6 grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs text-white/70">Languages</p>
            </div>

            <div>
              <p className="text-2xl font-bold">1954</p>
              <p className="text-xs text-white/70">Since</p>
            </div>

            <div>
              <p className="text-2xl font-bold">5000+</p>
              <p className="text-xs text-white/70">Publications</p>
            </div>
          </div>

          <Link
            href="/sales"
            className="
              inline-flex
              items-center
              rounded-full
              bg-white
              px-6
              py-3
              text-sm
              font-semibold
              text-primary
              transition-transform
              hover:-translate-y-0.5
            "
          >
            Browse Sales Catalogue →
          </Link>
        </div>
      </div>
    </section>
  );
}
