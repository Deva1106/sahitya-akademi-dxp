import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

import type { NavigationItem as NavigationItemType } from "../types/navigation.types";

interface NavigationItemProps {
  item: NavigationItemType;
}

export function NavigationItem({ item }: NavigationItemProps) {
  const hasChildren =
    item.children !== undefined && item.children.length > 0;

  // Temporary for Sprint 4.3
  const isActive = item.id === "home";

  return (
    <li>
      <Link
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        aria-disabled={item.disabled}
        className={cn(
          "flex items-center gap-1 px-4 py-5 text-sm font-medium transition-colors",
          "hover:bg-white/10",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
          isActive && "bg-white/10",
          item.disabled && "pointer-events-none opacity-50"
        )}
      >
        <span>{item.label}</span>

        {hasChildren && (
          <ChevronDown
            size={16}
            aria-hidden="true"
          />
        )}
      </Link>
    </li>
  );
}