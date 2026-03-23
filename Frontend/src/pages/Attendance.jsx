import { useEffect, useState } from "react";
import {
  getAttendance,
  markAttendance,
} from "../api/attendanceApi";
import { getMembers } from "../api/memberApi";

const Attendance = () => {
  const [members, setMembers] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const fetchData = async () => {
    const m = await getMembers();
    const a = await getAttendance();
    setMembers(m);
    setAttendance(a);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleMark = async (memberId) => {
    await markAttendance({ member: memberId });
    fetchData();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Attendance</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {members.map((m) => {
            const present = attendance.find(
              (a) => a.member === m._id
            );

            return (
              <tr key={m._id} className="text-center border-t">
                <td>{m.name}</td>

                <td>
                  {present ? (
                    <span className="text-green-600">Present</span>
                  ) : (
                    <span className="text-red-600">Absent</span>
                  )}
                </td>

                <td>
                  <button
                    onClick={() => handleMark(m._id)}
                    className="bg-blue-600 text-white px-2 py-1 rounded"
                  >
                    Mark
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;