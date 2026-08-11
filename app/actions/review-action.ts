'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';

import { auth } from '@/auth';

import dbConnect from '@/lib/database/db';

import Review from '@/lib/models/review.model';
import { Product } from '@/lib/models/product-model';

async function updateProductRating(productId: string) {
  await dbConnect();
  const product = await Product.findById(productId);
  if (!product) throw new Error('Product not found');

  const result = await Review.aggregate([
    {
      $match: {
        product: new mongoose.Types.ObjectId(productId),
      },
    },
    {
      $group: {
        _id: '$rating',
        count: {
          $sum: 1,
        },
      },
    },
  ]);

  const totalReviews = result.reduce((sum, item) => sum + item.count, 0);

  const avgRating =
    totalReviews === 0 ? 0 : result.reduce((sum, item) => sum + item._id * item.count, 0) / totalReviews;

  const ratingMap = result.reduce<Record<number, number>>((map, item) => {
    map[item._id] = item.count;
    return map;
  }, {});

  const ratingDistribution = [];

  for (let i = 5; i >= 1; i--) {
    ratingDistribution.push({
      rating: i,
      count: ratingMap[i] || 0,
    });
  }

  await Product.findByIdAndUpdate(productId, {
    avgRating: Number(avgRating.toFixed(1)),
    numReviews: totalReviews,
    ratingDistribution,
  });
}

export async function createOrUpdateReview({
  productId,
  rating,
  title,
  comment,
  path,
}: {
  productId: string;
  rating: number;
  title: string;
  comment: string;
  path: string;
}) {
  try {
    await dbConnect();

    const session = await auth();

    if (!session?.user?.id) {
      throw new Error('Please sign in first.');
    }

    // Check whether this user already reviewed the product
    const existingReview = await Review.findOne({
      product: productId,
      user: session.user.id,
    });

    if (existingReview) {
      // Update review
      existingReview.rating = rating;
      existingReview.title = title;
      existingReview.comment = comment;

      await existingReview.save();
    } else {
      // Create review
      await Review.create({
        product: productId,
        user: session.user.id,
        rating,
        title,
        comment,

        // Later we'll calculate this automatically
        isVerifiedPurchase: false,
      });
    }

    // Update Product avgRating & numReviews
    await updateProductRating(productId);

    // Refresh page
    revalidatePath(path);

    return {
      success: true,
      message: existingReview ? 'Review updated successfully.' : 'Review added successfully.',
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Something went wrong.',
    };
  }
}

export async function getProductReviews({
  productId,
  page = 1,
  limit = 10,
}: {
  productId: string;
  page?: number;
  limit?: number;
}) {
  await dbConnect();

  const skip = (page - 1) * limit;

  const [reviews, totalReviews] = await Promise.all([
    Review.find({
      product: productId,
    })
      .populate('user', 'name')
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit)
      .lean(),

    Review.countDocuments({
      product: productId,
    }),
  ]);

  return {
    data: JSON.parse(JSON.stringify(reviews)),
    totalReviews,
    totalPages: Math.ceil(totalReviews / limit),
    currentPage: page,
  };
}
export async function getUserReview(productId: string) {
  await dbConnect();

  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const review = await Review.findOne({
    product: productId,
    user: session.user.id,
  }).lean();

  if (!review) {
    return null;
  }

  return JSON.parse(JSON.stringify(review));
}
