// src/components/MapRequest.jsx
import { useState } from "react";
import axios from "axios";
import { Loader2, MapPin, Phone, User } from "lucide-react";

export default function MapRequest({ onTripCreated }) {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!pickup || !destination || !name || !phone) {
      setMessage("⚠️ Please fill in all fields.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("https://imarika.pythonanywhere.com/api/ride-requests/", {
        pickup,
        destination,
        name,
        phone,
      });

      onTripCreated(response.data);
      setMessage("✅ Ride request sent successfully!");
      setPickup("");
      setDestination("");
      setName("");
      setPhone("");
    } catch (error) {
      console.error("Error sending request:", error);
      setMessage("❌ Failed to send request. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-full">
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-2xl rounded-3xl p-8 w-full max-w-md transition-all duration-500 hover:shadow-blue-300/50">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent">
            Request a Ride
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Fill out your details to start your safari adventure 🚙
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Pickup Location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Message */}
          {message && (
            <p
              className={`text-center text-sm font-medium ${
                message.includes("✅")
                  ? "text-green-600"
                  : message.includes("⚠️")
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-2.5 rounded-xl font-semibold hover:scale-[1.02] hover:shadow-lg transition flex justify-center items-center"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2 w-5 h-5" />
                Sending Request...
              </>
            ) : (
              "Request Ride"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
