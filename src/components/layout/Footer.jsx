import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

const FOOTER_LINKS = [
  {
    heading: "Platform",
    links: [
      { label: "Courses", to: "/courses" },
      { label: "Dashboard", to: "/dashboard" },
      { label: "Certificates", to: "/dashboard" },
    ],
  },
  {
    heading: "Categories",
    links: [
      { label: "AI & Machine Learning", to: "/courses?category=ai" },
      { label: "Web Development", to: "/courses?category=web-dev" },
      { label: "UI/UX Design", to: "/courses?category=design" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "FAQs", to: "/contact#faqs" },
    ],
  },
];

const SOCIALS = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: FaTwitter, label: "Twitter", href: "https://twitter.com" },
  { icon: FaYoutube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2 w-fit">
              <span className="text-lg font-bold text-white">
                Learn<span className="text-blue-500 mx-2">X</span>
              </span>
            </Link>
            <p className="mt-4 text-md leading-relaxed text-slate-400 max-w-md">
              A modern platform for learning tech skills  AI, Web Development,
              and UI/UX  taught by working practitioners.
            </p>

            <div className="mt-5 flex items-center gap-4">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 hover:bg-blue-600 hover:text-white transition-colors duration-200"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-white">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-400 hover:text-blue-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 border-white/10 pt-6 text-md text-slate-500 sm:flex-row sm:justify-between">
          <p className="text-md">© {year} LearnX. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
