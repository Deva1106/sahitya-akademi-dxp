import { Stack } from "@/components/layout";
import { Heading } from "@/components/ui";

import type { Event } from "../types";
import Link from "next/link";

import { EventCard } from "./EventCard";

interface EventsPanelProps {
  events: Event[];
}

export function EventsPanel({
  events,
}: EventsPanelProps) {
  return (
    <aside
      aria-labelledby="upcoming-events-heading"
      className="
        rounded-2xl
        border
        bg-card
        p-6
        shadow-sm
      "
    >
      <Stack gap="lg">
        {/* <Heading
          level={2}
          size="h4"
          className="mb-2"
        >
          Upcoming Events
        </Heading> */}

        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}
      </Stack>
    </aside>
  );
}

<Link
  href="/events"
  className="
    inline-flex
    items-center
    font-medium
    text-primary
    hover:underline
  "
>
  View All Events →
</Link>