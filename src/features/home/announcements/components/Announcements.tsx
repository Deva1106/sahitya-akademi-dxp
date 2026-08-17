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

  return ( <section className="bg-yellow-200 p-20">
      <h1>Announcements Working</h1>
    </section>
    // <Section>
    //   {/* <PageContainer>
    //     <Stack gap="xl">
    //       <SectionHeader
    //         title="Latest Announcements & Upcoming Events"
    //         description="Stay informed with the latest notices, literary events and official updates from Sahitya Akademi."
    //       />

    //       <div
    //         className="
    //           grid
    //           grid-cols-1
    //           lg:grid-cols-5
    //           gap-8
    //         "
    //       >
    //         <div className="lg:col-span-3">
    //           <AnnouncementList
    //             announcements={announcements}
    //           />
    //         </div>

    //         <div className="lg:col-span-2">
    //           <EventsPanel
    //             events={upcomingEvents}
    //           />
    //         </div>
    //       </div>
    //     </Stack>
    //   </PageContainer> */}
    // </Section>
  );
}