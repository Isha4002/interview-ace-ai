
const model = require("../config/gemini");
const User = require("../models/User");

const parseGeminiJSON = (text) => {
  const cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
};


const generateWithRetry = async (prompt, retries = 3) => {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await model.generateContent(prompt);
    } catch (error) {
      const isTemporary =
        error.message.includes("503") ||
        error.message.includes("429");

      if (!isTemporary || attempt === retries - 1) {
        throw error;
      }

      const delay = 2000 * Math.pow(2, attempt);

      console.log(`Gemini busy. Retrying in ${delay / 1000}s...`);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
};


const generateInterview = async (req, res) => {
  try {
    const { role, level = "Beginner" } = req.body;

    if (!role) {
      return res.status(400).json({
        success: false,
        message: "Role is required",
      });
    }

    const prompt = `
Generate exactly 5 technical interview questions.

Role: ${role}
Level: ${level}

Return only JSON:
{
  "questions": [
    "Question 1",
    "Question 2",
    "Question 3",
    "Question 4",
    "Question 5"
  ]
}
`;

    const result = await generateWithRetry(prompt);
    const data = parseGeminiJSON(result.response.text());

    if (!Array.isArray(data.questions) || data.questions.length !== 5) {
      throw new Error("Invalid questions returned by AI");
    }

    res.json({ success: true, questions: data.questions });
  } catch (error) {
    console.error("Generate interview:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not generate questions",
    });
  }
};

const evaluateAnswer = async (req, res) => {
  try {
    const { role, question, answer } = req.body;

    if (!role || !question || !answer?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Role, question and answer are required",
      });
    }

    const prompt = `
Evaluate this interview answer fairly.

Role: ${role}
Question: ${question}
Answer: ${answer}

Return only JSON:
{
  "score": 7,
  "maxScore": 10,
  "strengths": ["Good point"],
  "improvements": ["Explain with an example"],
  "feedback": "Constructive feedback"
}

Score must be between 0 and 10.
`;

    const result = await model.generateContent(prompt);
    const evaluation = parseGeminiJSON(result.response.text());

    if (
      typeof evaluation.score !== "number" ||
      evaluation.score < 0 ||
      evaluation.score > 10
    ) {
      throw new Error("Invalid evaluation score");
    }

    res.json({ success: true, evaluation });
  } catch (error) {
    console.error("Evaluate answer:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not evaluate answer",
    });
  }
};

const completeInterview = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { mockInterviews: 1 } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      mockInterviews: user.mockInterviews,
    });
  } catch (error) {
    console.error("Complete interview:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not save interview",
    });
  }
};

module.exports = {
  generateInterview,
  evaluateAnswer,
  completeInterview,
};
