import { Navigate } from "react-router-dom";

function getUserFromStorage() {
  try {
    const item = localStorage.getItem("user");
    if (!item) return null;
    return JSON.parse(item);
  } catch (e) {
    console.error("Failed to parse user from localStorage", e);
    return null;
  }
}

const PrivateRoute = ({ children, requireSuperuser = false }) => {
  const user = getUserFromStorage();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🚨 If route requires superuser but user isn’t superuser → redirect to rider
  if (requireSuperuser && !user.is_superuser) {
    return <Navigate to="/driver" replace />;
  }

  // 🚨 If route is for normal drivers but user IS superuser → send to driver
  if (!requireSuperuser && user.is_superuser) {
    return <Navigate to="/driver" replace />;
  }

  return children;
};

export default PrivateRoute;
