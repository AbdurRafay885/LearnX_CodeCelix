import React from 'react';
import { Link } from 'react-router-dom';
import { StarRating } from './StarRating';

const LEVEL_STYLES = {
  Beginner:     'bg-emerald-50 text-emerald-700',
  Intermediate: 'bg-amber-50 text-amber-700',
  Advanced:     'bg-rose-50 text-rose-700',
};

export function CourseCard({ course, isBookmarked, onToggleBookmark, animationDelay }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="
        group flex flex-col bg-white rounded-2xl border border-slate-200
        shadow-sm overflow-hidden
        transition-all duration-200
        hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 hover:border-slate-300
        animate-fade-up block
      "
      style={{ animationDelay }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Bookmark button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleBookmark(course.id);
          }}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark course'}
          className={`
            absolute top-2.5 right-2.5
            w-9 h-9 rounded-full flex items-center justify-center
            bg-white/90 backdrop-blur-sm
            shadow-sm text-base
            transition-all duration-150
            hover:scale-110 hover:shadow-md
            ${isBookmarked
              ? 'opacity-100 drop-shadow-[0_0_6px_rgba(249,115,22,0.5)]'
              : 'opacity-0 group-hover:opacity-100'
            }
          `}
        >
          {isBookmarked ? '🔖' : '🏷️'}
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 gap-2 p-4">
        {/* Meta row */}
        <div className="flex items-center gap-2">
          <span className={`
            px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide
            ${LEVEL_STYLES[course.level] || 'bg-slate-100 text-slate-600'}
          `}>
            {course.level}
          </span>
          <span className="text-xs text-slate-400 font-medium">{course.category}</span>
        </div>

        {/* Title */}
        <h3 className="text-[15px] font-semibold text-slate-800 leading-snug line-clamp-1">
          {course.title}
        </h3>

        {/* Instructor */}
        <p className="text-xs text-slate-500">by {course.instructor}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-auto pt-1">
          <StarRating rating={course.rating} />
          <span className="text-xs text-slate-400">({course.reviews.toLocaleString()})</span>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500">
          <span>⏱</span>
          <span>{course.duration}</span>
        </div>
      </div>
    </Link>
  );
}
