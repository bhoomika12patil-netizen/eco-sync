import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import type { Tab } from "../types/product";
import { ProductCard } from "./ProductCard";

const TABS: Tab[] = ["3D Products", "Pola"];

const TAB_CATEGORIES: Record<Tab, string[]> = {
  "3D Products": ["Smartwatch", "Headphones", "Earbuds", "Fitness Band"],
  Pola: ["Earbuds", "Fitness Band"],
};

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: 4 }, (_, i) => `skel-${i}`).map((id) => (
        <div
          key={id}
          className="rounded-2xl bg-card border border-border p-4 space-y-3"
        >
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-44 w-full rounded-xl" />
          <Skeleton className="h-5 w-3/4 rounded" />
          <Skeleton className="h-4 w-1/2 rounded" />
          <div className="flex gap-2">
            <Skeleton className="h-9 w-16 rounded-xl" />
            <Skeleton className="h-9 flex-1 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface ProductsSectionProps {
  onRequireAuth: () => void;
}

export function ProductsSection({ onRequireAuth }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<Tab>("3D Products");
  const { data: products, isLoading } = useProducts();

  const filtered =
    products?.filter((p) => TAB_CATEGORIES[activeTab].includes(p.category)) ??
    [];

  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-background"
      id="products"
      aria-labelledby="products-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2
            id="products-heading"
            className="font-display text-3xl md:text-4xl font-bold text-foreground"
          >
            Our Products
          </h2>
        </motion.div>

        {/* Tab bar */}
        <div
          className="flex items-end gap-6 border-b border-border mb-8"
          role="tablist"
          aria-label="Product tabs"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`tabpanel-${tab}`}
                data-ocid={`tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3 text-base font-semibold font-display transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm
                  ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tab}
                {isActive && (
                  <motion.span
                    layoutId="active-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Products grid */}
        <div
          id={`tabpanel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
        >
          {isLoading ? (
            <ProductsSkeleton />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                data-ocid="products-grid"
              >
                {filtered.length > 0 ? (
                  filtered.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      onRequireAuth={onRequireAuth}
                    />
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="col-span-full flex flex-col items-center justify-center py-20 gap-4 text-center"
                    data-ocid="products-empty-state"
                  >
                    <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center">
                      <span className="text-3xl">📦</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      No products yet
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-xs">
                      Products in the {activeTab} collection will appear here
                      once available.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
