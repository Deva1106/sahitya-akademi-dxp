import {
  PageContainer,
  Section,
  Stack,
} from "@/components/layout";

import { SectionHeader } from "@/components/ui";

import { useAnnouncements } from "../hooks/useAnnouncements";

import { AnnouncementList } from "./AnnouncementList";
import { EventsPanel } from "./EventsPanel";

export function Announcements() {
  const {
    announcements,
    upcomingEvents,
  } = useAnnouncements();

  return (
    <Section>
      <PageContainer>
        <Stack>

          <SectionHeader
            title="Latest Announcements & Upcoming Events"
            description="Stay informed with the latest notices, literary events and official updates from Sahitya Akademi."
          />

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-5
              gap-8
            "
          >

            {/* Latest Announcements */}
            <div className="lg:col-span-3">
              <h3 className="mb-5 text-xl font-semibold text-foreground">
                Latest Announcements
              </h3>

              <AnnouncementList
                announcements={announcements}
              />
            </div>

            {/* Upcoming Events */}
            <div className="lg:col-span-2">
              <h3 className="mb-5 text-xl font-semibold text-foreground">
                Upcoming Events
              </h3>

              <EventsPanel
                events={upcomingEvents}
              />
            </div>

          </div>

        </Stack>
      </PageContainer>
    </Section>
  );
}