// src/components/TripStatus.jsx
import { Loader2, CheckCircle, MapPin, Car, XCircle } from "lucide-react";

export default function TripStatus({ trip, onCancel }) {
  const isCompleted = trip.status === "completed";
  const isAccepted = trip.status === "accepted";

  return (
    <div className="flex justify-center items-center h-full bg-gradient-to-br from-orange-100 via-white to-blue-100 px-4">
      <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl p-8 w-full max-w-md text-center transition-all duration-500 hover:shadow-blue-200">
        {/* Header Icon */}
        <div className="flex justify-center mb-4">
          {isCompleted ? (
            <CheckCircle className="w-12 h-12 text-green-500 animate-bounce" />
          ) : isAccepted ? (
            <Car className="w-12 h-12 text-blue-600 animate-pulse" />
          ) : (
            <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
          )}
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent">
          {isCompleted
            ? "Ride Completed 🎉"
            : isAccepted
            ? "Driver Accepted Your Ride 🚗"
            : "Ride Request Sent 🚙"}
        </h2>

        {/* Trip Details */}
        <div className="bg-gray-50 rounded-xl p-4 text-left mb-6 shadow-inner">
          <p className="text-gray-700 flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-orange-500" />
            <strong>Pickup:</strong> {trip.pickup}
          </p>
          <p className="text-gray-700 flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-blue-500" />
            <strong>Destination:</strong> {trip.destination}
          </p>
          <p className="text-gray-600 mt-2 text-sm">
            <strong>Status:</strong>{" "}
            <span
              className={`font-semibold ${
                isCompleted
                  ? "text-green-600"
                  : isAccepted
                  ? "text-blue-600"
                  : "text-yellow-600"
              }`}
            >
              {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
            </span>
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={onCancel}
          className="flex justify-center items-center gap-2 mx-auto bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:scale-[1.03] hover:shadow-lg transition-all"
        >
          <XCircle className="w-5 h-5" />
          Make Another Request
        </button>

        {/* Footer Text */}
        <p className="text-xs text-gray-400 mt-6">
          {isCompleted
            ? "Thank you for riding with DK Safaris!"
            : isAccepted
            ? "Your driver will contact you shortly."
            : "Waiting for a driver to accept your request..."}
        </p>
      </div>
    </div>
  );
}
