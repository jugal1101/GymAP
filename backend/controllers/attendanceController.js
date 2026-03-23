const Attendance = require("../models/Attendance");

// ➕ Mark Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { member } = req.body;

    // prevent duplicate entry same day
    const today = new Date().toDateString();

    const existing = await Attendance.findOne({
      member,
      date: {
        $gte: new Date(today),
        $lt: new Date(new Date(today).setDate(new Date(today).getDate() + 1)),
      },
    });

    if (existing) {
      return res.status(400).json({ message: "Already marked today" });
    }

    const attendance = await Attendance.create(req.body);
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📄 Get All Attendance
exports.getAttendance = async (req, res) => {
  try {
    const data = await Attendance.find()
      .populate("member")
      .sort({ date: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📅 Get Attendance by Member
exports.getMemberAttendance = async (req, res) => {
  try {
    const data = await Attendance.find({
      member: req.params.memberId,
    }).sort({ date: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete (Admin only)
exports.deleteAttendance = async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ message: "Attendance deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};