// src/pages/Profile.jsx

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8">

            <h2 className="text-2xl font-bold text-blue-600 mb-6">
              Employee Profile
            </h2>

            <div className="space-y-4">

              <p>
                <strong>Employee ID:</strong> {user?.id}
              </p>

              <p>
                <strong>Full Name:</strong> {user?.full_name}
              </p>

              <p>
                <strong>Email:</strong> {user?.email}
              </p>

              <p>
                <strong>Department:</strong> {user?.department}
              </p>

              <p>
                <strong>Phone Number:</strong> {user?.phone_number}
              </p>

              <p>
                <strong>Joining Date:</strong>{" "}
                {user?.joining_date || "Not Available"}
              </p>

            </div>

            <div className="mt-8">
              <Link
                to="/edit-profile"
                className="bg-blue-600 text-white px-5 py-3 rounded-lg"
              >
                Edit Profile
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;