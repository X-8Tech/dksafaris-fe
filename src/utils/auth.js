// Check if JWT token exists
export function isAuthenticated() {
  const token = localStorage.getItem("token");
  return !!token;
}

// Logout helper
export function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login";
}
