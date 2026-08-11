import { IProduct } from "@/lib/models/product-model";
import { PopulatedReview } from "@/types";
import { ReviewList } from "./review-list";
import { ReviewForm } from "./review-form";
import { RatingSummary } from "./rating-summary";

interface Props {
  product: IProduct;
  reviews: {
    data: PopulatedReview[];
    totalReviews: number;
    currentPage: number;
    totalPages: number;
  };
  myReview: PopulatedReview | null;
}

export function ReviewSection({ product, reviews, myReview }: Props) {
  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-900">
          Customer Reviews
          <span className="ml-2 text-sm font-normal text-gray-500">
            ({reviews.totalReviews})
          </span>
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Rating Summary */}
        <div className="md:col-span-1">
          <RatingSummary
            avgRating={product.avgRating}
            numReviews={product.numReviews}
            distribution={product.ratingDistribution || []}
          />
        </div>

        {/* Review Form */}
        <div className="md:col-span-2">
          <div className="rounded-lg border border-gray-200 p-4 bg-gray-50">
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              {myReview ? "✏️ Edit Your Review" : "📝 Write a Review"}
            </h3>
            <ReviewForm
              productId={product._id.toString()}
              existingReview={myReview}
            />
          </div>
        </div>
      </div>

      {/* Review List */}
      <div className="mt-6">
        <ReviewList
          productId={product._id.toString()}
          initialReviews={reviews.data}
          initialTotal={reviews.totalReviews}
          initialPage={reviews.currentPage}
          totalPages={reviews.totalPages}
        />
      </div>
    </section>
  );
}