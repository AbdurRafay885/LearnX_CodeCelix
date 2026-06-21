import React from 'react';
import { SearchBar }  from './SearchBar';
import { FilterBar }  from './FilterBar';
import { CourseCard } from './CourseCard';
import { CourseSkeleton } from './CourseSkeleton';
import { EmptyState } from './EmptyState';
import { useBookmarks }      from '../../hooks/useBookmarks';
import { useCourseFilters }  from '../../hooks/useCourseFilters';

const DELAYS = ['0ms','50ms','100ms','150ms','200ms','250ms','300ms','350ms','400ms'];

export function CoursesPage() {
  const {
    searchTerm, setSearchTerm,
    selectedCategory, setSelectedCategory,
    selectedLevel, setSelectedLevel,
    filteredCourses, resetFilters, hasActiveFilters,
    isLoading,
  } = useCourseFilters();

  const { isBookmarked, toggleBookmark } = useBookmarks();

  const bookmarked = filteredCourses.filter(c => isBookmarked(c.id));
  const rest = filteredCourses.filter(c => !isBookmarked(c.id));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-20">

      {/* Page Header */}
      <div className="py-10 sm:py-14 border-b border-slate-200 mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-2">
          Explore{' '}
          <span className="relative text-primary-600">
            Courses
            <span className="absolute -bottom-0.5 left-0 w-full h-[3px] rounded-full bg-gradient-to-r from-primary-600 to-teal-500" />
          </span>
        </h1>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 mb-5">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FilterBar
          selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory}
          selectedLevel={selectedLevel} onLevelChange={setSelectedLevel}
        />
      </div>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {searchTerm && (
            <Chip label={`"${searchTerm}"`} onRemove={() => setSearchTerm('')} />
          )}
          {selectedCategory !== 'All' && (
            <Chip label={selectedCategory} onRemove={() => setSelectedCategory('All')} />
          )}
          {selectedLevel !== 'All' && (
            <Chip label={selectedLevel} onRemove={() => setSelectedLevel('All')} />
          )}
          <button
            onClick={resetFilters}
            className="text-xs text-slate-400 hover:text-slate-700 underline transition-colors ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {[...Array(6)].map((_, i) => (
            <CourseSkeleton key={i} />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <EmptyState onReset={resetFilters} />
      ) : (
        <div className="flex flex-col gap-12">

          {/* Bookmarked */}
          {bookmarked.length > 0 && (
            <section>
              <SectionTitle emoji="🔖" title="Saved Courses" count={bookmarked.length} />
              <CoursesGrid courses={bookmarked} isBookmarked={() => true} onToggleBookmark={toggleBookmark} offset={0} />
            </section>
          )}

          {/* All / rest */}
          {rest.length > 0 && (
            <section>
              {bookmarked.length > 0 && (
                <SectionTitle emoji="" title="All Courses" count={rest.length} />
              )}
              <CoursesGrid courses={rest} isBookmarked={() => false} onToggleBookmark={toggleBookmark} offset={bookmarked.length} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}

/* Sub-components */

function Chip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-xs font-medium">
      {label}
      <button
        onClick={onRemove}
        className="w-4 h-4 rounded-full bg-primary-200/60 hover:bg-primary-300 flex items-center justify-center text-[10px] transition-colors"
        aria-label="Remove filter"
      >
        ✕
      </button>
    </span>
  );
}

function SectionTitle({ emoji, title, count }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      {emoji && <span>{emoji}</span>}
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
      <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold">
        {count}
      </span>
    </div>
  );
}

function CoursesGrid({ courses, isBookmarked, onToggleBookmark, offset }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {courses.map((course, i) => (
        <CourseCard
          key={course.id}
          course={course}
          isBookmarked={isBookmarked(course.id)}
          onToggleBookmark={onToggleBookmark}
          animationDelay={DELAYS[(offset + i) % DELAYS.length]}
        />
      ))}
    </div>
  );
}
