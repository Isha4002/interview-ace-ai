
const express = require("express");
const router = express.Router();

const {
  generateQuiz,
  submitAnswer,
  finishQuiz,
  saveQuizResult,
  getQuizHistory,
} = require("../controller/quizController");

const { protect } = require("../middleware/authMiddleware");

// AI-powered quiz generation
router.post("/generate", protect, generateQuiz);

// Submit an answer and get immediate feedback
router.post("/answer", protect, submitAnswer);

// Complete quiz and calculate final result
router.post("/finish", protect, finishQuiz);

// Existing quiz history functionality
router.post("/save", protect, saveQuizResult);
router.get("/history", protect, getQuizHistory);

module.exports = router;
