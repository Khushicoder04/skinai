
const express = require("express");

const {
  createFeedback,
  getAllFeedback,
} = require("../controllers/feedbackController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Logged-in users can submit feedback
router.post("/", protect, createFeedback);

// Only admins can view all feedback
router.get("/", protect, authorizeRoles("admin"), getAllFeedback);

module.exports = router;
