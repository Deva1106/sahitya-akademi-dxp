export type AwardType =
  | "award"
  | "fellowship"
  | "translation";

export interface AwardItem {
  id: string;
  title: string;
  description: string;
  type: AwardType;
  href: string;
  icon?: string;
}