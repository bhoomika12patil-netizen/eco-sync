export type Category =
  | "Smartwatch"
  | "Headphones"
  | "Earbuds"
  | "Fitness Band"
  | "All";

export type Tab = "3D Products" | "Pola";

export type InteractionType = "like" | "view" | "share";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  imageUrl: string;
  likes: number;
  views: number;
  isLiked?: boolean;
}

export interface LiveMetrics {
  battery: number;
  wifiConnected: boolean;
  carbonLevel: "LOW" | "MEDIUM" | "HIGH";
}
