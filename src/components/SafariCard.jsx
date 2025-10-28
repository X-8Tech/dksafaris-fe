import { useNavigate } from "react-router-dom";

function SafariCard({ image, title, description }) {
  const navigate = useNavigate();

  return (
    <div className="relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-1 hover:scale-[1.02] border border-blue-100">
      {/* Image Section */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* Text Section */}
      <div className="p-5">
        <h3 className="text-2xl font-bold text-blue-700 mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed mb-4">{description}</p>

        {/* Explore Button */}
        <button
          onClick={() => navigate("/safaris")}
          className="bg-gradient-to-r from-orange-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition duration-300 hover:scale-105"
        >
          Explore
        </button>
      </div>

      {/* Decorative Accent Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-600"></div>
    </div>
  );
}

export default SafariCard;
