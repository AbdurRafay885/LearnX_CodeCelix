import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";

export default function CategoryCard({ icon: Icon, name, courseCount, to = "/courses" }) {
  return (
    <Link
      to={to}
      className="group relative flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
        {Icon && <Icon className="h-6 w-6" />}
      </div>

      <div>
        <h3 className="text-base font-semibold text-slate-900">{name}</h3>
        <p className="mt-1 text-sm text-slate-500">{courseCount} courses</p>
      </div>

      <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Explore
        <HiArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
