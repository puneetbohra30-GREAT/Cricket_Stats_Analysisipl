import axios from "axios";

// Base API instance
const API = axios.create({
baseURL: "http://127.0.0.1:8000", // ✅ backend URL
headers: {
"Content-Type": "application/json",
},
});

// Optional: token attach (future use)
API.interceptors.request.use((config) => {
const token = localStorage.getItem("token");
if (token) {
config.headers.Authorization = `Bearer ${token}`;
}
return config;
});

export default API;
