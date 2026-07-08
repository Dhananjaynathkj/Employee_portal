// src/pages/EditProfile.jsx

import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { updateEmployee } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function EditProfile() {
  const { user, setUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      full_name: user?.full_name,
      department: user?.department,
      phone_number: user?.phone_number,
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await updateEmployee(user.id, data);

      // Update user in Context API
      setUser(response.data.data);

      toast.success("Profile Updated Successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.detail || "Failed to update profile"
      );
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">
              Edit Profile
            </h2>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
            >
              {/* Full Name */}
              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-3"
                  {...register("full_name", {
                    required: "Full Name is required",
                  })}
                />
              </div>

              {/* Department */}
              <div>
                <label className="block mb-2 font-medium">
                  Department
                </label>

                <select
                  className="w-full border rounded-lg p-3"
                  {...register("department")}
                >
                  <option value="Sales">Sales</option>
                  <option value="Engineering">Engineering</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block mb-2 font-medium">
                  Phone Number
                </label>

                <input
                  type="text"
                  className="w-full border rounded-lg p-3"
                  {...register("phone_number")}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                {isSubmitting ? "Updating..." : "Update Profile"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProfile;