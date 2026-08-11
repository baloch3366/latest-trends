import { Star } from "lucide-react";

type RatingProps = {
  rating: number;
  size?: "sm" | "md" | "lg";
};

export default function Rating({
  rating,
  size = "md",
}: RatingProps) {
  const safeRating =
    typeof rating === "number" &&
    isFinite(rating) &&
    rating >= 0
      ? Math.min(rating, 5)
      : 0;

  const fullStars = Math.floor(safeRating);
  const partialStar = safeRating % 1;
  const emptyStars = 5 - Math.ceil(safeRating);

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const starSize = sizeClasses[size];

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating: ${safeRating.toFixed(1)}`}
    >
      {/* Full Stars */}
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          className={`${starSize} fill-yellow-400 text-yellow-400`}
        />
      ))}

      {/* Half Star */}
      {partialStar > 0 && (
        <div className={`relative ${starSize}`}>
          <Star className={`${starSize} text-yellow-400`} />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${partialStar * 100}%` }}
          >
            <Star className={`${starSize} fill-yellow-400 text-yellow-400`} />
          </div>
        </div>
      )}

      {/* Empty Stars */}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className={`${starSize} text-yellow-400 opacity-30`}
        />
      ))}
    </div>
  );
}