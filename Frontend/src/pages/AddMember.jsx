import { useState } from "react";
import { addMember } from "../api/memberApi";
import { useNavigate } from "react-router-dom";

const AddMember = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addMember(form);
      navigate("/members");
    } catch (err) {
      console.error("Failed to add member:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F9] font-sans p-6 sm:p-10 flex flex-col items-center">
      {/* Top Navigation / Breadcrumb */}
      <div className="w-full max-w-3xl mb-6">
        <button
          onClick={() => navigate("/members")}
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
          Back to Directory
        </button>
      </div>

      {/* Main Form Card */}
      <div className="w-full max-w-3xl bg-white rounded-[2rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
        <div className="mb-10 border-b border-gray-100 pb-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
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
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
              New Profile
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-1">
              Enroll a new member into the system.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Grid layout for fields makes it look like a professional CRM */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Full Name
              </label>
              <input
                name="name"
                placeholder="e.g. Jane Doe"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Phone Number
              </label>
              <input
                name="phone"
                placeholder="e.g. +1 234 567 8900"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                placeholder="jane@example.com"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Membership Plan
              </label>
              <div className="relative">
                <select
                  name="plan"
                  className="w-full px-5 py-4 bg-gray-50 text-gray-900 font-medium rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent appearance-none cursor-pointer"
                  onChange={handleChange}
                >
                  <option value="" disabled selected>
                    Select an active plan...
                  </option>
                  <option value="Pro">Pro Plan - $49/mo</option>
                  <option value="Elite">Elite Plan - $89/mo</option>
                  <option value="VIP">VIP Access - $129/mo</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/members")}
              className="px-6 py-4 rounded-xl font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all shadow-md"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMember;
