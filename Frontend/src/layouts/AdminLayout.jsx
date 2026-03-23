import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-[#F7F7F9] font-sans overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Right Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Floating Navbar */}
        <div className="absolute top-0 w-full z-10 pointer-events-none">
          <div className="pointer-events-auto">
            <Navbar />
          </div>
        </div>

        {/* Scrollable Page Content (Outlet) */}
        {/* pt-24 pushes the content down below the floating navbar */}
        <div className="flex-1 overflow-y-auto pt-24 pb-8 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default AdminLayout;