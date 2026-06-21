import React from 'react';

export function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      <div className="text-6xl mb-4 opacity-30">🔍</div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">No courses found</h3>
      <p className="text-slate-500 mb-8 max-w-xs">
        Try different keywords or adjust your filters.
      </p>
      <button
        onClick={onReset}
        className="
          px-7 py-3 rounded-full
          bg-primary-600 hover:bg-primary-700
          text-white text-sm font-semibold
          transition-all duration-150
          hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary-200
          active:translate-y-0
        "
      >
        Clear all filters
      </button>
    </div>
  );
}
