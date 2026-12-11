
const express = require("express");

const {
  createAppointment,
  getAppointments,
  cancelAppointment,
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createAppointment);
router.get("/", protect, getAppointments);
router.patch("/:id/cancel", protect, cancelAppointment);

module.exports = router;
