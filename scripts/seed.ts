// scripts/seed.ts
import 'dotenv/config';
import mongoose from 'mongoose';
import dbConnect from '../lib/database/db';
import { Product } from '../lib/models/product-model';
import { Category } from '../lib/models/category-model';
import seedProducts from '@/lib/data/seed-Data';
import { toSlug } from '@/types/schema/common';

async function seed() {
  try {
    await dbConnect();
    console.log('🌱 Seeding started...');

    // Clear old data
    await Promise.all([Product.deleteMany({}), Category.deleteMany({})]);

    // Extract unique categories
    const categoryNames = [...new Set(seedProducts.map((p) => p.category))];

    // Bulk create categories
    const createdCategories = await Category.insertMany(
      categoryNames.map((name) => ({
        name,
        slug: toSlug(name),
        description: `Category for ${name}`,
      }))
    );

    // Create map: category name → ObjectId
    const categoryMap = new Map<string, mongoose.Types.ObjectId>();
    createdCategories.forEach((cat) => {
      categoryMap.set(cat.name, cat._id);
    });

    // Convert products – no top‑level sku or price/inventory
    const productsToInsert = seedProducts.map((product) => {
      const categoryId = categoryMap.get(product.category);

      if (!categoryId) {
        throw new Error(`Category not found: ${product.category}`);
      }

      const variants = product.variants ?? [];

      return {
        ...product,
        category: categoryId,

        avgRating: product.avgRating ?? Number((Math.random() * 2 + 3).toFixed(1)), // 3.0 - 5.0

        numReviews: product.numReviews ?? Math.floor(Math.random() * 500) + 10, // 10 - 509

        // Lowest variant price
        basePrice: variants.length > 0 ? Math.min(...variants.map((v) => v.price)) : (product.basePrice ?? 0),

        // Total stock of all variants
        baseInventory:
          variants.length > 0 ? variants.reduce((total, v) => total + v.stock, 0) : (product.baseInventory ?? 0),
      };
    });

    // Insert products
    await Product.insertMany(productsToInsert);

    console.log(`✅ Seeded ${productsToInsert.length} products`);
    console.log('🎉 Done');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.connection.close();
  }
}

seed();
