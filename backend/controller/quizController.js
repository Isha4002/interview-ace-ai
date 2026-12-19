
const User = require("../models/User");

// Save a completed quiz
const saveQuizResult = async (req, res) => {
  try {
    const {
      quizId,
      quizTitle,
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      unanswered,
      score,
      percentage,
    } = req.body;

    if (
      !quizId ||
      !quizTitle ||
      totalQuestions == null ||
      correctAnswers == null ||
      incorrectAnswers == null ||
      score == null ||
      percentage == null
    ) {
      return res.status(400).json({
        message: "Please provide all required quiz details.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    user.quizHistory.push({
      quizId,
      quizTitle,
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      unanswered: unanswered || 0,
      score,
      percentage,
      completedAt: new Date(),
    });

    user.quizzesTaken += 1;

    await user.save();

    return res.status(201).json({
      message: "Quiz result saved successfully.",
      quizzesTaken: user.quizzesTaken,
      result: user.quizHistory[user.quizHistory.length - 1],
    });
  } catch (error) {
    console.error("Save quiz result error:", error);

    return res.status(500).json({
      message: "Failed to save quiz result.",
    });
  }
};

// Get logged-in user's quiz history
const getQuizHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      "quizHistory quizzesTaken"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json({
      quizzesTaken: user.quizzesTaken,
      quizHistory: user.quizHistory.sort(
        (a, b) => new Date(b.completedAt) - new Date(a.completedAt)
      ),
    });
  } catch (error) {
    console.error("Get quiz history error:", error);

    return res.status(500).json({
      message: "Failed to fetch quiz history.",
    });
  }
};

module.exports = {
  saveQuizResult,
  getQuizHistory,
};
