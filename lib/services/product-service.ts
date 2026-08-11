import dbConnect from '@/lib/database/db';
import { Product, IProduct } from '@/lib/models/product-model';

// =========================================
// Get all active products
// =========================================
export async function getAllProducts(limit?: number): Promise<IProduct[]> {
  await dbConnect();

  let query = Product.find({
    status: 'ACTIVE',
  }).populate('category');

  if (limit) {
    query = query.limit(limit);
  }

  const products = await query.lean();

  return JSON.parse(JSON.stringify(products));
}

// =========================================
// Get product by slug
// =========================================
export async function getProductBySlug(slug: string): Promise<IProduct | null> {
  await dbConnect();

  const product = await Product.findOne({
    slug,
    status: 'ACTIVE',
  })
    .populate('category')
    .lean();

  if (!product) {
    return null;
  }

  return JSON.parse(JSON.stringify(product));
}

// import { Product } from '@/lib/models/product-model';
// import { Category } from '@/lib/models/category-model';
// import dbConnect from '@/lib/database/db';
// import '@/lib/models/category-model';

// type ProductOptions = {
//   featured?: boolean;
//   tag?: string;
//   sort?: "newest" | "best-selling";
//   limit?: number;
//   category?: string;
// };

// // ---------- Generic Product Query ----------
// export async function getProducts(options: ProductOptions = {}) {
//   await dbConnect();

//   const filter: Record<string, unknown> = {
//     status: "ACTIVE",
//   };

//   if (options.featured) {
//     filter.featured = true;
//   }

//   if (options.tag) {
//     filter.tags = options.tag;
//   }

//   if (options.category) {
//     filter.category = options.category;
//   }

//   let query = Product.find(filter).populate("category");

//   switch (options.sort) {
//     case "newest":
//       query = query.sort({ createdAt: -1 });
//       break;
//     case "best-selling":
//       query = query.sort({ totalSold: -1 });
//       break;
//     default:
//       query = query.sort({ createdAt: -1 });
//   }

//   if (options.limit) {
//     query = query.limit(options.limit);
//   }

//   const products = await query.lean();
//   return JSON.parse(JSON.stringify(products));
// }

// // ---------- Wrapper Functions ----------
// export const getFeaturedProducts = (limit?: number) =>
//   getProducts({ featured: true, limit });

// export const getNewArrivals = (limit?: number) =>
//   getProducts({ sort: "newest", limit });

// export const getBestSellers = (limit?: number) =>
//   getProducts({ sort: "best-selling", limit });

// export const getTodayDeals = (limit?: number) =>
//   getProducts({ tag: "todays-deal", limit });

// export const getAllProducts = (limit?: number) =>
//   getProducts({ limit });

// export const getProductBySlug = async (slug: string) => {
//   await dbConnect();
//   const product = await Product.findOne({
//     slug,
//     status: "ACTIVE",
//   })
//     .populate("category")
//     .lean();
//   return product ? JSON.parse(JSON.stringify(product)) : null;
// };

// // ---------- Search Products ----------
// export async function searchProducts(query: string, category?: string) {
//   await dbConnect();

//   const filter: Record<string, unknown> = {
//     status: "ACTIVE",
//   };

//   const search = query.trim();
//   if (search) {
//     filter.$or = [
//       { name: { $regex: search, $options: "i" } },
//       { description: { $regex: search, $options: "i" } },
//     ];
//   }

//   if (category && category !== "all") {
//     const categoryDoc = await Category.findOne({ name: category });
//     if (categoryDoc) {
//       filter.category = categoryDoc._id;
//     } else {
//       return [];
//     }
//   }

//   const products = await Product.find(filter)
//     .populate("category")
//     .lean();

//   return JSON.parse(JSON.stringify(products));
// }

// // ---------- Get All Categories ----------
// export async function getAllCategory() {
//   await dbConnect();
//   const categories = await Category.find({}).lean();
//   return categories.map(cat => cat.name);
// }
