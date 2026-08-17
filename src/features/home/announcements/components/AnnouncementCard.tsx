import Link from "next/link";

import { Heading, Text } from "@/components/ui";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";

import type { Announcement } from "../types";

interface AnnouncementCardProps {
  announcement: Announcement;
}

export function AnnouncementCard({
  announcement,
}: AnnouncementCardProps) {
  return (
    <article
      className={cn(
        "rounded-xl border bg-card p-6 shadow-sm transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-md",
        announcement.isFeatured &&
          "border-primary bg-primary/5"
      )}
    >
      {/* Card Header */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span
          className="
            rounded-full
            bg-primary/10
            px-3
            py-1
            text-xs
            font-medium
            text-primary
          "
        >
          {announcement.category}
        </span>

        {announcement.isFeatured && (
          <span
            className="
              rounded-full
              bg-primary
              px-3
              py-1
              text-xs
              font-semibold
              text-white
            "
          >
            Featured
          </span>
        )}

        <Text
          variant="small"
          color="muted"
          className="ml-auto"
        >
          {formatDate(announcement.publishedAt)}
        </Text>
      </div>

      {/* Title */}
      <Heading
        level={3}
        size="h4"
        className="mb-3"
      >
        {announcement.title}
      </Heading>

      {/* Summary */}
      <Text
        color="muted"
        className="mb-5"
      >
        {announcement.summary}
      </Text>

      {/* Read More */}
      <Link
        href={announcement.href}
        aria-label={`Read more about ${announcement.title}`}
        className="
          inline-flex
          items-center
          font-medium
          text-primary
          transition-colors
          hover:underline
        "
      >
        Read More →
      </Link>
    </article>
  );
}