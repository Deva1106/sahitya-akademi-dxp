export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  href: string;
  isFeatured?: boolean;
}

export interface Event {
  id: string;
  title: string;
  location: string;
  startDate: string;
  href: string;
}