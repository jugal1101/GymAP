import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/axios";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "manager",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      alert(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F7F9] font-sans p-4 sm:p-8">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 sm:p-10">
        {/* Minimal Header */}
        <div className="mb-10">
          <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
            {/* Minimalist Lightning/Energy Icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-1">
            Join the Club.
          </h2>
          <p className="text-sm text-gray-500 font-medium">
            Elevate your training experience.
          </p>
        </div>

        {/* Clean Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-1">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-1">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-5 py-4 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent"
              onChange={handleChange}
              required
            />
          </div>

          {/* Minimal Select */}
          <div className="relative pt-2">
            <select
              name="role"
              className="w-full px-5 py-4 bg-gray-50 text-gray-900 font-medium rounded-xl outline-none transition-all focus:bg-white focus:ring-2 focus:ring-black border border-transparent focus:border-transparent appearance-none cursor-pointer"
              onChange={handleChange}
            >
              <option value="manager">Role: Manager</option>
              <option value="admin">Role: Administrator</option>
            </select>
            {/* Custom subtle dropdown arrow */}
            <div className="absolute right-5 top-1/2 mt-1 -translate-y-1/2 pointer-events-none">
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

          {/* Stark CTA Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-black text-white font-semibold py-4 rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200"
          >
            Create Account
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Already a member?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-black font-semibold hover:underline underline-offset-4 transition-all"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
