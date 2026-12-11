
const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    prediction: {
      type: String,
      required: true,
      trim: true,
    },
    model_scores: {
      type: Map,
      of: Number,
      default: {},
    },
    fileName: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Prediction", predictionSchema);
