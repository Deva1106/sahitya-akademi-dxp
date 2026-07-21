import { GovernmentBar } from "./government-bar";
import { HeaderTop } from "./header-top";
import { PrimaryNavigation } from "./primary-navigation";

export function Header() {
  return (
    <>
      <GovernmentBar />

      <HeaderTop />

      <PrimaryNavigation />
    </>
  );
}