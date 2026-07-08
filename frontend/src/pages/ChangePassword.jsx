// src/pages/ChangePassword.jsx

import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ChangePassword() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const newPassword = watch("new_password");

  const onSubmit = async (data) => {
    try {
      await api.post("/change-password", {
        current_password: data.current_password,
        new_password: data.new_password,
      });

      toast.success("Password Changed Successfully");

      reset();
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
          "Failed to change password"
      );
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">
              Change Password
            </h2>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <input
                type="password"
                placeholder="Current Password"
                className="w-full border rounded-lg p-3"
                {...register("current_password", {
                  required: "Current password is required",
                })}
              />

              {errors.current_password && (
                <p className="text-red-500 text-sm">
                  {errors.current_password.message}
                </p>
              )}

              <input
                type="password"
                placeholder="New Password"
                className="w-full border rounded-lg p-3"
                {...register("new_password", {
                  required: "New password is required",
                })}
              />

              {errors.new_password && (
                <p className="text-red-500 text-sm">
                  {errors.new_password.message}
                </p>
              )}

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border rounded-lg p-3"
                {...register("confirm_password", {
                  validate: (value) =>
                    value === newPassword ||
                    "Passwords do not match",
                })}
              />

              {errors.confirm_password && (
                <p className="text-red-500 text-sm">
                  {errors.confirm_password.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg"
              >
                {isSubmitting
                  ? "Updating..."
                  : "Change Password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;