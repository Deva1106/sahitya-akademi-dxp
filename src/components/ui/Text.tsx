import { ElementType } from "react";
import { cn } from "@/lib/utils";

type TextVariant =
  | "body"
  | "lead"
  | "small"
  | "caption";

type TextColor =
  | "default"
  | "muted"
  | "primary"
  | "white";

interface TextProps {
  as?: ElementType;
  variant?: TextVariant;
  color?: TextColor;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<TextVariant, string> = {
  body: "text-base leading-7",
  lead: "text-lg leading-8",
  small: "text-sm leading-6",
  caption: "text-xs leading-5",
};

const colorClasses: Record<TextColor, string> = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  primary: "text-primary",
  white: "text-white",
};

export function Text({
  as: Component = "p",
  variant = "body",
  color = "default",
  className,
  children,
}: TextProps) {
  return (
    <Component
      className={cn(
        variantClasses[variant],
        colorClasses[color],
        className
      )}
    >
      {children}
    </Component>
  );
}