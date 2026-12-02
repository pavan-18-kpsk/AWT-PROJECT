import axios from "axios";

// Centralized API client. Base URL comes from Vite env (VITE_API_URL).
// No MongoDB credentials are ever exposed to the client.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;