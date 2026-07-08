// src/components/Sidebar.jsx

import { Link, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUser,
  FaEdit,
  FaKey,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8">HR Portal</h2>

      <nav className="flex flex-col gap-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-lg"
        >
          <FaTachometerAlt />
          Dashboard
        </Link>

        {/* ✅ NEW MENU ITEM */}
        <Link
          to="/employees"
          className="block py-3 px-4 rounded-lg hover:bg-blue-700"
        >
          Employees
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-lg"
        >
          <FaUser />
          Profile
        </Link>

        <Link
          to="/edit-profile"
          className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-lg"
        >
          <FaEdit />
          Edit Profile
        </Link>

        <Link
          to="/change-password"
          className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-lg"
        >
          <FaKey />
          Change Password
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 hover:bg-red-600 p-3 rounded-lg text-left"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;