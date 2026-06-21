import { HiOutlineChatBubbleBottomCenterText } from "react-icons/hi2";
import RatingStars from "./RatingStars";

export default function TestimonialCard({ photo, name, role, quote, rating = 5 }) {
  return (
    <figure className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <HiOutlineChatBubbleBottomCenterText className="h-7 w-7 text-blue-100" />

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
        "{quote}"
      </blockquote>

      <RatingStars rating={rating} showValue={false} size="text-xs" />

      <figcaption className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}
