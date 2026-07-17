export type Dietary = "veg" | "non-veg";

export type CategoryIcon =
  | "meals"
  | "tiffin"
  | "non-veg"
  | "beverages"
  | "desserts";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  dietary: Dietary;
  popular?: boolean;
  chefSpecial?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  icon: CategoryIcon;
  items: MenuItem[];
}
