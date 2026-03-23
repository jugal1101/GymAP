import { useEffect, useState } from "react";
import { getPlans, deletePlan } from "../api/planApi";
import { useNavigate } from "react-router-dom";

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const fetchPlans = async () => {
    try {
      const data = await getPlans();
      // Sorting so longer/more expensive plans appear naturally towards the right
      const sortedData = data.sort((a, b) => a.price - b.price);
      setPlans(sortedData);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to completely remove this plan?")) {
      await deletePlan(id);
      fetchPlans();
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // Helper to generate fake details to make the cards look rich
  const getPlanDetails = (duration) => {
    const baseFeatures = ["24/7 Facility Access", "Locker Room & Showers", "Free Wi-Fi"];
    if (duration >= 180) {
      return [...baseFeatures, "1-on-1 Trainer Intro", "Monthly Body Scan", "Guest Passes (x2)"];
    } else if (duration >= 90) {
      return [...baseFeatures, "1-on-1 Trainer Intro", "Group Class Access"];
    }
    return baseFeatures;
  };

  return (
    <div className="min-h-screen bg-[#F7F7F9] font-sans p-6 sm:p-10 text-gray-900">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-1">Membership Tiers</h1>
          <p className="text-gray-500 font-medium text-sm">Design and manage your subscription offerings.</p>
        </div>
        <button
          onClick={() => navigate("/plans/add")}
          className="flex items-center gap-2 px-6 py-3.5 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all shadow-lg shadow-black/10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Create New Tier
        </button>
      </div>

      {/* Grid Layout */}
      {isLoading ? (
        <div className="text-center py-20 text-gray-400 font-medium tracking-widest uppercase text-sm">Loading structures...</div>
      ) : plans.length === 0 ? (
        <div className="text-center py-16 text-gray-400 font-medium bg-white rounded-[2rem] border border-gray-100 shadow-sm">
          No membership tiers defined. Click "Create New Tier" to begin.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-end">
          {plans.map((p) => {
            // Logic to determine if a plan gets the "Premium Dark" styling
            const isPremium = p.duration >= 180 || p.price >= 10000;
            const features = getPlanDetails(p.duration);

            return (
              <div 
                key={p._id} 
                className={`relative group rounded-[2rem] p-8 flex flex-col h-full transition-all duration-300 ${
                  isPremium 
                    ? "bg-gray-900 text-white shadow-2xl shadow-gray-900/20 scale-100 lg:scale-105 z-10 border border-gray-800" 
                    : "bg-white text-gray-900 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1"
                }`}
              >
                
                {/* "Most Popular" Badge for Premium Plans */}
                {isPremium && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-emerald-500 text-black text-xs font-extrabold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-md">
                    Best Value
                  </div>
                )}

                {/* Floating Delete Button */}
                <button
                  onClick={() => handleDelete(p._id)}
                  className={`absolute top-6 right-6 p-2 rounded-xl transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100 z-10 ${
                    isPremium ? "text-gray-400 hover:text-red-400 hover:bg-gray-800" : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                  }`}
                  title="Delete Plan"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>

                {/* Icon & Title Area */}
                <div className="mb-8">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shrink-0 ${
                    isPremium ? "bg-gray-800 text-emerald-400" : "bg-gray-50 text-black"
                  }`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  
                  <h3 className={`text-2xl font-extrabold tracking-tight mb-2 pr-6 ${isPremium ? "text-white" : "text-gray-900"}`}>
                    {p.name}
                  </h3>
                  <p className={`text-sm font-medium ${isPremium ? "text-gray-400" : "text-gray-500"}`}>
                    Access for {p.duration} days.
                  </p>
                </div>

                {/* Dynamic Features Checklist */}
                <ul className="space-y-4 mb-8 flex-grow">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-0.5 ${isPremium ? "bg-emerald-400/10 text-emerald-400" : "bg-black/5 text-black"}`}>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={`text-sm font-medium ${isPremium ? "text-gray-300" : "text-gray-600"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Massive Price Tag Anchored to Bottom */}
                <div className={`pt-6 border-t ${isPremium ? "border-gray-800" : "border-gray-100"}`}>
                  <div className="flex items-baseline mb-4">
                    <span className={`text-2xl font-medium mr-1 ${isPremium ? "text-gray-400" : "text-gray-400"}`}>₹</span>
                    <span className={`text-5xl font-extrabold tracking-tighter ${isPremium ? "text-white" : "text-gray-900"}`}>
                      {p.price.toLocaleString()}
                    </span>
                  </div>
                  
                  {/* Subtle Admin Edit Hint */}
                  <button className={`w-full py-3 rounded-xl text-sm font-bold transition-colors ${
                    isPremium 
                      ? "bg-white text-black hover:bg-gray-200" 
                      : "bg-gray-50 text-black hover:bg-gray-100"
                  }`}>
                    Manage Tier
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Plans;