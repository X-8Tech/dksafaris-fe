import { useEffect, useState } from "react";
import axios from "axios";
import { logout } from "../utils/auth";
import { Car, MapPin, CheckCircle2, LogOut, Loader2, User } from "lucide-react";

export default function DriverDashboard() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
    } else {
      fetchRides();
    }
  }, []);

  const fetchRides = async () => {
    try {
      const response = await axios.get("https://imarika.pythonanywhere.com/api/ride-requests/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRides(response.data);
    } catch (error) {
      console.error("Error fetching rides:", error);
      if (error.response && error.response.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, action) => {
    try {
      await axios.post(
        `https://imarika.pythonanywhere.com/api/ride-requests/${id}/${action}/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRides();
    } catch (error) {
      console.error("Error updating ride:", error);
      if (error.response && error.response.status === 401) logout();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-orange-100">
        <div className="flex flex-col items-center">
          <Loader2 className="animate-spin text-blue-600 w-10 h-10 mb-3" />
          <p className="text-gray-700 font-medium">Loading ride requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 pt-16 px-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 bg-white/80 backdrop-blur-sm shadow-md rounded-2xl p-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent">
          Requested Rides
        </h2>
        <button
          onClick={() => (window.location.href = "/admin")}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-700 hover:scale-[1.03] transition"
        >
          <LogOut className="w-4 h-4 rotate-180" />
          Back to Dashboard
        </button>
      </div>

      {/* Ride Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rides.length === 0 ? (
          <div className="col-span-full text-center py-20">
            <Car className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 text-lg">No ride requests yet.</p>
          </div>
        ) : (
          rides.map((ride) => (
            <div
              key={ride.id}
              className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-6 hover:shadow-blue-200 transition-all"
            >
              {/* Rider Info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <User className="text-blue-600 w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    {ride.name}
                  </h3>
                  <p className="text-sm text-gray-500">{ride.phone}</p>
                </div>
              </div>

              {/* Ride Info */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4 shadow-inner">
                <p className="flex items-center gap-2 text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <strong>Pickup:</strong> {ride.pickup}
                </p>
                <p className="flex items-center gap-2 text-gray-700">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <strong>Destination:</strong> {ride.destination}
                </p>
              </div>

              {/* Status */}
              <p className="text-sm mb-4">
                <strong>Status:</strong>{" "}
                <span
                  className={`font-semibold ${
                    ride.status === "pending"
                      ? "text-yellow-600"
                      : ride.status === "accepted"
                      ? "text-blue-600"
                      : "text-green-600"
                  }`}
                >
                  {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
                </span>
              </p>

              {/* Actions */}
              <div className="flex gap-3">
                {ride.status === "pending" && (
                  <button
                    onClick={() => updateStatus(ride.id, "accept")}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded-xl font-semibold hover:scale-[1.03] transition"
                  >
                    Accept Ride
                  </button>
                )}

                {ride.status === "accepted" && (
                  <button
                    onClick={() => updateStatus(ride.id, "complete")}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-700 text-white py-2 rounded-xl font-semibold hover:scale-[1.03] transition"
                  >
                    Complete Ride
                  </button>
                )}

                {ride.status === "completed" && (
                  <div className="flex-1 flex justify-center items-center gap-2 text-green-600 font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    Done
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
