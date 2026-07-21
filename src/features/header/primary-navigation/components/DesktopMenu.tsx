import { useNavigation } from "../hooks/useNavigation";
import { NavigationItem } from "./NavigationItem";

export function DesktopMenu() {
  const { navigationItems } = useNavigation();

  return (
    <ul
      className="
        flex
        items-center
        justify-between
        h-14
      "
    >
      {navigationItems.map((item) => (
        <NavigationItem
          key={item.id}
          item={item}
        />
      ))}
    </ul>
  );
}