import type {
  Announcement,
  Event,
} from "../types";

export const announcements: Announcement[] = [
  {
    id: "announcement-1",
    title: "Applications Invited for Translation Award 2026",
    summary:
      "Sahitya Akademi invites applications from eligible translators across Indian languages.",
    category: "Awards",
    publishedAt: "2026-07-28",
    href: "/announcements/translation-award",
    isFeatured: true,
  },
  {
    id: "announcement-2",
    title: "Call for Papers: National Literary Seminar",
    summary:
      "Scholars are invited to submit papers for the upcoming national seminar.",
    category: "Seminar",
    publishedAt: "2026-07-25",
    href: "/announcements/literary-seminar",
  },
  {
    id: "announcement-3",
    title: "New Publications Released",
    summary:
      "Latest books published by Sahitya Akademi are now available.",
    category: "Publications",
    publishedAt: "2026-07-20",
    href: "/announcements/new-publications",
  },
];

export const upcomingEvents: Event[] = [
  {
    id: "event-1",
    title: "Poetry Reading Session",
    location: "New Delhi",
    startDate: "2026-08-05",
    href: "/events/poetry-reading",
  },
  {
    id: "event-2",
    title: "Meet the Author",
    location: "Kolkata",
    startDate: "2026-08-12",
    href: "/events/meet-author",
  },
  {
    id: "event-3",
    title: "Literary Workshop",
    location: "Bengaluru",
    startDate: "2026-08-20",
    href: "/events/literary-workshop",
  },
];