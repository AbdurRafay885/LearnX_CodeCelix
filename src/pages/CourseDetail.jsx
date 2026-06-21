import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courses } from '../data/courses';

const CourseDetail = () => {
  const { id } = useParams();
  const [openSection, setOpenSection] = useState(null);

  const courseIdNum = parseInt(id, 10);
  const matchedCourse = courses.find((c) => c.id === courseIdNum);

  const fallbackCourseData = {
    title: "Mastering React & Tailwind CSS",
    description: "Learn to build modern, responsive, and highly interactive user interfaces from scratch using React (Vite) and Tailwind CSS. Master component architecture, hooks, and advanced layout techniques.",
    instructor: {
      name: "Dr. Adeel Ahmed",
      role: "Senior Software Engineer & Professor",
      bio: "Over 10 years of experience in full-stack web development and academic research in software engineering.",
    },
    curriculum: [
      {
        id: 1,
        title: "Introduction to React & Vite Setup",
        lessons: ["Understanding Virtual DOM", "Setting up Vite Project", "Folder Structure Overview"]
      },
      {
        id: 2,
        title: "Tailwind CSS Core Concepts",
        lessons: ["Utility-First Framework Philosophy", "Configuring Colors & Fonts", "Responsive Design Breakpoints"]
      },
      {
        id: 3,
        title: "State Management & React Hooks",
        lessons: ["useState Hook deeply explained", "useEffect for Data Fetching", "Handling Forms and Input Validation"]
      }
    ]
  };

  const courseData = matchedCourse ? {
    ...fallbackCourseData,
    title: matchedCourse.title,
    category: matchedCourse.category,
    instructor: {
      ...fallbackCourseData.instructor,
      name: matchedCourse.instructor,
    },
    thumbnail: matchedCourse.thumbnail,
  } : fallbackCourseData;

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 py-16 px-6 md:px-10 lg:px-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-6">
          <div>
            <span className="bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              {courseData.category || "Web Development"}
            </span>
            <h1 className="font-['Poppins'] text-3xl font-semibold mt-3 mb-4">
              {courseData.title}
            </h1>
            <p className="font-['Inter'] text-base text-gray-500 dark:text-gray-400 leading-relaxed">
              {courseData.description}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
            <h2 className="font-['Poppins'] text-xl font-semibold mb-4">Course Curriculum</h2>
            <div className="space-y-4">
              {courseData.curriculum.map((section) => (
                <div key={section.id} className="border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 text-left font-medium transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <span className="font-['Poppins'] text-base">{section.title}</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">
                      {openSection === section.id ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      openSection === section.id ? 'max-h-60 border-t border-gray-100 dark:border-gray-700' : 'max-h-0'
                    }`}
                  >
                    <ul className="p-4 space-y-2 bg-white dark:bg-gray-800 font-['Inter'] text-sm text-gray-500 dark:text-gray-400">
                      {section.lessons.map((lesson, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 font-['Inter']">
            <h2 className="font-['Poppins'] text-xl font-semibold mb-3">Instructor</h2>
            <h3 className="text-base font-semibold text-blue-600 dark:text-blue-400">{courseData.instructor.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-2">{courseData.instructor.role}</p>
            <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed">{courseData.instructor.bio}</p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 sticky top-6 hover:shadow-xl transition-shadow duration-300">
            <div className="aspect-video w-full bg-gray-900 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden border border-gray-200 dark:border-gray-700">
              {courseData.thumbnail && (
                <img
                  src={courseData.thumbnail}
                  alt={courseData.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
                <Link
                  to="/lesson"
                  className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition duration-300 shadow-lg transform hover:scale-105"
                >
                  <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </Link>
              </div>
              <span className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-md font-['Inter']">
                Preview Video
              </span>
            </div>

            <div className="space-y-4">
              <Link
                to="/lesson"
                className="w-full block bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-3 font-medium transition duration-300 text-center font-['Inter']"
              >
                Enroll Now
              </Link>
              <p className="text-xs text-center text-gray-500 dark:text-gray-400 font-['Inter']">
                Full lifetime access • Access on mobile and desktop
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CourseDetail;