const express = require("express");
const {
  addTrainer,
  getTrainers,
  updateTrainer,
  deleteTrainer,
} = require("../controllers/trainerController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// All routes protected
router.use(protect);

// Add Trainer → Admin + Manager
router.post("/", authorizeRoles("admin", "manager"), addTrainer);

// Get Trainers → All logged users
router.get("/", getTrainers);

// Update → Only Admin
router.put("/:id", authorizeRoles("admin"), updateTrainer);

// Delete → Only Admin
router.delete("/:id", authorizeRoles("admin"), deleteTrainer);

module.exports = router;