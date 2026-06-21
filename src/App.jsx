import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import DashboardLayout from "./components/layout/DashboardLayout";
import Home from "./pages/Home";
import { CoursesPage } from "./pages/courses/CoursesPage";
import CourseDetail from "./pages/CourseDetail";
import LessonPage from "./pages/LessonPage";
import Dashboard from "./pages/Dashboard";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      {/* Pages with standard navbar + footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/lesson" element={<LessonPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Dashboard with sidebar and sub-panels, needs navbar but no footer */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
