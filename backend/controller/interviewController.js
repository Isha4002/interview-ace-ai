
const model = require("../config/gemini");
const User = require("../models/User");

const fallbackQuestions = {
  "Frontend Developer": [
    "What is the difference between HTML, CSS and JavaScript?",
    "Explain the Virtual DOM in React.",
    "What are React hooks? Explain useState and useEffect.",
    "What is the difference between let, const and var?",
    "How do you improve React application performance?",
  ],
  "Backend Developer": [
    "What is a REST API? Explain its HTTP methods.",
    "What is middleware in Node.js and Express?",
    "Explain SQL vs NoSQL databases.",
    "How does JWT authentication work?",
    "How do you handle errors in Express?",
  ],
  "Full Stack Developer": [
    "Explain the architecture of a MERN stack application.",
    "How does React communicate with an Express backend?",
    "What is authentication versus authorization?",
    "How do you manage state in React?",
    "How would you deploy a full-stack application?",
  ],
  "Data Scientist": [
    "Explain supervised and unsupervised learning.",
    "What is overfitting and how can you prevent it?",
    "Explain classification versus regression.",
    "How does a decision tree work?",
    "What is feature engineering?",
  ],
};

const parseGeminiJSON = (text) => {
  const cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
};

const generateWithRetry = async (prompt, retries = 2) => {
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

      const delay = 1500 * Math.pow(2, attempt);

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

    try {
      const result = await generateWithRetry(prompt);
      const data = parseGeminiJSON(result.response.text());

      if (
        !Array.isArray(data.questions) ||
        data.questions.length !== 5 ||
        !data.questions.every((q) => typeof q === "string")
      ) {
        throw new Error("Invalid questions returned by AI");
      }

      return res.json({
        success: true,
        questions: data.questions,
        usedFallback: false,
      });
    } catch (aiError) {
      console.error("Gemini interview generation unavailable:", aiError.message);

      const questions =
        fallbackQuestions[role] ||
        fallbackQuestions["Frontend Developer"];

      return res.json({
        success: true,
        questions,
        usedFallback: true,
        notice:
          "Gemini is unavailable. These are predefined interview questions.",
      });
    }
  } catch (error) {
    console.error("Generate interview:", error.message);

    return res.status(500).json({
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

    try {
      const result = await model.generateContent(prompt);
      const evaluation = parseGeminiJSON(result.response.text());

      if (
        typeof evaluation.score !== "number" ||
        evaluation.score < 0 ||
        evaluation.score > 10
      ) {
        throw new Error("Invalid evaluation score");
      }

      return res.json({
        success: true,
        evaluation,
        usedFallback: false,
      });
    } catch (aiError) {
      console.error("Gemini evaluation unavailable:", aiError.message);

      const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;

      let score = 0;

      if (wordCount >= 10) score = 4;
      if (wordCount >= 25) score = 6;
      if (wordCount >= 50) score = 8;
      if (wordCount >= 100) score = 9;

      return res.json({
        success: true,
        usedFallback: true,
        evaluation: {
          score,
          maxScore: 10,
          strengths: [
            wordCount >= 25
              ? "You provided a reasonably detailed response."
              : "You attempted the interview question.",
          ],
          improvements: [
            "Explain the technical concept in more detail.",
            "Include a practical example.",
          ],
          feedback:
            `Your answer contains ${wordCount} words. ` +
            "This fallback checks answer length only and does not assess technical correctness.",
        },
      });
    }
  } catch (error) {
    console.error("Evaluate answer:", error.message);

    return res.status(500).json({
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

    return res.json({
      success: true,
      mockInterviews: user.mockInterviews,
    });
  } catch (error) {
    console.error("Complete interview:", error.message);

    return res.status(500).json({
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
