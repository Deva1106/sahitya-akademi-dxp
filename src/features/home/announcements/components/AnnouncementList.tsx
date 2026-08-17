import type { Announcement } from "../types";

import { Stack } from "@/components/layout";

import { AnnouncementCard } from "./AnnouncementCard";

interface AnnouncementListProps {
  announcements: Announcement[];
}

export function AnnouncementList({
  announcements,
}: AnnouncementListProps) {
  return (
    <Stack gap="md">
      {announcements.map((announcement) => (
        <AnnouncementCard
          key={announcement.id}
          announcement={announcement}
        />
      ))}
    </Stack>
  );
}