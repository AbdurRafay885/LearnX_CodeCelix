import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-75px)] flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <h1 className="text-6xl font-extrabold text-blue-600 font-poppins">404</h1>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 font-poppins sm:text-4xl">
        Page Not Found
      </h2>
      <p className="mt-4 text-base text-slate-600 font-inter max-w-md">
        Sorry, we couldn't find the page you're looking for. Perhaps you've typed the wrong URL or the page has moved.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition duration-200"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
