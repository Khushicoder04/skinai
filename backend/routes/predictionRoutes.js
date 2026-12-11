
const express = require("express");

const {
  savePrediction,
  getPredictionHistory,
} = require("../controllers/predictionController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, savePrediction);
router.get("/", protect, getPredictionHistory);

module.exports = router;
