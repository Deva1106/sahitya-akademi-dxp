import {
  PageContainer,
  Section,
} from "@/components/layout";

import { awards } from "../data/awards.data";

import { AwardCard } from "./AwardCard";

export function AwardsFellowships() {
  return (
    <Section className="bg-muted/40">
      <PageContainer>
        <div className="space-y-10">
          {/* Header */}

          <div
            className="
              flex
              flex-col
              gap-4
              md:flex-row
              md:items-end
              md:justify-between
            "
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-primary">
                Recognition & Excellence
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
                Awards & Fellowships
              </h2>

              <p
                className="
                  mt-4
                  text-base
                  leading-7
                  text-muted-foreground
                "
              >
                Celebrating distinguished contributions
                to Indian literature and literary culture.
              </p>
            </div>

            <a
              href="/awards"
              className="
                w-fit
                text-sm
                font-medium
                text-primary
                underline-offset-4
                hover:underline
              "
            >
              View all awards →
            </a>
          </div>

          {/* Cards */}

          <div
            className="
              grid
              grid-cols-1
              gap-6
              md:grid-cols-3
            "
          >
            {awards.map((award) => (
              <AwardCard
                key={award.id}
                award={award}
              />
            ))}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}