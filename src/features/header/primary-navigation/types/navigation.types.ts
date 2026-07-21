export interface NavigationItem {
  id: string;
  label: string;
  href: string;

  children?: NavigationItem[];

  external?: boolean;

  disabled?: boolean;
}