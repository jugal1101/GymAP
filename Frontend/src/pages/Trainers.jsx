import { useEffect, useState } from "react";
import { getTrainers, deleteTrainer } from "../api/trainerApi";
import { useNavigate } from "react-router-dom";

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const fetchTrainers = async () => {
    try {
      const data = await getTrainers();
      setTrainers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this trainer from the staff roster?")) {
      await deleteTrainer(id);
      fetchTrainers();
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F9] font-sans p-6 sm:p-10 text-gray-900">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-1">Coaching Staff</h1>
          <p className="text-gray-500 font-medium text-sm">Manage your fitness professionals.</p>
        </div>
        <button
          onClick={() => navigate("/trainers/add")}
          className="flex items-center gap-2 px-5 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all shadow-md"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Trainer
        </button>
      </div>

      {/* Directory List Container */}
      <div className="bg-white rounded-[2rem] p-4 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
        
        {/* Search Bar */}
        <div className="flex bg-gray-50 rounded-xl p-2 mb-6 border border-gray-100">
          <div className="flex items-center pl-3 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input 
            type="text" 
            placeholder="Search trainers..." 
            className="w-full bg-transparent border-none outline-none px-3 py-2 text-sm font-medium text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* The List */}
        {isLoading ? (
          <div className="text-center py-10 text-gray-400 font-medium">Loading staff roster...</div>
        ) : trainers.length === 0 ? (
          <div className="text-center py-10 text-gray-400 font-medium">No trainers found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                  <th className="pb-4 pl-4 font-semibold">Trainer Profile</th>
                  <th className="pb-4 font-semibold">Contact Info</th>
                  <th className="pb-4 font-semibold">Expertise</th>
                  <th className="pb-4 pr-4 font-semibold text-right">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {trainers.map((t) => (
                  <tr key={t._id} className="group hover:bg-gray-50/50 transition-colors duration-200">
                    
                    {/* Profile Cell */}
                    <td className="py-4 pl-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-900 text-white font-bold flex items-center justify-center shrink-0 shadow-sm">
                          {t.name ? t.name.charAt(0).toUpperCase() : "?"}
                        </div>
                        <span className="font-bold text-gray-900">{t.name}</span>
                      </div>
                    </td>

                    {/* Contact Cell */}
                    <td className="py-4">
                      <span className="text-sm font-medium text-gray-700">{t.email}</span>
                    </td>

                    {/* Expertise Cell */}
                    <td className="py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-gray-100 text-gray-900 border border-gray-200 uppercase tracking-wide">
                        {t.specialization || "General Fitness"}
                      </span>
                    </td>

                    {/* Actions Cell */}
                    <td className="py-4 pr-4 text-right">
                      <button
                        onClick={() => handleDelete(t._id)}
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete Trainer"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Trainers;