import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProductId = bigint;
export interface Product {
    id: ProductId;
    likeCount: bigint;
    inStock: boolean;
    name: string;
    description: string;
    imageUrl: string;
    category: Category;
}
export enum Category {
    FitnessBand = "FitnessBand",
    Headphone = "Headphone",
    Smartwatch = "Smartwatch",
    Earbud = "Earbud"
}
export enum InteractionType {
    Like = "Like",
    View = "View",
    StoreClick = "StoreClick"
}
export enum Tab {
    Products3D = "Products3D",
    Pola = "Pola"
}
export interface backendInterface {
    addProduct(name: string, category: Category, description: string, imageUrl: string, inStock: boolean): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteProduct(id: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getProduct(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getProductsByTab(tab: Tab): Promise<Array<Product>>;
    getTopLikedProducts(limit: bigint): Promise<Array<Product>>;
    likeProduct(productId: bigint): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    recordInteraction(productId: bigint, interactionType: InteractionType): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    unlikeProduct(productId: bigint): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateProduct(id: bigint, name: string, category: Category, description: string, imageUrl: string, inStock: boolean): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
