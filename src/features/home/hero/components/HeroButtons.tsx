import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { HeroButton as HeroButtonType } from "../types";

interface HeroButtonsProps {
  buttons: HeroButtonType[];
}

export function HeroButtons({ buttons }: HeroButtonsProps) {
  return (
    <div
      className="
        flex
        flex-col
        gap-4
        sm:flex-row
        sm:items-center
      "
    >
      {buttons.map((button) => (
        <Button
          key={button.href}
          asChild
          size="lg"
          variant={button.variant}
          className={cn(
            "rounded-full px-8 transition-all duration-300",
            button.variant === "default" 
            // &&
            //   "shadow-md hover:shadow-lg"
          )}
        >
          <Link href={button.href}>
            {button.label}
          </Link>
        </Button>
      ))}
    </div>
  );
}