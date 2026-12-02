import axios from "axios";

// Centralized API client. Base URL comes from Vite env (VITE_API_URL).
// No MongoDB credentials are ever exposed to the client.
const defaultBaseURL = import.meta.env.PROD
  ? "https://awt-project-36he.onrender.com/api"
  : "http://localhost:8000/api";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultBaseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;