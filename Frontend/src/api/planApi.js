import API from "./axios";

// GET plans
export const getPlans = async () => {
  const res = await API.get("/plans");
  return res.data;
};

// ADD plan
export const addPlan = async (data) => {
  const res = await API.post("/plans", data);
  return res.data;
};

// DELETE plan
export const deletePlan = async (id) => {
  const res = await API.delete(`/plans/${id}`);
  return res.data;
};