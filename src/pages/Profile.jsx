import { User } from "lucide-react";

function Profile() {
  return (
    <div className="pt-24 px-4 md:px-10 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-green-600 mb-8 text-center">
        My Profile
      </h2>

      <div className="bg-white shadow-lg rounded-2xl p-6 md:p-8 border border-gray-200">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-4 shadow-md">
            <User size={48} className="text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">
            Humphrey Tuva
          </h3>
          <p className="text-gray-500 text-sm">Safari Explorer</p>
        </div>

        {/* Profile Info */}
        <div className="space-y-4 text-gray-700">
          <div className="flex items-center justify-between border-b pb-3">
            <span className="font-medium">Email</span>
            <span className="text-gray-600">humphrey@example.com</span>
          </div>
          <div className="flex items-center justify-between border-b pb-3">
            <span className="font-medium">Phone</span>
            <span className="text-gray-600">+254 713 000000</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Member Since</span>
            <span className="text-gray-600">January 2025</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
          <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-md">
            Edit Profile
          </button>
          <button className="px-6 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition shadow-md">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
