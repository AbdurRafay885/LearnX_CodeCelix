import React, { useState } from "react";
import { X, Download, Eye } from "lucide-react";
import Sidebar from "../components/dashboard/Sidebar";
import EnrolledCourses from "../components/dashboard/EnrolledCourses";
import RecentlyViewed from "../components/dashboard/RecentlyViewed";

const dummyCourses = [
  { id: 1, title: "React Fundamentals", instructor: "John Doe", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", progress: 85 },
  { id: 2, title: "Tailwind CSS", instructor: "Jane Smith", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", progress: 100 },
  { id: 3, title: "Node.js Backend", instructor: "Ali Khan", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg", progress: 40 },
  { id: 4, title: "SQL & Databases", instructor: "Sara Lee", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", progress: 100 },
];

const dummyLessons = [
  { id: 1, title: "Introduction to Hooks", course: "React Fundamentals" },
  { id: 2, title: "Flexbox & Grid in Tailwind", course: "Tailwind CSS" },
  { id: 3, title: "REST API with Express", course: "Node.js Backend" },
];

const NativeSvgBadge = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const CertificateView = ({ course, user }) => {
  return (
    <div className="w-[800px] h-[600px] bg-white p-12 border-[16px] border-slate-800 relative select-none flex flex-col justify-between items-center text-center font-[Poppins]">
      <div className="absolute top-12 left-12 w-24 h-24 opacity-[0.03] text-slate-800 pointer-events-none">
        <NativeSvgBadge size="100%" />
      </div>
      <div className="absolute bottom-12 right-12 w-24 h-24 opacity-[0.03] text-slate-800 pointer-events-none">
        <NativeSvgBadge size="100%" />
      </div>
      
      <div className="w-full flex flex-col items-center">
        <div className="flex items-center justify-center gap-1.5 mb-6">
          <span className="text-3xl font-extrabold text-slate-900 tracking-tight">Learn</span>
          <span className="text-3xl font-extrabold text-blue-600 tracking-tight">X</span>
        </div>
        
        <h1 className="text-5xl font-bold text-slate-800 tracking-widest uppercase leading-none mb-2">
          Certificate
        </h1>
        <h2 className="text-lg text-slate-400 tracking-[0.3em] uppercase leading-none">
          Of Completion
        </h2>
      </div>
      
      <div className="w-full my-auto flex flex-col items-center justify-center">
        <p className="text-base text-slate-500 font-[Inter] mb-3">This is to proudly certify that</p>
        
        <h3 className="text-4xl font-semibold text-emerald-600 mb-4 border-b-2 border-emerald-100 pb-1 inline-block px-12">
          {user}
        </h3>
        
        <p className="text-base text-slate-500 font-[Inter] mb-3">has successfully completed the course</p>
        
        <h4 className="text-3xl font-medium text-slate-800 px-12 leading-tight">
          {course.title}
        </h4>
      </div>
      
      <div className="flex justify-between w-full px-8 items-end mt-auto h-24">
        <div className="flex flex-col items-center w-40">
          <span className="block border-b border-slate-300 w-full mb-1.5 pb-1 text-slate-700 text-sm font-medium">
            June 21, 2026
          </span>
          <span className="text-[10px] text-slate-400 font-[Inter] uppercase tracking-widest font-semibold">
            Date
          </span>
        </div>
        
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center border-[5px] border-emerald-500 shadow-sm transform translate-y-2">
          <NativeSvgBadge size={34} className="text-emerald-500" />
        </div>
        
        <div className="flex flex-col items-center w-40">
          <span className="block border-b border-slate-300 w-full mb-1.5 pb-0.5 text-slate-700 font-['Brush_Script_MT',_cursive] text-2xl leading-none">
            {course.instructor}
          </span>
          <span className="text-[10px] text-slate-400 font-[Inter] uppercase tracking-widest font-semibold">
            Instructor
          </span>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("My Courses");
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleViewCertificate = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 relative">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 py-8 md:py-16 px-4 sm:px-6 md:px-10 lg:px-20 space-y-8 overflow-x-hidden">

        {activeTab === "My Courses" && (
          <div className="space-y-8">
            <EnrolledCourses courses={dummyCourses} />
            <RecentlyViewed lessons={dummyLessons} />
          </div>
        )}

        {activeTab === "Progress" && (
          <div className="space-y-4">
            <h3 className="font-[Poppins] text-2xl md:text-3xl font-semibold text-slate-800">
              Progress Overview
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {dummyCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-md">
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <p className="font-[Poppins] font-semibold text-slate-800 text-sm md:text-base break-words max-w-[70%]">
                      {course.title}
                    </p>
                    {course.progress === 100 ? (
                      <span className="bg-emerald-500 text-white text-[10px] md:text-xs px-2.5 py-1 rounded-full whitespace-nowrap">Completed</span>
                    ) : (
                      <span className="bg-blue-600 text-white text-[10px] md:text-xs px-2.5 py-1 rounded-full whitespace-nowrap">In Progress</span>
                    )}
                  </div>
                  <div className="flex justify-between text-xs md:text-sm text-slate-500 font-[Inter] mb-1">
                    <span>{course.progress}% complete</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Certificates" && (
          <div className="space-y-4">
            <h3 className="font-[Poppins] text-2xl md:text-3xl font-semibold text-slate-800">
              My Certificates
            </h3>
            <div className="space-y-3 md:space-y-4">
              {dummyCourses
                .filter((c) => c.progress === 100)
                .map((course) => (
                  <div key={course.id} className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-md flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <NativeSvgBadge size={24} className="text-purple-600" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-[Poppins] font-semibold text-slate-800 text-sm md:text-base">{course.title}</p>
                      <p className="font-[Inter] text-xs md:text-sm text-slate-500">Issued: June 2026</p>
                    </div>
                    
                    <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-auto">
                      <button 
                        onClick={() => handleViewCertificate(course)}
                        className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 text-xs md:text-sm font-medium px-4 py-2.5 sm:py-2 rounded-xl font-[Inter] transition duration-300"
                      >
                        <Eye size={16} />
                        View
                      </button>
                      
                      <button 
                        className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-blue-600 text-white text-xs md:text-sm font-medium px-4 py-2.5 sm:py-2 rounded-xl font-[Inter] hover:bg-blue-700 transition duration-300"
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>

      {showModal && selectedCourse && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4 md:p-6">
          <div className="bg-slate-100 rounded-2xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden w-full max-w-[95vw] md:max-w-[54rem] max-h-[90vh]">
            
            <div className="flex justify-between items-center px-4 md:px-6 py-3 md:py-4 bg-white border-b border-slate-200 shrink-0">
              <h3 className="font-[Poppins] text-base md:text-lg font-semibold text-slate-800">
                Certificate Preview
              </h3>
              <div className="flex items-center gap-2 md:gap-3">
                <button 
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-xs md:text-sm font-medium transition duration-300 whitespace-nowrap"
                >
                  <Download size={14} />
                  <span>Download</span>
                </button>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-1.5 md:p-2 bg-slate-100 hover:bg-rose-100 hover:text-rose-600 rounded-full transition text-slate-500"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            
            <div className="p-4 md:p-8 bg-slate-200 flex-1 flex items-center justify-center overflow-auto">
              <div className="w-[800px] h-[600px] shrink-0 my-auto bg-white shadow-xl rounded-sm scale-[0.35] xs:scale-[0.45] sm:scale-[0.65] md:scale-[0.85] lg:scale-[1] transition-all duration-300 origin-center">
                <CertificateView course={selectedCourse} user="John Doe" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;