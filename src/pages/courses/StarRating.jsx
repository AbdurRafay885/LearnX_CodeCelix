import React from 'react';

export function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-sm font-bold text-orange-500">{rating.toFixed(1)}</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(star => {
          const filled  = star <= Math.floor(rating);
          const partial = !filled && star === Math.ceil(rating) && rating % 1 !== 0;
          return (
            <span
              key={star}
              className={`text-sm leading-none ${
                filled ? 'text-orange-400' : partial ? 'text-orange-300' : 'text-slate-200'
              }`}
            >
              ★
            </span>
          );
        })}
      </div>
    </div>
  );
}
