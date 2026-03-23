const express = require("express");
const {
  register,
  login,
  logout,
  getProfile,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// सार्वजनिक (no auth)
router.post("/register", register);
router.post("/login", login);

// protected
router.post("/logout", protect, logout);
router.get("/profile", protect, getProfile);

module.exports = router;