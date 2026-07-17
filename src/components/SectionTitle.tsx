import { CATEGORY_ICONS } from "@/src/lib/category-icons";
import type { CategoryIcon } from "@/src/types/menu";

export function SectionTitle({
  icon,
  label,
  subtitle,
}: {
  icon: CategoryIcon;
  label: string;
  subtitle: string;
}) {
  const Icon = CATEGORY_ICONS[icon];

  return (
    <div className="mb-6 flex items-start gap-3.5">
      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[28px]">
          {label}
        </h2>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>
    </div>
  );
}
