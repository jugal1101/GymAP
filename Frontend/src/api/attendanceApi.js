import API from "./axios";

// GET attendance
export const getAttendance = async () => {
  const res = await API.get("/attendance");
  return res.data;
};

// MARK attendance
export const markAttendance = async (data) => {
  const res = await API.post("/attendance", data);
  return res.data;
};