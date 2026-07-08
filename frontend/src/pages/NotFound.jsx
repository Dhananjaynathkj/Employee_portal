// src/pages/NotFound.jsx

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-blue-600">404</h1>

      <p className="text-gray-600 mt-4">
        Page Not Found
      </p>

      <Link
        to="/dashboard"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Go Back
      </Link>
    </div>
  );
}

export default NotFound;