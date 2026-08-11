"use client";

interface RatingDistribution {
  rating: number;
  count: number;
}

interface RatingSummaryProps {
  avgRating: number;
  numReviews: number;
  distribution: RatingDistribution[];
}

export function RatingSummary({ avgRating, numReviews, distribution }: RatingSummaryProps) {
  const total = distribution.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center">
          <span className="text-4xl font-bold text-gray-900">
            {avgRating.toFixed(1)}
          </span>
          <div className="flex text-yellow-400 text-lg">
            {"★".repeat(Math.round(avgRating))}
            {"☆".repeat(5 - Math.round(avgRating))}
          </div>
          <span className="text-sm text-gray-500">{numReviews} reviews</span>
        </div>

        <div className="flex-1 space-y-1">
          {distribution.map((item) => {
            const percentage = total === 0 ? 0 : (item.count / total) * 100;
            return (
              <div key={item.rating} className="flex items-center gap-2 text-sm">
                <span className="w-6 text-right text-gray-600">{item.rating}</span>
                <div className="h-2 flex-1 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-yellow-400 transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-10 text-gray-500">{item.count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}