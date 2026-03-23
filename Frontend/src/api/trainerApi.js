import API from "./axios";

// GET trainers
export const getTrainers = async () => {
  const res = await API.get("/trainers");
  return res.data;
};

// ADD trainer
export const addTrainer = async (data) => {
  const res = await API.post("/trainers", data);
  return res.data;
};

// DELETE trainer
export const deleteTrainer = async (id) => {
  const res = await API.delete(`/trainers/${id}`);
  return res.data;
};