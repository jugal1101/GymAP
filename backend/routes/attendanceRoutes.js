const express = require("express");
const {
  markAttendance,
  getAttendance,
  getMemberAttendance,
  deleteAttendance,
} = require("../controllers/attendanceController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect);

// ➕ Mark → Admin + Manager
router.post("/", authorizeRoles("admin", "manager"), markAttendance);

// 📄 View → All logged users
router.get("/", getAttendance);

// 📅 Member specific
router.get("/:memberId", getMemberAttendance);

// ❌ Delete → Admin only
router.delete("/:id", authorizeRoles("admin"), deleteAttendance);

module.exports = router;