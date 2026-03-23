import API from "./axios";

// GET all members
export const getMembers = async () => {
  const res = await API.get("/members");
  return res.data;
};

// ADD member
export const addMember = async (data) => {
  const res = await API.post("/members", data);
  return res.data;
};

// DELETE member
export const deleteMember = async (id) => {
  const res = await API.delete(`/members/${id}`);
  return res.data;
};