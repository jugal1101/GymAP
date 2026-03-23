import { useState } from "react";
import { addTrainer } from "../api/trainerApi";
import { useNavigate } from "react-router-dom";

const AddTrainer = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    specialization: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTrainer(form);
      navigate("/trainers");
    } catch (err) {
      console.error("Failed to add trainer:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F9] font-sans p-6 sm:p-10 flex flex-col items-center">
      {/* Top Navigation */}
      <div className="w-full max-w-3xl mb-6">
        <button
          onClick={() => navigate("/trainers")}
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
          Back to Staff Directory
        </button>
      </div>

      {/* Main Form Card */}
      <div className="w-full max-w-3xl bg-white rounded-[2rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
        <div className="mb-10 border-b border-gray-100 pb-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
            {/* Custom Icon for Trainer */}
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
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
              Onboard Trainer
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-1">
              Add a new coach to your facility.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Full Name
              </label>
              <input
                name="name"
                placeholder="e.g. Marcus Johnson"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
                required
              />
            </div>

            {/* Specialization Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Specialization
              </label>
              <input
                name="specialization"
                placeholder="e.g. Strength & Conditioning"
                className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
                onChange={handleChange}
                required
              />
            </div>

            {/* Email Field - Spans Full Width */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                Professional Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="marcus@gymos.com"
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
              onClick={() => navigate("/trainers")}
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

export default AddTrainer;
