// src/pages/Welcome.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InstallAppButton from "../components/InstallAppButton";

export default function Welcome() {
  const navigate = useNavigate();
  const [showPage, setShowPage] = useState(true);

  // Optional auto-navigate after 4 seconds
  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowPage(false);
      navigate("/"); // Go to Home page
    }, 4000);

    return () => clearTimeout(timeout);
  }, [navigate]);

  if (!showPage) return null;

  return (
    <div className="relative h-screen w-screen bg-gradient-to-b from-orange-100 via-white to-blue-100 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Logo Image */}
      <img
        src="/logo192.png"
        alt="DK SAFARIS Logo"
        className="w-40 h-40 md:w-52 md:h-52 object-contain drop-shadow-2xl animate-fadeInUp"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20"></div>

      {/* Content */}
      <div className="relative z-10 text-center mt-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-2 animate-fadeInUp">
          Welcome to <span className="text-orange-500">DK SAFARIS</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-800/90 mb-6 animate-fadeInUp delay-200">
          Book rides & explore unforgettable safari adventures in Kenya.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fadeInUp delay-400"
        >
          Get Started
        </button>
      </div>

      {/* Optional Install Button */}
      <InstallAppButton />
    </div>
  );
}
