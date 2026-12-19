
const express = require("express");
const router = express.Router();

const controller = require("../controller/interviewController");
const middleware = require("../middleware/authMiddleware");

console.log("Interview controller:", Object.keys(controller));
console.log("Auth middleware:", Object.keys(middleware));

const { protect } = middleware;

router.post("/generate", protect, controller.generateInterview);
router.post("/evaluate", protect, controller.evaluateAnswer);
router.post("/complete", protect, controller.completeInterview);

module.exports = router;
