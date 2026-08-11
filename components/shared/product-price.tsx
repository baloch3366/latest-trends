
interface ProductPriceProps {
  price: number;
  size?: "sm" | "md" | "lg";
  weight?: "normal" | "medium" | "semibold" | "bold";
  className?: string;
}

export function ProductPrice({
  price,
  size = "md",
  weight = "bold",
  className = "",
}: ProductPriceProps) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(price);

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const weightClasses = {
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
  };

  return (
    <span
      className={`${sizeClasses[size]} ${weightClasses[weight]} text-gray-900 ${className}`}
    >
      {formatted}
    </span>
  );
}