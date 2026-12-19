
const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  analyzeResume,
  saveResumeAnalysis,
  getResumeHistory,
  matchResumeToJob,
} = require("../controller/resumeController");

const { protect } = require("../middleware/authMiddleware");

// PDF upload configuration
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "application/pdf" ||
    file.originalname.toLowerCase().endsWith(".pdf")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are supported."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// Analyze resume
router.post(
  "/analyze",
  protect,
  upload.single("resume"),
  analyzeResume
);

// Save resume analysis
router.post(
  "/save",
  protect,
  saveResumeAnalysis
);

// Get resume history
router.get(
  "/history",
  protect,
  getResumeHistory
);

// Match resume with job description
router.post(
  "/match",
  protect,
  upload.single("resume"),
  matchResumeToJob
);

module.exports = router;
