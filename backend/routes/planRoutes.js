const express = require("express");
const {
  addPlan,
  getPlans,
  updatePlan,
  deletePlan,
} = require("../controllers/planController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect);

// ➕ Admin only
router.post("/", addPlan);

// 📄 All users
router.get("/", getPlans);

// 🔄 Admin only
router.put("/:id", updatePlan);

// ❌ Admin only
router.delete("/:id", deletePlan);

module.exports = router;