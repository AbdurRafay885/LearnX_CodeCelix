import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function RatingStars({
  rating = 0,
  reviewCount,
  showValue = true,
  size = "text-sm",
}) {
  const clamped = Math.max(0, Math.min(5, rating));
  const full = Math.floor(clamped);
  const hasHalf = clamped - full >= 0.25 && clamped - full < 0.75;
  const roundedUp = clamped - full >= 0.75;
  const fullStars = roundedUp ? full + 1 : full;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className={`flex items-center gap-1 ${size}`} aria-label={`Rated ${clamped} out of 5`}>
      <div className="flex items-center gap-0.5 text-orange-500">
        {Array.from({ length: fullStars }).map((_, i) => (
          <FaStar key={`f-${i}`} />
        ))}
        {hasHalf && <FaStarHalfAlt />}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <FaRegStar key={`e-${i}`} className="text-slate-300" />
        ))}
      </div>
      {showValue && (
        <span className="font-semibold text-slate-900">{clamped.toFixed(1)}</span>
      )}
      {typeof reviewCount === "number" && (
        <span className="text-slate-500">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}
