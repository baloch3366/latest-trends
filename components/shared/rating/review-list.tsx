"use client";

import { useState } from "react";
import { getProductReviews } from "@/app/actions/review-action";
import { PopulatedReview } from "@/types"; // ✅ import shared type
import { Star } from "lucide-react";
import { format } from "date-fns";

interface ReviewListProps {
  productId: string;
  initialReviews: PopulatedReview[];
  initialTotal: number;
  initialPage: number;
  totalPages: number;
}

export function ReviewList({
  productId,
  initialReviews,
  initialTotal,
  initialPage,
  totalPages,
}: ReviewListProps) {
  const [reviews, setReviews] = useState<PopulatedReview[]>(initialReviews);
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);

  const loadMore = async (newPage: number) => {
    if (newPage === page) return;
    setLoading(true);
    const result = await getProductReviews({ productId, page: newPage, limit: 10 });
    setReviews(result.data as PopulatedReview[]);
    setPage(newPage);
    setLoading(false);
  };

  if (!reviews.length) {
    return <p className="text-gray-500">No reviews yet. Be the first to review!</p>;
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review._id} className="border-b pb-4 last:border-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{review.user?.name || "Anonymous"}</span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i <= review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-sm text-gray-500">
              {format(new Date(review.createdAt), "MMM d, yyyy")}
            </span>
          </div>
          <h4 className="mt-1 font-medium">{review.title}</h4>
          <p className="mt-1 text-gray-600">{review.comment}</p>
          {review.isVerifiedPurchase && (
            <span className="mt-1 inline-block text-xs text-green-600">Verified Purchase</span>
          )}
        </div>
      ))}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 pt-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => loadMore(p)}
              disabled={loading}
              className={`rounded border px-4 py-2 text-sm ${
                p === page ? "border-indigo-600 bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}