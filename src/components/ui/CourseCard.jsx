import { Link } from "react-router-dom";
import { HiOutlineClock } from "react-icons/hi2";
import RatingStars from "./RatingStars";
import ProgressBar from "./ProgressBar";

export default function CourseCard({
  id,
  thumbnail,
  title,
  instructor,
  duration,
  level,
  rating,
  reviewCount,
  progress,
}) {
  const isEnrolled = typeof progress === "number";

  return (
    <Link
      to={`/courses/${id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-50">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {level && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur-sm">
            {level}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-base font-semibold leading-snug text-slate-900 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-slate-500">By {instructor}</p>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <HiOutlineClock className="h-3.5 w-3.5" />
            {duration}
          </span>
          {!isEnrolled && (
            <RatingStars rating={rating} reviewCount={reviewCount} size="text-xs" />
          )}
        </div>

        {isEnrolled && (
          <div className="mt-auto pt-1">
            <ProgressBar value={progress} size="sm" />
          </div>
        )}
      </div>
    </Link>
  );
}
