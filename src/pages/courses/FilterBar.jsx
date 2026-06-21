import React from 'react';
import { CATEGORIES, LEVELS } from '../../data/courses';

function FilterGroup({ label, options, selected, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest min-w-[64px]">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`
              px-3.5 py-1.5 rounded-full text-sm font-medium
              border-2 transition-all duration-150
              ${selected === opt
                ? 'bg-primary-600 border-primary-600 text-white shadow-sm shadow-primary-200'
                : 'bg-transparent border-slate-200 text-slate-600 hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50'
              }
            `}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FilterBar({ selectedCategory, onCategoryChange, selectedLevel, onLevelChange }) {
  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5 bg-white border border-slate-200 rounded-xl">
      <FilterGroup
        label="Category"
        options={CATEGORIES}
        selected={selectedCategory}
        onChange={onCategoryChange}
      />
      <div className="border-t border-slate-100" />
      <FilterGroup
        label="Level"
        options={LEVELS}
        selected={selectedLevel}
        onChange={onLevelChange}
      />
    </div>
  );
}
