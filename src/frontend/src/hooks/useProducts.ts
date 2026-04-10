import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product } from "../types/product";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "alpha-smartwatch",
    name: "Eco-Sync Alpha Smartwatch",
    category: "Smartwatch",
    description:
      "Advanced health tracking with solar charging and 30-day battery life.",
    price: 299,
    imageUrl:
      "/assets/generated/product-smartwatch-transparent.dim_400x400.png",
    likes: 1240,
    views: 8432,
    isLiked: false,
  },
  {
    id: "aria-headphones",
    name: "Eco-Sync Aria Wireless Headphones",
    category: "Headphones",
    description:
      "Studio-grade audio with active noise cancellation and bamboo accents.",
    price: 199,
    imageUrl:
      "/assets/generated/product-headphones-transparent.dim_400x400.png",
    likes: 987,
    views: 6100,
    isLiked: false,
  },
  {
    id: "buds-pro",
    name: "Eco-Sync Buds Pro",
    category: "Earbuds",
    description:
      "True wireless earbuds with adaptive sound and recycled ocean plastic.",
    price: 149,
    imageUrl: "/assets/generated/product-earbuds-transparent.dim_400x400.png",
    likes: 1560,
    views: 9870,
    isLiked: true,
  },
  {
    id: "terra-fitness",
    name: "Eco-Sync Terra Fitness Band",
    category: "Fitness Band",
    description:
      "Lightweight fitness tracker with continuous heart rate and SpO2 monitoring.",
    price: 89,
    imageUrl:
      "/assets/generated/product-fitnessband-transparent.dim_400x400.png",
    likes: 743,
    views: 4210,
    isLiked: false,
  },
];

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => MOCK_PRODUCTS,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useTopLiked() {
  return useQuery<Product[]>({
    queryKey: ["products", "topLiked"],
    queryFn: async () =>
      [...MOCK_PRODUCTS].sort((a, b) => b.likes - a.likes).slice(0, 3),
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useLikeProduct() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (_productId: string) => {
      await new Promise((r) => setTimeout(r, 200));
    },
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ["products"] });
      const prev = queryClient.getQueryData<Product[]>(["products"]);
      queryClient.setQueryData<Product[]>(["products"], (old) =>
        old?.map((p) =>
          p.id === productId
            ? {
                ...p,
                likes: p.isLiked ? p.likes - 1 : p.likes + 1,
                isLiked: !p.isLiked,
              }
            : p,
        ),
      );
      return { prev };
    },
    onError: (_err, _id, context) => {
      const ctx = context as { prev?: Product[] } | undefined;
      if (ctx?.prev) queryClient.setQueryData(["products"], ctx.prev);
    },
  });
}
