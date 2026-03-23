import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
// import { logoutUser } from "../api/axios"; // Uncomment when ready

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // await logoutUser();
      if(logout) logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  // Extract initial for avatar
  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "A";

  return (
    <div className="h-24 px-8 flex justify-between items-center bg-transparent">
      
      {/* Left side spacer - allows the right side to push over */}
      <div className="flex-1"></div>

      {/* User Controls */}
      <div className="flex items-center gap-5">
        
        {/* User Info Text */}
        <div className="flex flex-col items-end">
          <span className="text-sm font-bold text-gray-900 leading-tight">
            {user?.name || "Admin User"}
          </span>
          <span className="text-xs font-medium text-gray-500 capitalize">
            {user?.role || "Manager"}
          </span>
        </div>

        {/* Avatar Circle */}
        <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm flex items-center justify-center font-bold text-gray-600 shrink-0">
          {initial}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-300 mx-2"></div>

        {/* Minimal Logout Button */}
        <button
          onClick={handleLogout}
          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all duration-200"
          title="Logout"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Navbar;