
const Feedback = require("../models/Feedback");

// Submit feedback
const createFeedback = async (req, res) => {
  try {
    const { rating, comment, prediction } = req.body;

    if (!rating || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({
        success: false,
        message: "Please select a rating between 1 and 5.",
      });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your feedback.",
      });
    }

    const feedback = await Feedback.create({
      user: req.user._id,
      rating: Number(rating),
      comment: comment.trim(),
      prediction: prediction || "",
    });

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully.",
      data: feedback,
    });
  } catch (error) {
    console.error("Create feedback error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit feedback.",
    });
  }
};

// Get all feedback (Admin only)
const getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: feedback.length,
      data: feedback,
    });
  } catch (error) {
    console.error("Get feedback error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch feedback.",
    });
  }
};

module.exports = {
  createFeedback,
  getAllFeedback,
};
