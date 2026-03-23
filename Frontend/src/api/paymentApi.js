import API from "./axios";

// GET payments
export const getPayments = async () => {
  const res = await API.get("/payments");
  return res.data;
};

// ADD payment
export const addPayment = async (data) => {
  const res = await API.post("/payments", data);
  return res.data;
};