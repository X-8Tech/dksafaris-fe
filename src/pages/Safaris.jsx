import { useEffect, useState } from "react";
import axios from "axios";

export default function Safaris() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8080/api/safaris/"); 
        setPackages(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load safari packages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const openModal = (pack) => {
    setSelectedPackage(pack);
    setName("");
    setPhone("");
    setBookingError("");
    setBookingSuccess("");
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

 const handleBooking = async (e) => {
  e.preventDefault();
  setBookingLoading(true);
  setBookingError("");
  setBookingSuccess("");

  try {
    const res = await axios.post("http://127.0.0.1:8080/api/bookings/", {
      safari: selectedPackage.id,
      name,
      phone,
    });

    setBookingSuccess("Booking successful!");
    // Automatically close modal after 2 seconds
    setTimeout(() => {
      setIsModalOpen(false);
      setName("");
      setPhone("");
      setBookingSuccess("");
    }, 1500);
  } catch (err) {
    console.error("Booking error:", err.response?.data);
    setBookingError("Booking failed. Please check your details and try again.");
  } finally {
    setBookingLoading(false);
  }
};


  if (loading) {
    return (
      <div className="pt-20 text-center">
        <p className="text-lg text-gray-600">Loading safari packages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 text-center text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="pt-20 px-4 md:px-10 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-orange-500 mb-10 text-center">
        Explore Our Safari Packages
      </h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {packages.map((pack) => (
          <div
            key={pack.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-1"
          >
            <img
              src={pack.image || "/images/safari-bg.jpg"}
              alt={pack.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-blue-600">{pack.name}</h3>
              <p className="text-gray-600 mt-2">{pack.description}</p>
              <p className="mt-2 font-medium">
                Duration: <span className="text-gray-800">{pack.days} days</span>
              </p>
              <p className="mt-1 font-medium">
                Price: <span className="text-green-600">{pack.price}</span>
              </p>
              <button
                onClick={() => openModal(pack)}
                className="mt-4 w-full bg-orange-500 text-white font-semibold py-2 rounded-lg hover:bg-orange-600 transition"
              >
                Book Safari
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-11/12 sm:w-96 relative">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold text-lg"
            >
              &times;
            </button>
            <h3 className="text-xl font-bold mb-4 text-center">{selectedPackage.name}</h3>
           <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                />
              </div>
              {bookingError && <p className="text-red-500 text-sm">{bookingError}</p>}
              {bookingSuccess && <p className="text-green-500 text-sm">{bookingSuccess}</p>}
              <button
                type="submit"
                disabled={bookingLoading}
                className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-60"
              >
                {bookingLoading ? "Booking..." : "Confirm Booking"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
