import axios from "axios";

const api = axios.create({
  baseURL: "https://imarika.pythonanywhere.com/", // all requests will use this as base
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: automatically attach token from localStorage for authenticated requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
