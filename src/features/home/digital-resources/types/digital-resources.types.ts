export type DigitalResourceType =
  | "library"
  | "archive"
  | "journals";

export interface DigitalResource {
  id: string;
  title: string;
  description: string;
  type: DigitalResourceType;
  href: string;
  icon?: string;
}