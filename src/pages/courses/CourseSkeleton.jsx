import React from 'react';

export function CourseSkeleton() {
  return (
    <div
      className="
        flex flex-col bg-white rounded-2xl border border-slate-200
        shadow-sm overflow-hidden h-full
      "
    >
      {/* Thumbnail Placeholder */}
      <div className="relative aspect-video overflow-hidden skeltoin" />

      {/* Body Placeholder */}
      <div className="flex flex-col flex-1 gap-2.5 p-4">
        {/* Meta row Placeholder */}
        <div className="flex items-center gap-2">
          <div className="w-16 h-5 rounded-full skeltoin" />
          <div className="w-12 h-3.5 rounded skeltoin" />
        </div>

        {/* Title Placeholder */}
        <div className="h-5 w-11/12 rounded skeltoin mt-1" />

        {/* Instructor Placeholder */}
        <div className="h-3.5 w-1/3 rounded skeltoin" />

        {/* Rating Placeholder */}
        <div className="flex items-center gap-2 mt-auto pt-1">
          <div className="w-24 h-4 rounded skeltoin" />
          <div className="w-8 h-3 rounded skeltoin" />
        </div>

        {/* Duration Placeholder */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100">
          <div className="w-4 h-4 rounded-full skeltoin" />
          <div className="w-16 h-3 rounded skeltoin" />
        </div>
      </div>
    </div>
  );
}
