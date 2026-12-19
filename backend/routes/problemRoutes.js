
const express = require("express");
const router = express.Router();

const {
  generateProblem,
  submitProblem,
  runProblem,
} = require("../controller/problemController");

router.post("/generate", generateProblem);
router.post("/run", runProblem);
router.post("/submit", submitProblem);

module.exports = router;
