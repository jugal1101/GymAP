const Member = require("../models/Member");
const Trainer = require("../models/Trainer");
const Payment = require("../models/Payment");
const Attendance = require("../models/Attendance");

exports.getDashboardStats = async (req, res) => {
  try {
    // 👥 Members
    const totalMembers = await Member.countDocuments();
    const activeMembers = await Member.countDocuments({ status: "active" });
    const expiredMembers = await Member.countDocuments({ status: "expired" });

    // 🏋️ Trainers
    const totalTrainers = await Trainer.countDocuments();

    // 💰 Revenue
    const revenueData = await Payment.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalRevenue = revenueData[0]?.total || 0;

    // 📅 Today Attendance
    const today = new Date();
    const start = new Date(today.setHours(0, 0, 0, 0));
    const end = new Date(today.setHours(23, 59, 59, 999));

    const todayAttendance = await Attendance.countDocuments({
      date: { $gte: start, $lte: end },
    });

    res.json({
      totalMembers,
      activeMembers,
      expiredMembers,
      totalTrainers,
      totalRevenue,
      todayAttendance,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};