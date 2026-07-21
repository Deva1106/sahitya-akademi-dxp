import { PageContainer } from "@/components/layout";

import { DesktopMenu } from "./DesktopMenu";

export function PrimaryNavigation() {
  return (
    <nav
      aria-label="Primary Navigation"
      className="
         bg-[#6A0F12]
        text-white
        shadow-sm
      "
    >
      <PageContainer>
        <DesktopMenu />
      </PageContainer>
    </nav>
  );
}