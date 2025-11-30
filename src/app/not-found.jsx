"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold font-mono text-blue-700 mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-gray-600 mb-6">
          The page you're looking for doesnt exist. 
        </p>
      </div>
      <Link
        href="/"
        className="px-6 py-3 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
