import Link from "next/link";

import { Button } from "@/components/ui/button";

import type { HeroButton } from "../types";

interface HeroButtonsProps {
  buttons: HeroButton[];
}

export function HeroButtons({
  buttons,
}: HeroButtonsProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {buttons.map((button) => (
        <Button
          key={button.label}
          asChild
          variant={
            button.variant === "primary"
              ? "default"
              : "outline"
          }
          size="lg"
        >
          <Link href={button.href}>
            {button.label}
          </Link>
        </Button>
      ))}
    </div>
  );
}