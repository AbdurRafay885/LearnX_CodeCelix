import React from 'react';

const LessonPage = () => {
  const lessonData = {
    title: "Deep Dive into React State and Hooks",
    courseTitle: "Mastering React & Tailwind CSS",
    notes: "In this lesson, we explored how the useState hook triggers re-renders in React components. Remember that state updates are asynchronous. Always use the functional update form if your new state depends on the previous state (e.g., setCounter(prev => prev + 1)). We also covered Tailwind utility classes for handling state visuals dynamically."
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 py-16 px-6 md:px-10 lg:px-20 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-6">
        
        <div className="mb-4">
          <p className="font-['Inter'] text-sm text-blue-600 dark:text-blue-400 font-medium uppercase tracking-wider mb-1">
            {lessonData.courseTitle}
          </p>
          <h1 className="font-['Poppins'] text-3xl font-semibold">
            {lessonData.title}
          </h1>
        </div>

        <div className="w-full bg-gray-900 aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 relative flex items-center justify-center group">
          <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
            <button className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition duration-300 shadow-xl transform hover:scale-105">
              <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-center justify-between font-['Inter'] text-xs text-white opacity-90">
            <div className="flex items-center gap-4">
              <span>00:00 / 14:25</span>
            </div>
            <div className="w-1/3 bg-gray-600 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-1/4"></div>
            </div>
            <span>1080p HD</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 font-['Inter']">
          <h2 className="font-['Poppins'] text-xl font-semibold mb-3">Lesson Notes</h2>
          <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
            {lessonData.notes}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 font-['Inter']">
          <button className="w-full sm:w-auto border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-xl px-6 py-3 transition duration-300 font-medium">
            ← Previous Lesson
          </button>
          <button className="w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700 rounded-xl px-6 py-3 transition duration-300 font-medium shadow-md">
            Next Lesson →
          </button>
        </div>

      </div>
    </div>
  );
};

export default LessonPage;