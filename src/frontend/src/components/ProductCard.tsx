import {
  Activity,
  Disc3,
  Headphones,
  Heart,
  ShoppingBag,
  Watch,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../hooks/useAuth";
import { useLikeProduct } from "../hooks/useProducts";
import type { Category, Product } from "../types/product";

interface ProductCardProps {
  product: Product;
  index: number;
  onRequireAuth: () => void;
}

function CategoryIcon({ category }: { category: Category }) {
  const cls = "w-16 h-16 text-primary opacity-70";
  switch (category) {
    case "Smartwatch":
      return <Watch className={cls} />;
    case "Headphones":
      return <Headphones className={cls} />;
    case "Earbuds":
      return <Disc3 className={cls} />;
    case "Fitness Band":
      return <Activity className={cls} />;
    default:
      return <Watch className={cls} />;
  }
}

export function ProductCard({
  product,
  index,
  onRequireAuth,
}: ProductCardProps) {
  const { isAuthenticated } = useAuth();
  const likeMutation = useLikeProduct();

  function handleLike() {
    if (!isAuthenticated) {
      onRequireAuth();
      return;
    }
    likeMutation.mutate(product.id);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileHover={{ scale: 1.03 }}
      className="group relative flex flex-col rounded-2xl bg-card border border-border
        hover:border-primary/60 hover:shadow-glow-teal transition-all duration-300 overflow-hidden"
      data-ocid={`product-card-${product.id}`}
    >
      {/* Category badge */}
      <div className="px-4 pt-4">
        <span
          className="inline-block text-xs font-semibold tracking-widest uppercase
          text-primary bg-primary/10 rounded-full px-2.5 py-0.5"
        >
          {product.category}
        </span>
      </div>

      {/* Product image area */}
      <div
        className="relative flex items-center justify-center h-44 mx-4 my-3 rounded-xl
        bg-muted/40 overflow-hidden"
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain p-4 transition-transform duration-300
              group-hover:scale-105"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : null}
        {/* Fallback icon always rendered behind image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <CategoryIcon category={product.category} />
        </div>
      </div>

      {/* Product info */}
      <div className="flex flex-col flex-1 px-4 pb-4 gap-3">
        <div>
          <h3 className="font-display font-bold text-foreground text-base leading-snug line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {product.category}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-auto">
          {/* Like button */}
          <button
            type="button"
            onClick={handleLike}
            disabled={likeMutation.isPending}
            aria-label={product.isLiked ? "Unlike product" : "Like product"}
            data-ocid={`like-btn-${product.id}`}
            title={!isAuthenticated ? "Sign in to like products" : undefined}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border
              bg-muted/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-200
              text-muted-foreground hover:text-primary disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Heart
              className={`w-4 h-4 transition-colors duration-200 ${
                product.isLiked ? "fill-primary text-primary" : ""
              }`}
            />
            <span className="text-xs font-semibold tabular-nums">
              {product.likes.toLocaleString()}
            </span>
          </button>

          {/* Store button */}
          <button
            type="button"
            onClick={() =>
              window.alert(
                `${product.name} — coming soon to the Eco-Sync Store!`,
              )
            }
            aria-label={`Shop ${product.name}`}
            data-ocid={`shop-btn-${product.id}`}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl
              bg-primary text-primary-foreground font-semibold text-sm
              hover:brightness-110 active:scale-95 transition-all duration-200"
          >
            <ShoppingBag className="w-4 h-4" />
            Store
          </button>
        </div>
      </div>
    </motion.div>
  );
}
