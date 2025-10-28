import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Loader2, ArrowLeft } from "lucide-react";
import AdminNavbar from "../components/Navbar"; // ✅ Responsive navbar
import { useNavigate } from "react-router-dom";

export default function AdminPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPackage, setNewPackage] = useState({
    name: "",
    description: "",
    days: "",
    price: "",
    image: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8080/api/safaris/")
      .then((res) => setPackages(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setNewPackage((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleAddPackage = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(newPackage).forEach((key) =>
      formData.append(key, newPackage[key])
    );

    try {
      await axios.post("http://127.0.0.1:8080/api/safaris/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Safari added successfully!");
      window.location.reload();
    } catch (err) {
      alert("❌ Failed to add safari package.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this safari package?")) return;
    await axios.delete(`http://127.0.0.1:8080/api/safaris/${id}/`);
    setPackages(packages.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* ✅ Navbar */}
      <AdminNavbar />

      <div className="pt-20 px-4 sm:px-6 lg:px-12 pb-10">
        {/* 🔙 Back to Dashboard Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => navigate("/admin")}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:scale-[1.03] transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-orange-600 mb-6 text-center sm:text-left">
          Manage Safari Packages
        </h1>

        {/* ➕ Add Safari Form */}
        <div className="bg-white/90 backdrop-blur-sm shadow-md rounded-2xl p-6 mb-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">
            ➕ Add New Safari
          </h2>
          <form
            onSubmit={handleAddPackage}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <input
              name="name"
              placeholder="Safari Name"
              value={newPackage.name}
              onChange={handleInputChange}
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-orange-400"
              required
            />
            <input
              name="days"
              type="number"
              placeholder="Days"
              value={newPackage.days}
              onChange={handleInputChange}
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-orange-400"
              required
            />
            <input
              name="price"
              placeholder="Price"
              value={newPackage.price}
              onChange={handleInputChange}
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-orange-400"
              required
            />
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleInputChange}
              className="border rounded-lg p-2 w-full"
            />
            <textarea
              name="description"
              placeholder="Description"
              value={newPackage.description}
              onChange={handleInputChange}
              className="border rounded-lg p-2 sm:col-span-2 focus:ring-2 focus:ring-orange-400"
              rows="3"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg py-2 hover:scale-[1.02] transition sm:col-span-2"
            >
              Add Safari
            </button>
          </form>
        </div>

        {/* 🧾 Safari List */}
        {loading ? (
          <div className="flex justify-center mt-10">
            <Loader2 className="animate-spin text-orange-500 w-8 h-8" />
          </div>
        ) : packages.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">
            No safari packages added yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl shadow-md p-4 relative hover:shadow-lg transition"
              >
                {pkg.image && (
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-40 w-full object-cover rounded-xl"
                  />
                )}
                <h3 className="font-bold text-lg mt-3 text-gray-800">
                  {pkg.name}
                </h3>
                <p className="text-gray-700">{pkg.days} days</p>
                <p className="text-green-600 font-semibold">{pkg.price}</p>
                <p className="text-sm text-gray-500 mt-1 line-clamp-3">
                  {pkg.description}
                </p>
                <button
                  onClick={() => handleDelete(pkg.id)}
                  className="absolute top-3 right-3 text-red-600 hover:text-red-800 transition"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
