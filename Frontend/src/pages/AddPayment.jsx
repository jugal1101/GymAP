import { useEffect, useState } from "react";
import { addPayment } from "../api/paymentApi";
import { getMembers } from "../api/memberApi";
import { useNavigate } from "react-router-dom";

const AddPayment = () => {
  const [form, setForm] = useState({
    member: "",
    amount: "",
  });

  const [members, setMembers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMembers = async () => {
      const data = await getMembers();
      setMembers(data);
    };
    fetchMembers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addPayment(form);
    navigate("/payments");
  };

  return (
    <div className="max-w-md bg-white p-4 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Add Payment</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          name="member"
          className="w-full border p-2"
          onChange={(e) =>
            setForm({ ...form, member: e.target.value })
          }
        >
          <option>Select Member</option>
          {members.map((m) => (
            <option key={m._id} value={m._id}>
              {m.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Amount"
          type="number"
          className="w-full border p-2"
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Add Payment
        </button>
      </form>
    </div>
  );
};

export default AddPayment;