import { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type StackGap =
  | "none"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl";

interface StackProps
  extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  gap?: StackGap;
}

const gapClasses: Record<StackGap, string> = {
  none: "gap-0",
  xs: "gap-2",
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
  xl: "gap-12",
};

export function Stack({
  children,
  className,
  gap = "md",
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        gapClasses[gap],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}