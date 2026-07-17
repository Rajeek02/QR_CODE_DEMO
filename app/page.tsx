import { CategoryTabs } from "@/src/components/CategoryTabs";
import { Footer } from "@/src/components/Footer";
import { Hero } from "@/src/components/Hero";
import { MenuCard } from "@/src/components/MenuCard";
import { RestaurantHeader } from "@/src/components/RestaurantHeader";
import { SectionTitle } from "@/src/components/SectionTitle";
import { menu } from "@/src/data/menu";
import { cn } from "@/src/lib/utils";

export default function MenuPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <RestaurantHeader />
      <Hero />
      <CategoryTabs categories={menu} />

      <div>
        {menu.map((category, index) => (
          <section
            key={category.id}
            id={category.id}
            className={cn(
              "scroll-mt-32 px-6 py-12 sm:py-16",
              index % 2 === 1 && "bg-[#F4F0E7]/60"
            )}
          >
            <div className="mx-auto max-w-3xl">
              <SectionTitle
                icon={category.icon}
                label={category.label}
                subtitle={category.subtitle}
              />

              <div className="grid gap-3.5 sm:grid-cols-2">
                {category.items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </main>
  );
}
