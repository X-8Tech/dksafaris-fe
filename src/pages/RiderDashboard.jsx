// src/pages/RiderDashboard.jsx
import { useState, useEffect } from "react";
import MapRequest from "../components/MapRequest";
import TripStatus from "../components/TripStatus";
import { Car } from "lucide-react";

export default function RiderDashboard() {
  const [trip, setTrip] = useState(null);

  // Load saved trip from localStorage on refresh
  useEffect(() => {
    const savedTrip = localStorage.getItem("activeTrip");
    if (savedTrip) {
      setTrip(JSON.parse(savedTrip));
    }
  }, []);

  // Persist trip changes
  useEffect(() => {
    if (trip) {
      localStorage.setItem("activeTrip", JSON.stringify(trip));
    } else {
      localStorage.removeItem("activeTrip");
    }
  }, [trip]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-100 via-white to-blue-100 pt-16">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-blue-600 text-white py-5 shadow-lg">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center gap-3">
            <Car className="w-7 h-7 text-white animate-pulse" />
            <h1 className="text-3xl font-bold tracking-wide">
              DK Safaris — Rider Dashboard
            </h1>
          </div>
          <p className="text-sm text-blue-100 mt-2">
            Request your ride easily — your adventure starts here 🚗
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-2xl transition-all duration-500 hover:shadow-2xl">
          {!trip ? (
            <div className="animate-fade-in">
              <h2 className="text-center text-xl font-semibold text-gray-700 mb-4">
                Fill in your pickup and destination
              </h2>
              <MapRequest onTripCreated={setTrip} />
            </div>
          ) : (
            <div className="animate-fade-in">
              <TripStatus trip={trip} onCancel={() => setTrip(null)} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-500 py-4 text-sm">
        © {new Date().getFullYear()} DK Safaris. All rights reserved.
      </footer>
    </div>
  );
}
