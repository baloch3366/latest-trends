import dbConnect from '@/lib/database/db';
import { Product, IProduct } from '@/lib/models/product-model';
import { Category } from '@/lib/models/category-model';
import { SortOrder } from 'mongoose';

// =======================================================
// Types
// =======================================================

export type ProductQueryOptions = {
  query?: string;
  category?: string;
  tag?: string;
  featured?: boolean;

  sort?: 'newest' | 'best-selling' | 'price-low' | 'price-high' | 'rating';

  page?: number;
  limit?: number;

  minPrice?: number;
  maxPrice?: number;

  minRating?: number;
};

export type ProductQueryResult = {
  data: IProduct[];
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  from: number; // ✅ add
  to: number;
};

// =======================================================
// Build Mongo Filter
// =======================================================

async function buildFilter(options: ProductQueryOptions): Promise<Record<string, unknown>> {
  const filter: Record<string, unknown> = {
    status: 'ACTIVE',
  };

  // -----------------------------
  // Search
  // -----------------------------
  if (options.query) {
    filter.$or = [
      {
        name: {
          $regex: options.query,
          $options: 'i',
        },
      },
      {
        description: {
          $regex: options.query,
          $options: 'i',
        },
      },
    ];
  }

  // -----------------------------
  // Category (name -> ObjectId)
  // -----------------------------
  if (options.category && options.category !== 'all') {
    const categoryDoc = await Category.findOne({
      name: options.category,
    });

    if (categoryDoc) {
      filter.category = categoryDoc._id;
    }
  }

  // -----------------------------
  // Tag
  // -----------------------------
  if (options.tag) {
    filter.tags = options.tag;
  }

  // -----------------------------
  // Featured
  // -----------------------------
  if (options.featured) {
    filter.featured = true;
  }

  // -----------------------------
  // Price
  // -----------------------------
  if (options.minPrice !== undefined || options.maxPrice !== undefined) {
    filter.basePrice = {};

    if (options.minPrice !== undefined) {
      (filter.basePrice as Record<string, number>).$gte = options.minPrice;
    }

    if (options.maxPrice !== undefined) {
      (filter.basePrice as Record<string, number>).$lte = options.maxPrice;
    }
  }

  // -----------------------------
  // Rating
  // -----------------------------
  if (options.minRating !== undefined) {
    filter.avgRating = {
      $gte: options.minRating,
    };
  }

  return filter;
}

// =======================================================
// Build Sort Order
// =======================================================

function buildSortOrder(sort?: ProductQueryOptions['sort']): Record<string, SortOrder> {
  switch (sort) {
    case 'best-selling':
      return { totalSold: -1 };

    case 'price-low':
      return { basePrice: 1 };

    case 'price-high':
      return { basePrice: -1 };

    case 'rating':
      return { avgRating: -1 };

    case 'newest':
    default:
      return { createdAt: -1 };
  }
}

// =======================================================
// Get Products
// =======================================================

export async function getProducts(options: ProductQueryOptions = {}): Promise<ProductQueryResult> {
  await dbConnect();

  const page = options.page || 1;
  const limit = options.limit || 12;
  const skip = (page - 1) * limit;

  const filter = await buildFilter(options);
  const sort = buildSortOrder(options.sort);

  const [products, totalProducts] = await Promise.all([
    Product.find(filter).populate('category').sort(sort).skip(skip).limit(limit).lean<IProduct[]>(),

    Product.countDocuments(filter),
  ]);

  return {
    data: JSON.parse(JSON.stringify(products)),
    totalProducts,
    totalPages: Math.ceil(totalProducts / limit),
    currentPage: page,
    from: totalProducts === 0 ? 0 : skip + 1,
    to: skip + products.length,
  };
}

// =======================================================
// Featured Products
// =======================================================

export async function getFeaturedProducts(limit = 4) {
  const result = await getProducts({
    featured: true,
    limit,
  });

  return result.data;
}

// =======================================================
// New Arrivals
// =======================================================

export async function getNewArrivals(limit = 4) {
  const result = await getProducts({
    sort: 'newest',
    limit,
  });

  return result.data;
}

// =======================================================
// Best Sellers
// =======================================================

export async function getBestSellers(limit = 4) {
  const result = await getProducts({
    sort: 'best-selling',
    limit,
  });

  return result.data;
}

// =======================================================
// Today's Deals
// =======================================================

export async function getTodayDeals(limit = 4) {
  const result = await getProducts({
    tag: 'todays-deal',
    limit,
  });

  return result.data;
}

// =======================================================
// Search Products
// =======================================================

export async function searchProducts(query: string, category?: string, limit = 20) {
  const result = await getProducts({
    query,
    category,
    limit,
  });

  return result.data;
}
