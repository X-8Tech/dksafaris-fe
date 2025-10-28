import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { logout } from "../utils/auth"; // same helper used in DriverDashboard
import { Package, ClipboardList, LogOut, Settings, Loader2 } from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
    } else {
      fetchAdminData();
    }
  }, []);

  const fetchAdminData = async () => {
    try {
      const response = await axios.get("https://imarika.pythonanywhere.com/api/admin/profile/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAdmin(response.data);
    } catch (error) {
      console.error("Error fetching admin profile:", error);
      if (error.response && error.response.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-orange-50 to-blue-100">
        <div className="flex flex-col items-center">
          <Loader2 className="animate-spin text-orange-600 w-10 h-10 mb-3" />
          <p className="text-gray-700 font-medium">Loading Admin Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 pt-16 px-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 bg-white/80 backdrop-blur-sm shadow-md rounded-2xl p-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h2>
          {admin && (
            <p className="text-sm text-gray-600 mt-1">Welcome, {admin.name || "Admin"} 👋</p>
          )}
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl font-semibold hover:bg-red-600 hover:scale-[1.03] transition"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* Main Options */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Manage Safari Packages */}
        <div
          onClick={() => navigate("/admin/packages")}
          className="bg-white/90 backdrop-blur-md rounded-3xl shadow-lg p-8 text-center hover:shadow-orange-200 hover:scale-[1.02] cursor-pointer transition"
        >
          <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package className="text-orange-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Manage Safari Packages
          </h3>
          <p className="text-gray-500 text-sm">
            Add, edit, or delete safari packages easily.
          </p>
        </div>

        {/* View Bookings */}
        <div
          onClick={() => navigate("/driver")}
          className="bg-white/90 backdrop-blur-md rounded-3xl shadow-lg p-8 text-center hover:shadow-blue-200 hover:scale-[1.02] cursor-pointer transition"
        >
          <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="text-blue-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            View Ride-Bookings
          </h3>
          <p className="text-gray-500 text-sm">
            View all customer rides bookings.
          </p>
        </div>

        {/* View Bookings */}
        <div
          onClick={() => navigate("/admin/bookings")}
          className="bg-white/90 backdrop-blur-md rounded-3xl shadow-lg p-8 text-center hover:shadow-blue-200 hover:scale-[1.02] cursor-pointer transition"
        >
          <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="text-blue-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            View Safari-Bookings
          </h3>
          <p className="text-gray-500 text-sm">
            View all customer safari bookings.
          </p>
        </div>

        {/* Settings */}
        <div
          onClick={() => alert("Feature coming soon!")}
          className="bg-white/90 backdrop-blur-md rounded-3xl shadow-lg p-8 text-center hover:shadow-green-200 hover:scale-[1.02] cursor-pointer transition"
        >
          <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Settings className="text-green-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Admin Settings
          </h3>
          <p className="text-gray-500 text-sm">
            Configure preferences and access controls.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-12 text-sm">
        © {new Date().getFullYear()} DK Safaris Admin Dashboard
      </footer>
    </div>
  );
}
