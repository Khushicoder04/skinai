
const Prediction = require("../models/Prediction");

const savePrediction = async (req, res) => {
  try {
    const { prediction, model_scores, fileName } = req.body;

    if (!prediction) {
      return res.status(400).json({
        success: false,
        message: "Prediction is required.",
      });
    }

    const newPrediction = await Prediction.create({
      user: req.user._id,
      prediction,
      model_scores: model_scores || {},
      fileName: fileName || "",
    });

    res.status(201).json({
      success: true,
      message: "Prediction saved successfully.",
      data: newPrediction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to save prediction.",
    });
  }
};

const getPredictionHistory = async (req, res) => {
  try {
    const predictions = await Prediction.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: predictions.length,
      data: predictions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch prediction history.",
    });
  }
};

module.exports = {
  savePrediction,
  getPredictionHistory,
};
