import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Members from "../pages/Members";
import Payments from "../pages/Payments";
import AddPayment from "../pages/AddPayment";
import Attendance from "../pages/Attendance";

// import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AddMember from "../pages/AddMember";
import Trainers from "../pages/Trainers";
import AddTrainer from "../pages/AddTrainer";
import Plans from "../pages/Plans";
import AddPlan from "../pages/AddPlan";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected */}
        <Route
          path="/"
          element={
              <AdminLayout />
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="members" element={<Members />} />
          <Route path="members/add" element={<AddMember />} />

          <Route path="trainers" element={<Trainers />} />
          <Route path="trainers/add" element={<AddTrainer />} />

          <Route path="plans" element={<Plans />} />
          <Route path="plans/add" element={<AddPlan />} />

          <Route path="payments" element={<Payments />} />
          <Route path="payments/add" element={<AddPayment />} />
          <Route path="attendance" element={<Attendance />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
