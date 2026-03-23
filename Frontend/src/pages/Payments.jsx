import { useEffect, useState } from "react";
import { getPayments } from "../api/paymentApi";
import { useNavigate } from "react-router-dom";

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const navigate = useNavigate();

  const fetchPayments = async () => {
    const data = await getPayments();
    setPayments(data);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Payments</h1>

        <button
          onClick={() => navigate("/payments/add")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Payment
        </button>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((p) => (
            <tr key={p._id} className="text-center border-t">
              <td>{p.member?.name}</td>
              <td>₹{p.amount}</td>
              <td>{new Date(p.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Payments;