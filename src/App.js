import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages
import Welcome from "./pages/Welcome"; // <-- new welcome page
import Home from "./pages/Home";
import Safaris from "./pages/Safaris";
import Profile from "./pages/Profile";
import DriverDashboard from "./pages/DriverDashboard";
import RiderDashboard from "./pages/RiderDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminPackages from "./pages/AdminPackages";
import AdminBookings from "./pages/AdminBookings";
import AdminDashboard from "./pages/AdminDashboard";

// Utils
import { isAuthenticated } from "./utils/auth"; // ✅ Create this file

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-16">
          <Routes>
            {/* Welcome Page shown first */}
            <Route path="/welcome" element={<Welcome />} />

            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/safaris" element={<Safaris />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/rider" element={<RiderDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />  
            <Route path="/driver" element={<DriverDashboard />} />


          

            {/* 🔐 Protected route */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/packages"
              element={
                <ProtectedRoute>
                  <AdminPackages />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/bookings"
              element={
                <ProtectedRoute>
                  <AdminBookings />
                </ProtectedRoute>
              }
            />

          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
