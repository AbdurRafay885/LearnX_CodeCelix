import { FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi2";

export default function InstructorCard({
  photo,
  name,
  title,
  studentCount,
  socials = {},
}) {
  return (
    <div className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-24 w-24 rounded-full object-cover ring-4 ring-blue-100"
        />
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-900">{name}</h3>
      <p className="text-sm text-slate-500">{title}</p>

      {typeof studentCount === "number" && (
        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-700">
          <HiOutlineUsers className="h-4 w-4 text-blue-600" />
          {studentCount.toLocaleString()} students
        </div>
      )}

      {(socials.linkedin || socials.twitter) && (
        <div className="mt-4 flex items-center gap-2">
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} on LinkedIn`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-700 hover:bg-blue-600 hover:text-white transition-colors"
            >
              <FaLinkedin className="h-3.5 w-3.5" />
            </a>
          )}
          {socials.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} on Twitter`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-700 hover:bg-blue-600 hover:text-white transition-colors"
            >
              <FaTwitter className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
