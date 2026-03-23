import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
// import { getDashboard } from "../api/axios.js"; // Uncomment when ready

const Dashboard = () => {
  const [stats, setStats] = useState({
    members: 0,
    trainers: 0,
    revenue: 0,
    attendance: 0,
  });

  const [loading, setLoading] = useState(true);

  // --- DUMMY DATA ---
  const recentActivity = [
    {
      id: 1,
      user: "Alex Chen",
      action: "joined the Pro Plan",
      time: "2 hours ago",
    },
    { id: 2, user: "Sarah Jenkins", action: "checked in", time: "4 hours ago" },
    {
      id: 3,
      user: "Mike Ross",
      action: "renewed membership",
      time: "5 hours ago",
    },
    {
      id: 4,
      user: "Jessica Pearson",
      action: "checked out",
      time: "6 hours ago",
    },
  ];

  // Data for the Recharts Bar Chart
  const attendanceData = [
    { name: "Mon", attendance: 45 },
    { name: "Tue", attendance: 75 },
    { name: "Wed", attendance: 50 },
    { name: "Thu", attendance: 90 },
    { name: "Fri", attendance: 65 },
    { name: "Sat", attendance: 110 },
    { name: "Sun", attendance: 85 },
  ];

  // Simulated Fetch
  const fetchStats = async () => {
    try {
      // const data = await getDashboard();
      // setStats(data);

      setTimeout(() => {
        setStats({ members: 142, trainers: 8, revenue: 45000, attendance: 67 });
        setLoading(false);
      }, 800);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // Custom Tooltip for the chart to match our minimalist theme
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black text-white px-4 py-2 rounded-xl shadow-lg border border-gray-800">
          <p className="font-bold">{`${payload[0].value} Members`}</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F9]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 bg-black rounded-2xl mb-4"></div>
          <p className="text-gray-500 font-medium tracking-widest uppercase text-sm">
            Loading Data...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F9] font-sans p-6 sm:p-10 text-gray-900">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-1">
            Overview
          </h1>
          <p className="text-gray-500 font-medium">{today}</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white text-black font-semibold rounded-xl border border-gray-200 hover:border-gray-300 shadow-sm transition-all text-sm">
            Download Report
          </button>
          <button className="px-5 py-2.5 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 shadow-sm transition-all text-sm">
            + New Member
          </button>
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard
          title="Total Members"
          value={stats.members}
          icon={<UsersIcon />}
        />
        <StatCard
          title="Active Trainers"
          value={stats.trainers}
          icon={<ZapIcon />}
        />
        <StatCard
          title="Monthly Revenue"
          value={`₹${stats.revenue.toLocaleString()}`}
          icon={<WalletIcon />}
        />
        <StatCard
          title="Today's Attendance"
          value={stats.attendance}
          icon={<ActivityIcon />}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Graph Area */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-xl tracking-tight">
              Attendance Trends
            </h3>
            <select className="bg-gray-50 border-none outline-none text-sm font-medium py-2 px-4 rounded-lg cursor-pointer">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>

          {/* Recharts Implementation */}
          <div className="flex-1 w-full min-h-[250px] mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={attendanceData}
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
              >
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 13, fontWeight: 500 }}
                  dy={10}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "#F3F4F6", radius: [8, 8, 8, 8] }}
                />
                <Bar dataKey="attendance" radius={[6, 6, 6, 6]} barSize={32}>
                  {/* Mapping through data to set a sleek black color for all bars */}
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#111827" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Recent Activity & Quick Actions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-black text-white rounded-[2rem] p-8 shadow-xl">
            <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-5 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl font-medium transition-colors text-sm flex justify-between items-center">
                <span>Scan Member ID</span>
                <span>→</span>
              </button>
              <button className="w-full text-left px-5 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl font-medium transition-colors text-sm flex justify-between items-center">
                <span>Log Maintenance</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Recent Activity List */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
            <h3 className="font-bold text-lg mb-6">Recent Activity</h3>
            <ul className="space-y-6">
              {recentActivity.map((activity) => (
                <li key={activity.id} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold">
                      {activity.user.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      <span className="text-black">{activity.user}</span>{" "}
                      <span className="text-gray-500">{activity.action}</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {activity.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Helper Components & Icons ---
const StatCard = ({ title, value, icon }) => (
  <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between h-40">
    <div className="flex justify-between items-start">
      <p className="text-gray-500 font-medium text-sm">{title}</p>
      <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600">
        {icon}
      </div>
    </div>
    <h3 className="text-3xl font-extrabold tracking-tight">{value}</h3>
  </div>
);

// Minimalist SVGs
const UsersIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
    />
  </svg>
);
const ZapIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);
const WalletIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
    />
  </svg>
);
const ActivityIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    />
  </svg>
);

export default Dashboard;
