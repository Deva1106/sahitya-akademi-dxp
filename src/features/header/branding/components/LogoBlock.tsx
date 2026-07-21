import Image from "next/image";
import Link from "next/link";

import { brandingInfo } from "../data/branding.data";export function LogoBlock() {
  return (
    <Link
      href={brandingInfo.href}
      className="flex items-center gap-4"
      aria-label="Go to Sahitya Akademi homepage"
    >
      <Image
        src={brandingInfo.logo}
        alt="Sahitya Akademi Logo"
        width={88}
        height={88}
        priority
      />

      <div className="flex flex-col">
        <span className="font-heading text-3xl font-bold tracking-tight">
          {brandingInfo.organisationName}
        </span>

        <span className="text-sm text-muted-foreground">
          {brandingInfo.tagline}
        </span>
      </div>
    </Link>
  );
}