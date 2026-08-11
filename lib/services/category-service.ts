import dbConnect from '@/lib/database/db';
import { Category } from '@/lib/models/category-model';

export async function getAllCategories(): Promise<string[]> {
  await dbConnect();

  const categories = await Category.find().sort({ name: 1 }).lean();

  return categories.map((category) => category.name);
}
export async function getCategories() {
  await dbConnect();

  const categories = await Category.find().sort({ name: 1 }).lean();

  return JSON.parse(JSON.stringify(categories));
}
export async function getCategoryBySlug(slug: string) {
  await dbConnect();

  const category = await Category.findOne({
    slug,
  }).lean();

  if (!category) {
    return null;
  }

  return JSON.parse(JSON.stringify(category));
}
// lib/services/category-service.ts

import { Product } from '@/lib/models/product-model';

export async function getAllTags(): Promise<string[]> {
  await dbConnect();

  const result = await Product.aggregate([
    {
      $unwind: '$tags',
    },
    {
      $group: {
        _id: null,
        tags: {
          $addToSet: '$tags',
        },
      },
    },
    {
      $project: {
        _id: 0,
        tags: 1,
      },
    },
  ]);

  return (result[0]?.tags || []).sort();
}
