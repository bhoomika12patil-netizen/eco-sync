import type { backendInterface } from "../backend";
import { Category, Tab } from "../backend";

const sampleProducts = [
  {
    id: BigInt(0),
    name: "Eco-Sync Alpha Smartwatch",
    description: "Advanced smartwatch with eco-tracking features",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: Category.Smartwatch,
    likeCount: BigInt(42),
    inStock: true,
  },
  {
    id: BigInt(1),
    name: "Eco-Sync Aria Wireless Headphones",
    description: "Premium wireless headphones with noise cancellation",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: Category.Headphone,
    likeCount: BigInt(38),
    inStock: true,
  },
  {
    id: BigInt(2),
    name: "Eco-Sync Buds Pro",
    description: "True wireless earbuds with spatial audio",
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
    category: Category.Earbud,
    likeCount: BigInt(55),
    inStock: true,
  },
  {
    id: BigInt(3),
    name: "Eco-Sync Terra Fitness Band",
    description: "Lightweight fitness band for all-day tracking",
    imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400",
    category: Category.FitnessBand,
    likeCount: BigInt(29),
    inStock: true,
  },
  {
    id: BigInt(4),
    name: "Eco-Sync Pulse Smartwatch",
    description: "Heart rate optimized smartwatch",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: Category.Smartwatch,
    likeCount: BigInt(17),
    inStock: false,
  },
  {
    id: BigInt(5),
    name: "Eco-Sync Wave Headphones",
    description: "Studio-quality over-ear headphones",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: Category.Headphone,
    likeCount: BigInt(22),
    inStock: true,
  },
];

export const mockBackend: backendInterface = {
  addProduct: async (_name, _category, _description, _imageUrl, _inStock) => ({
    __kind__: "ok",
    ok: BigInt(sampleProducts.length),
  }),

  deleteProduct: async (_id) => ({ __kind__: "ok", ok: null }),

  getProduct: async (id) =>
    sampleProducts.find((p) => p.id === id) ?? null,

  getProducts: async () => sampleProducts,

  getProductsByCategory: async (category) =>
    sampleProducts.filter((p) => p.category === category),

  getProductsByTab: async (tab) => {
    if (tab === Tab.Products3D) return sampleProducts.slice(0, 4);
    return sampleProducts.slice(4);
  },

  getTopLikedProducts: async (limit) =>
    [...sampleProducts]
      .sort((a, b) => Number(b.likeCount - a.likeCount))
      .slice(0, Number(limit)),

  likeProduct: async (_productId) => ({ __kind__: "ok", ok: BigInt(1) }),

  recordInteraction: async (_productId, _interactionType) => ({
    __kind__: "ok",
    ok: null,
  }),

  unlikeProduct: async (_productId) => ({ __kind__: "ok", ok: BigInt(0) }),

  updateProduct: async (_id, _name, _category, _description, _imageUrl, _inStock) => ({
    __kind__: "ok",
    ok: null,
  }),
};
