import {
  PageContainer,
  Section,
} from "@/components/layout";

import { digitalResources } from "../data/digital-resources.data";

import { ResourceCard } from "./ResourceCard";
import { ResourceWideCard } from "./ResourceWideCard";

export function DigitalResources() {
  const primaryResources =
    digitalResources.filter(
      (resource) =>
        resource.type === "library" ||
        resource.type === "archive"
    );

  const wideResource =
    digitalResources.find(
      (resource) => resource.type === "journals"
    );

  return (
    <Section>
      <PageContainer>
        <div className="space-y-10">
          {/* Header */}

          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">
              Explore & Discover
            </p>

            <h2
              className="
                mt-2
                font-heading
                text-3xl
                font-bold
                tracking-tight
                lg:text-4xl
              "
            >
              Digital Library & Archive
            </h2>

            <p
              className="
                mt-4
                text-base
                leading-7
                text-muted-foreground
              "
            >
              Discover the literary resources, archives and
              continuing publications of Sahitya Akademi.
            </p>
          </div>

          {/* Primary resources */}

          <div
            className="
              grid
              grid-cols-1
              gap-6
              lg:grid-cols-2
            "
          >
            {primaryResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
              />
            ))}
          </div>

          {/* Wide resource */}

          {wideResource && (
            <ResourceWideCard
              resource={wideResource}
            />
          )}
        </div>
      </PageContainer>
    </Section>
  );
}