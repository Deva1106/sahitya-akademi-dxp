import Link from "next/link";

import { Grid } from "@/components/layout";
import { Heading, Text } from "@/components/ui";

import type { Event } from "../types";

interface EventCardProps {
  event: Event;
}

function formatEventDate(date: string) {
  const d = new Date(date);

  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: d.toLocaleString("en-IN", {
      month: "short",
    }),
  };
}

export function EventCard({
  event,
}: EventCardProps) {
  const { day, month } = formatEventDate(
    event.startDate
  );

  return (
    <Link
      href={event.href}
      className="
        block
        rounded-xl
        border
        p-4
        transition-all
        hover:border-primary
        hover:shadow-md
      "
    >
      <Grid
        className="grid-cols-[64px_1fr] items-center gap-4"
      >
        <div
          className="
            flex
            h-16
            w-16
            flex-col
            items-center
            justify-center
            rounded-lg
            bg-primary
            text-white
          "
        >
          <span className="text-xl font-bold">
            {day}
          </span>

          <span className="text-xs uppercase">
            {month}
          </span>
        </div>

        <div>
          <Heading
            level={3}
            size="h5"
            className="mb-1"
          >
            {event.title}
          </Heading>

          <Text
            variant="small"
            color="muted"
          >
            {event.location}
          </Text>
        </div>
      </Grid>
    </Link>
  );
}