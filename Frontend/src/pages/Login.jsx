import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const { login } = useContext(AuthContext);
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
      const res = await loginUser(form);

      // Save user
      login(res.data);

      // Redirect
      navigate("/dashboard");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F7F9] font-sans p-4 sm:p-8">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 sm:p-10">
        {/* Minimal Header */}
        <div className="mb-10">
          <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
            {/* Matching Brand Energy Icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-1">
            Welcome Back.
          </h2>
          <p className="text-sm text-gray-500 font-medium">
            Enter your credentials to access the portal.
          </p>
        </div>

        {/* Clean Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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

          {/* Stark CTA Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-black text-white font-semibold py-4 rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Footer Link to Signup */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Need an account?{" "}
            <button
              type="button"
              onClick={() =>
                navigate("/signup")
              } /* Assumes your signup route is /signup */
              className="text-black font-semibold hover:underline underline-offset-4 transition-all"
            >
              Join the club
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
