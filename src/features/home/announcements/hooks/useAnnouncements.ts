import {
  announcements,
  upcomingEvents,
} from "../data/announcements.data";

export function useAnnouncements() {
  return {
    announcements,
    upcomingEvents,
  };
}