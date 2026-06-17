import { useState } from "react";
import API from "../services/api";
import MunicipalSidebar from "./components/MunicipalSidebar";
import { Lock, ShieldCheck, KeyRound } from "lucide-react";
import Swal from "sweetalert2";

export default function Settings() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

 const handleChangePassword = async () => {
  if (!oldPassword || !newPassword) {
    Swal.fire({
      icon: "warning",
      title: "Missing Fields",
      text: "Please enter both current and new passwords.",
      confirmButtonColor: "#f59e0b",
    });
    return;
  }

  const result = await Swal.fire({
    title: "Change Password?",
    text: "Are you sure you want to update your password?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Update",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#2563eb",
  });

  if (!result.isConfirmed) return;

  try {
    await API.put("/auth/municipal/change-password", {
      email: localStorage.getItem("email"),
      oldPassword,
      newPassword,
    });

    await Swal.fire({
      icon: "success",
      title: "Password Updated",
      text: "Your password has been changed successfully.",
      timer: 1500,
      showConfirmButton: false,
    });

    setOldPassword("");
    setNewPassword("");

  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Update Failed",
      text:
        err.response?.data?.message ||
        "Unable to change password",
      confirmButtonColor: "#dc2626",
    });
  }
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-100">
      <MunicipalSidebar />

    <div className="flex-1 md:ml-72 p-4 sm:p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-cyan-600 to-sky-500 py-6 px-10 shadow-2xl">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-20 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>

          <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              Account Settings
            </h1>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-blue-100">
              Secure your municipal account by updating your password regularly.
            </p>
          </div>
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
          {/* Password Card */}
          <div className="xl:col-span-2">
            <div className="backdrop-blur-lg bg-white/80 border border-white/50 shadow-2xl rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <KeyRound className="text-blue-600" size={28} />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Change Password
                  </h2>
                  <p className="text-gray-500">
                    Update your password to keep your account secure.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">
                    Current Password
                  </label>

                  <input
                    type="password"
                    placeholder="Enter current password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-gray-700">
                    New Password
                  </label>

                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:ring-4 focus:ring-cyan-200 focus:border-cyan-500 outline-none transition"
                  />
                </div>

                <button
                  onClick={handleChangePassword}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-[1.02] transition duration-300"
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>

          {/* Security Panel */}
          <div>
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="text-green-600" size={32} />
                <h3 className="text-xl font-bold text-gray-800">
                  Security Tips
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <Lock className="text-blue-600 mt-1" size={18} />
                  <p className="text-gray-600 text-sm">
                    Use at least 8 characters.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Lock className="text-blue-600 mt-1" size={18} />
                  <p className="text-gray-600 text-sm">
                    Include uppercase and lowercase letters.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Lock className="text-blue-600 mt-1" size={18} />
                  <p className="text-gray-600 text-sm">
                    Add numbers and special characters.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Lock className="text-blue-600 mt-1" size={18} />
                  <p className="text-gray-600 text-sm">
                    Never share your password with others.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white shadow-xl">
              <h3 className="text-xl font-bold mb-2">
                Account Protection
              </h3>

              <p className="text-green-100 text-sm leading-6">
                Regular password updates help protect municipal data and
                prevent unauthorized access to citizen requests and services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}