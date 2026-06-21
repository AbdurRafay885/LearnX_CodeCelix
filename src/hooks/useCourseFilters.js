import { useState, useEffect } from 'react';
import { courses } from '../data/courses';

export function useCourseFilters() {
  const [searchTerm, setSearchTerm] = useState(() => {
    try { return localStorage.getItem('learnx_search') || ''; } catch { return ''; }
  });

  const [selectedCategory, setSelectedCategory] = useState(() => {
    try { return localStorage.getItem('learnx_category') || 'All'; } catch { return 'All'; }
  });

  const [selectedLevel, setSelectedLevel] = useState(() => {
    try { return localStorage.getItem('learnx_level') || 'All'; } catch { return 'All'; }
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem('learnx_search', searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    localStorage.setItem('learnx_category', selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    localStorage.setItem('learnx_level', selectedLevel);
  }, [selectedLevel]);

  // Simulate API loading on filter changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedLevel]);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedLevel('All');
  };

  const hasActiveFilters = searchTerm !== '' || selectedCategory !== 'All' || selectedLevel !== 'All';

  return {
    searchTerm, setSearchTerm,
    selectedCategory, setSelectedCategory,
    selectedLevel, setSelectedLevel,
    filteredCourses,
    resetFilters,
    hasActiveFilters,
    isLoading,
  };
}

