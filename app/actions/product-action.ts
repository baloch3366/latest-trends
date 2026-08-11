
'use server';

import {
  getProductBySlug,
} from "@/lib/services/product-service";

import {
  getProducts,
  searchProducts,
  getFeaturedProducts,
  getNewArrivals,
  getBestSellers,
  getTodayDeals,
} from "@/lib/services/product-query";

import {
  getAllCategories,
} from "@/lib/services/category-service";
import { ProductQueryOptions } from "@/lib/services/product-query";

// All Products
export async function GetProductsAction(
  options?: ProductQueryOptions
) {
  return await getProducts(options);
}

// Featured
export async function GetFeaturedProductsAction(limit?: number) {
  return await getFeaturedProducts(limit);
}

// New Arrivals
export async function GetNewArrivalsAction(limit?: number) {
  return await getNewArrivals(limit);
}

// Best Sellers
export async function GetBestSellersAction(limit?: number) {
  return await getBestSellers(limit);
}

// Today's Deals
export async function GetTodayDealsAction(limit?: number) {
  return await getTodayDeals(limit);
}

// Product Details
export async function GetProductBySlugAction(slug: string) {
  return await getProductBySlug(slug);
}

// Search
export async function SearchProductsAction(
  query: string,
  category?: string
) {
  return await searchProducts(query, category);
}

// Categories
export async function GetAllCategoriesAction() {
  return await getAllCategories();
}

