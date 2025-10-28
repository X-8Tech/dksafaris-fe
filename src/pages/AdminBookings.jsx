import { useState, useEffect } from "react";
import axios from "axios";
import { Loader2, ArrowLeft } from "lucide-react";
import AdminNavbar from "../components/Navbar"; // ✅ Using the responsive navbar
import { useNavigate } from "react-router-dom";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8080/api/admin/bookings/")
      .then((res) => setBookings(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* ✅ Mobile Navbar */}
      <AdminNavbar />

      <div className="pt-20 px-4 sm:px-6 lg:px-12 pb-10">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-orange-600 text-center sm:text-left">
            Safari Bookings
          </h1>

          <button
            onClick={() => navigate("/admin")}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:scale-[1.03] transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>
        </div>

        <div className="bg-white/90 backdrop-blur-sm shadow-md rounded-2xl p-6 overflow-x-auto">
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-orange-500 w-8 h-8" />
            </div>
          ) : bookings.length === 0 ? (
            <p className="text-gray-500 text-center">No bookings yet.</p>
          ) : (
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr className="bg-orange-100 text-left">
                  <th className="p-3 font-semibold text-gray-800">Name</th>
                  <th className="p-3 font-semibold text-gray-800">Phone</th>
                  <th className="p-3 font-semibold text-gray-800">Safari</th>
                  <th className="p-3 font-semibold text-gray-800">Date</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr
                    key={b.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-3 text-gray-700">{b.name}</td>
                    <td className="p-3 text-gray-700">{b.phone}</td>
                    <td className="p-3 text-gray-700">{b.safari_name}</td>
                    <td className="p-3 text-gray-500">
                      {new Date(b.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
