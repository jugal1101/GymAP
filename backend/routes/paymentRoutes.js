const express = require("express");
const {
  addPayment,
  getPayments,
  deletePayment,
} = require("../controllers/paymentController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect);

// ➕ Admin + Manager
router.post("/", authorizeRoles("admin", "manager"), addPayment);

// 📄 All users
router.get("/", getPayments);

// ❌ Admin only
router.delete("/:id", authorizeRoles("admin"), deletePayment);

module.exports = router;