import { PageContainer } from "@/components/layout";

import { Branding } from "../branding";
// import { SearchBar } from "../header-actions";
import { HeaderActions } from "../header-actions";

export function HeaderTop() {
  return (
    <div className="border-b bg-background">
      <PageContainer>
        <div className="flex items-center justify-between py-6">
          <Branding />

          {/* <SearchBar /> */}

          <HeaderActions />
        </div>
      </PageContainer>
    </div>
  );
}