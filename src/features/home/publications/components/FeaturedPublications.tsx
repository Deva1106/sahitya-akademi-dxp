import { PageContainer, Section } from "@/components/layout";

import { PublicationCarousel } from "./PublicationCarousel";
import { SalesCatalogue } from "./SalesCatalogue";

export function FeaturedPublications() {
  return (
    <Section>
      <PageContainer>
        <div
          className="
            grid
            grid-cols-1
            gap-8
            lg:grid-cols-2
          "
        >
          {/* 50% — Featured Publications */}

          <div className="min-w-0">
            <PublicationCarousel />
          </div>

          {/* 50% — Sales Catalogue */}

          <div className="min-w-0">
            <SalesCatalogue />
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}