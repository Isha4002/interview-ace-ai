
const express = require("express");
const router = express.Router();

const {
  saveQuizResult,
  getQuizHistory,
} = require("../controller/quizController");

const { protect } = require("../middleware/authMiddleware");

router.post("/save", protect, saveQuizResult);
router.get("/history", protect, getQuizHistory);

module.exports = router;
