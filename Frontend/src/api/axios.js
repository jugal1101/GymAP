import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5050/api",
  withCredentials: true, // important for cookies
});

// ================= AUTH =================
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const logoutUser = () => API.post("/auth/logout");

// ================= DASHBOARD =================
export const getDashboard = () => API.get("/dashboard");

// ================= MEMBERS =================
export const getMembers = () => API.get("/members");

// ================= TRAINERS =================
export const getTrainers = () => API.get("/trainers");

// ================= PLANS =================
export const getPlans = () => API.get("/plans");

// ================= PAYMENTS =================
export const addPayment = (data) => API.post("/payments", data);

// ================= ATTENDANCE =================
export const markAttendance = (data) =>
  API.post("/attendance", data);

export default API;