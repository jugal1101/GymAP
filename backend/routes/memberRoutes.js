const express = require("express");
const {
  addMember,
  getMembers,
  getMemberById,
  updateMember,
  deleteMember,
} = require("../controllers/memberController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// 🔐 All routes protected
router.use(protect);

// ➕ Add → Admin + Manager
router.post("/", authorizeRoles("admin", "manager"), addMember);

// 📄 Get all → All logged users
router.get("/", getMembers);

// 🔍 Get one
router.get("/:id", getMemberById);

// 🔄 Update → Admin + Manager
router.put("/:id", authorizeRoles("admin", "manager"), updateMember);

// ❌ Delete → Admin only
router.delete("/:id", authorizeRoles("admin"), deleteMember);

module.exports = router;