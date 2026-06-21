import React from 'react';

export function SearchBar({ value, onChange }) {
  return (
    <div className="relative flex items-center">
      <span className="absolute left-4 text-slate-400 pointer-events-none text-base">🔍</span>
      <input
        type="text"
        placeholder="Search courses or instructors..."
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search courses"
        className="
          w-full pl-11 pr-11 py-3.5
          text-base text-slate-800 placeholder-slate-400
          bg-white border-2 border-slate-200 rounded-xl
          outline-none transition-all duration-200
          focus:border-primary-600 focus:ring-4 focus:ring-primary-50
        "
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="
            absolute right-3 w-7 h-7 rounded-full
            bg-slate-100 hover:bg-slate-200
            text-slate-500 text-xs
            flex items-center justify-center
            transition-colors duration-150
          "
        >
          ✕
        </button>
      )}
    </div>
  );
}
