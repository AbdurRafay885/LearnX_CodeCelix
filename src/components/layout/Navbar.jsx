import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Button from "../ui/Button";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_#e2e8f0,0_8px_24px_-12px_rgba(15,23,42,0.15)] py-2"
          : "bg-white/60 backdrop-blur-sm py-3",
      ].join(" ")}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-4 shrink-0"
          onClick={() => setOpen(false)}
        >
          <span className="font-bold tracking-tight text-slate-900 text-xl">
            Learn<span className="text-blue-600 mx-1">X</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  [
                    "relative px-3 py-2 rounded-full transition-colors duration-200",
                    "text-slate-700 hover:text-blue-600 hover:bg-blue-100/60",
                    isActive ? "text-blue-600" : "",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <span className="relative inline-block">
                    {link.label}
                    <span
                      className={[
                        "absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-blue-600 transition-transform duration-300 origin-left",
                        isActive ? "scale-x-100" : "scale-x-0",
                      ].join(" ")}
                    />
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            to="/login"
            className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            Log in
          </Link>
          <Button as={Link} to="/courses" size="sm">
            Start Learning
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full text-slate-900 hover:bg-blue-100/60 transition-colors"
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile nav dropdown */}
      <div
        id="mobile-nav"
        className={[
          "md:hidden grid transition-all duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-4 pb-4 pt-2 text-base font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    [
                      "block rounded-xl px-4 py-3 transition-colors",
                      isActive
                        ? "bg-blue-100 text-blue-600"
                        : "text-slate-700 hover:bg-slate-50",
                    ].join(" ")
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2 px-4">
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="w-full rounded-full border border-slate-200 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Log in
              </Link>
              <Button as={Link} to="/courses" onClick={() => setOpen(false)} className="w-full justify-center">
                Start Learning
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
