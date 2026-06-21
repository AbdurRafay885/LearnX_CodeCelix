import { Link } from "react-router-dom";
import {
  HiOutlineCpuChip,
  HiOutlineCodeBracket,
  HiOutlinePaintBrush,
} from "react-icons/hi2";
import { HiArrowRight } from "react-icons/hi";
import Button from "../components/ui/Button";
import CategoryCard from "../components/ui/CategoryCard";
import CourseCard from "../components/ui/CourseCard";
import InstructorCard from "../components/ui/InstructorCard";
import TestimonialCard from "../components/ui/TestimonialCard";

const CATEGORIES = [
  { icon: HiOutlineCpuChip, name: "AI & Machine Learning", courseCount: 24 },
  { icon: HiOutlineCodeBracket, name: "Web Development", courseCount: 38 },
  { icon: HiOutlinePaintBrush, name: "UI/UX Design", courseCount: 19 },
];

const FEATURED_COURSES = [
  {
    id: "1",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
    title: "Machine Learning Foundations with Python",
    instructor: "Amara Chen",
    duration: "8h 30m",
    level: "Beginner",
    rating: 4.8,
    reviewCount: 1240,
  },
  {
    id: "2",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
    title: "Modern React: Build Production-Ready Apps",
    instructor: "Daniyal Sheikh",
    duration: "11h 15m",
    level: "Intermediate",
    rating: 4.9,
    reviewCount: 2310,
  },
  {
    id: "3",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
    title: "UI/UX Design Systems from Scratch",
    instructor: "Sara Malik",
    duration: "6h 45m",
    level: "Beginner",
    rating: 4.7,
    reviewCount: 860,
  },
];

const INSTRUCTORS = [
  {
    photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=300&q=80",
    name: "Amara Chen",
    title: "Senior ML Engineer",
    studentCount: 18400,
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    photo: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=300&q=80",
    name: "Daniyal Sheikh",
    title: "Frontend Architect",
    studentCount: 22100,
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&q=80",
    name: "Sara Malik",
    title: "Product Designer",
    studentCount: 9700,
    socials: { linkedin: "#", twitter: "#" },
  },
];

const TESTIMONIALS = [
  {
    photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80",
    name: "Hassan Raza",
    role: "Self-taught Developer",
    quote: "LearnX is the first platform where I actually finished a course. The progress tracking kept me honest.",
    rating: 5,
  },
  {
    photo: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=200&q=80",
    name: "Fatima Noor",
    role: "Computer Science Student",
    quote: "The instructors explain things clearly and the dashboard makes it easy to pick up where I left off.",
    rating: 5,
  },
  {
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    name: "Omar Farooq",
    role: "Product Designer",
    quote: "Clean UI, no clutter, and the courses are genuinely practical. Recommended it to my whole team.",
    rating: 4.5,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#dbeafe,transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content block */}
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold text-blue-600">
                New: AI Engineering track now live
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl font-poppins">
                Learn Skills That <span className="text-blue-600">Matter</span>
              </h1>
              <p className="mx-auto lg:mx-0 mt-5 max-w-xl text-base text-slate-700 sm:text-lg font-inter">
                Practical courses in AI, Web Development, and UI/UX — taught by
                people building real products today.
              </p>
              <div className="mt-8 flex flex-col items-center lg:items-start justify-center lg:justify-start gap-3 sm:flex-row">
                <Button as={Link} to="/courses" size="lg" icon={HiArrowRight}>
                  Start Learning
                </Button>
                <Button as={Link} to="/courses" size="lg" variant="outline">
                  Browse Courses
                </Button>
              </div>
            </div>

            {/* Right content block (Member 3 Terminal Animation Widget) */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="w-full max-w-md bg-[#0b1329] rounded-2xl p-6 shadow-2xl border border-slate-800/40 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center gap-1.5 pb-3 border-b border-slate-800/30 mb-4">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span className="text-xs text-slate-500 font-mono ml-2">learnx-terminal.sh</span>
                </div>
                <div className="font-mono text-sm leading-relaxed text-left text-white">
                  <p>
                    <span className="text-rose-500">const</span> student = <span className="text-emerald-400">"Ujala Habib"</span>;
                  </p>
                  <p>
                    <span className="text-rose-500">let</span> status = <span className="text-emerald-400">"Building Homepage"</span>;
                  </p>
                  <p className="text-slate-500 mt-3">// Terminal active and rendering successfully.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl font-poppins">
              Explore by category
            </h2>
            <p className="mt-2 text-sm text-slate-500 font-inter">
              Pick a path and start building real skills today.
            </p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.name} {...cat} />
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl font-poppins">
                Featured courses
              </h2>
              <p className="mt-2 text-sm text-slate-500 font-inter">
                Hand-picked by our team this month.
              </p>
            </div>
            <Link
              to="/courses"
              className="hidden items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex font-inter"
            >
              View all
              <HiArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_COURSES.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl font-poppins">
            Learn from the best
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 font-inter">
            Our instructors are practitioners, not just lecturers.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INSTRUCTORS.map((person) => (
            <InstructorCard key={person.name} {...person} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl font-poppins">
              What learners say
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl bg-[#0b1329] px-6 py-14 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl font-poppins">
            Ready to start learning?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-400 font-inter">
            Join thousands of learners building real skills on LearnX today.
          </p>
          <div className="mt-7 font-inter">
            <Button as={Link} to="/courses" size="lg" icon={HiArrowRight}>
              Start Learning Free
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
