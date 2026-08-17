import Link from "next/link";

import { Heading } from "./Heading";
import { Text } from "./Text";

interface SectionHeaderProps {
  title: string;
  description?: string;

  action?: {
    label: string;
    href: string;
  };

  centered?: boolean;
}

export function SectionHeader({
  title,
  description,
  action,
  centered = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`
        flex
        flex-col
        gap-4
        md:flex-row
        md:items-end
        md:justify-between
        ${centered ? "text-center md:text-center" : ""}
      `}
    >
      <div className="max-w-2xl">
        <Heading level={2} size="h2">
          {title}
        </Heading>

        {description && (
          <Text
            variant="lead"
            color="muted"
            className="mt-2"
          >
            {description}
          </Text>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="
            font-medium
            text-primary
            hover:underline
            whitespace-nowrap
          "
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}