import { Coffee, Drumstick, IceCreamCone, Sunrise, UtensilsCrossed, type LucideIcon } from "lucide-react";

import type { CategoryIcon } from "@/src/types/menu";

export const CATEGORY_ICONS: Record<CategoryIcon, LucideIcon> = {
  tiffin: Sunrise,
  meals: UtensilsCrossed,
  "non-veg": Drumstick,
  beverages: Coffee,
  desserts: IceCreamCone,
};
