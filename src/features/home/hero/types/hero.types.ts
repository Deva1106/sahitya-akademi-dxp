import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";

export type HeroButtonVariant = VariantProps<
  typeof buttonVariants
>["variant"];

export interface HeroButton {
  label: string;
  href: string;
  variant: HeroButtonVariant;
}

export interface HeroImage {
  src: string;
  alt: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: HeroImage;
  buttons: HeroButton[];
}