import { useState } from "react";
import { addPlan } from "../api/planApi";
import { useNavigate } from "react-router-dom";

const AddPlan = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    duration: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addPlan(form);
      navigate("/plans");
    } catch (err) {
      console.error("Failed to add plan:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F9] font-sans p-6 sm:p-10 flex flex-col items-center">
      {/* Top Navigation */}
      <div className="w-full max-w-3xl mb-6">
        <button
          onClick={() => navigate("/plans")}
          className="text-sm font-medium text-gray-500 hover:text-black flex items-center gap-2 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Plans
        </button>
      </div>

      {/* Main Form Card */}
      <div className="w-full max-w-3xl bg-white rounded-[2rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
        <div className="mb-10 border-b border-gray-100 pb-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
            {/* Custom Icon for Plan */}
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
              Create Plan
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-1">
              Define a new membership tier and pricing.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Plan Name Field - Spans Full Width */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Plan Name
              </label>
              <input
                name="name"
                placeholder="e.g. Annual Elite Membership"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
                required
              />
            </div>

            {/* Price Field */}
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Price
              </label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-lg">
                  ₹
                </span>
                <input
                  name="price"
                  type="number"
                  placeholder="4999"
                  className="w-full pl-10 pr-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Duration Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Duration (Days)
              </label>
              <input
                name="duration"
                type="number"
                placeholder="e.g. 30, 90, 365"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/plans")}
              className="px-6 py-4 rounded-xl font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all shadow-md"
            >
              Create Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlan;
