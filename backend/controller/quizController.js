
const User = require("../models/User");
const QuizSession = require("../models/QuizSession");
const model = require("../config/gemini");
const crypto = require("crypto");

const fallbackQuizQuestions = [
  {
    question: "Which data structure follows the LIFO principle?",
    options: { A: "Queue", B: "Stack", C: "Linked List", D: "Tree" },
    answer: "B",
    explanation: "A stack follows Last In, First Out (LIFO).",
    type: "Conceptual",
  },
  {
    question: "Which HTTP method is commonly used to retrieve data?",
    options: { A: "POST", B: "DELETE", C: "GET", D: "PATCH" },
    answer: "C",
    explanation: "GET requests retrieve a representation of a resource.",
    type: "Conceptual",
  },
  {
    question: "What is the average time complexity of searching in a hash table?",
    options: { A: "O(1)", B: "O(log n)", C: "O(n)", D: "O(n log n)" },
    answer: "A",
    explanation: "Hash tables provide average-case constant-time lookup.",
    type: "Conceptual",
  },
  {
    question: "Which SQL clause filters grouped records?",
    options: { A: "WHERE", B: "ORDER BY", C: "HAVING", D: "LIMIT" },
    answer: "C",
    explanation: "HAVING filters groups after GROUP BY is applied.",
    type: "Conceptual",
  },
  {
    question: "Which JavaScript method converts JSON text into a value?",
    options: {
      A: "JSON.stringify()",
      B: "JSON.parse()",
      C: "JSON.object()",
      D: "JSON.convert()",
    },
    answer: "B",
    explanation: "JSON.parse() parses a JSON string into a JavaScript value.",
    type: "Conceptual",
  },
  {
    question: "Which protocol provides encrypted communication for websites?",
    options: { A: "HTTP", B: "FTP", C: "HTTPS", D: "SMTP" },
    answer: "C",
    explanation: "HTTPS uses TLS to encrypt communication.",
    type: "Conceptual",
  },
  {
    question: "What does a primary key guarantee in a relational table?",
    options: {
      A: "Duplicate values",
      B: "Unique row identification",
      C: "Sorted rows",
      D: "Encrypted values",
    },
    answer: "B",
    explanation: "A primary key uniquely identifies each row.",
    type: "Conceptual",
  },
  {
    question: "Which traversal visits the left subtree, root, then right subtree?",
    options: {
      A: "Preorder",
      B: "Postorder",
      C: "Inorder",
      D: "Level order",
    },
    answer: "C",
    explanation: "Inorder traversal visits left, root, and then right.",
    type: "Conceptual",
  },
  {
    question: "Which Git command creates a new branch?",
    options: {
      A: "git status",
      B: "git branch",
      C: "git clone",
      D: "git push",
    },
    answer: "B",
    explanation: "git branch followed by a branch name creates a branch.",
    type: "Conceptual",
  },
  {
    question: "Which operating-system component decides which process gets CPU time?",
    options: {
      A: "Scheduler",
      B: "Compiler",
      C: "Loader",
      D: "Linker",
    },
    answer: "A",
    explanation: "The CPU scheduler selects a ready process to run.",
    type: "Conceptual",
  },
];

// Generate AI-powered questions, with built-in fallback
const generateQuiz = async (req, res) => {
  try {
    const {
      subject,
      difficulty = "Medium",
      questionCount = 10,
      questionType = "Mixed",
    } = req.body;

    if (!subject || !subject.trim()) {
      return res.status(400).json({ message: "Subject is required." });
    }

    const allowedDifficulties = ["Easy", "Medium", "Hard"];
    const allowedCounts = [5, 10, 15, 20, 30];

    if (!allowedDifficulties.includes(difficulty)) {
      return res.status(400).json({ message: "Invalid difficulty." });
    }

    if (!allowedCounts.includes(Number(questionCount))) {
      return res.status(400).json({ message: "Invalid question count." });
    }

    const prompt = `
Generate ${questionCount} unique multiple-choice interview questions.

Subject: ${subject}
Difficulty: ${difficulty}
Question type: ${questionType}

Requirements:
- Include conceptual, output-based, scenario-based and coding-logic questions where relevant.
- Every question must have exactly four options.
- Options must be labelled A, B, C and D.
- Only one option must be correct.
- Include a clear explanation of the correct answer.
- Avoid duplicate questions.
- Return ONLY valid JSON. Do not use Markdown fences.

Use this exact JSON structure:
{
  "questions": [
    {
      "question": "Question text",
      "options": {
        "A": "Option A",
        "B": "Option B",
        "C": "Option C",
        "D": "Option D"
      },
      "answer": "A",
      "explanation": "Explanation of the correct answer",
      "type": "Conceptual"
    }
  ]
}
`;

    let questions;
    let usedFallback = false;

    try {
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();

      const cleanedText = responseText
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(cleanedText);
      questions = parsed.questions;

      if (
        !Array.isArray(questions) ||
        questions.length !== Number(questionCount)
      ) {
        throw new Error("AI returned an invalid question set.");
      }
    } catch (aiError) {
      console.warn(
        "Gemini quiz generation unavailable; using built-in questions:",
        aiError.message
      );

      usedFallback = true;

      questions = Array.from(
        { length: Number(questionCount) },
        (_, index) => ({
          ...fallbackQuizQuestions[
            index % fallbackQuizQuestions.length
          ],
        })
      );
    }

    const validQuestions = questions.every((q) => {
      return (
        typeof q.question === "string" &&
        q.question.trim() &&
        q.options &&
        ["A", "B", "C", "D"].every(
          (key) => typeof q.options[key] === "string"
        ) &&
        ["A", "B", "C", "D"].includes(q.answer) &&
        typeof q.explanation === "string" &&
        q.explanation.trim()
      );
    });

    if (!validQuestions) {
      return res.status(502).json({
        message: "Generated invalid question data. Please try again.",
      });
    }

    const session = await QuizSession.create({
      user: req.user._id,
      quizId: crypto.randomUUID(),
      quizTitle: `${subject} - ${difficulty} Quiz`,
      subject,
      difficulty,
      questionCount: Number(questionCount),
      questions,
      responses: [],
      status: "in-progress",
    });

    // Do not reveal correct answers before submission.
    const publicQuestions = questions.map((q, index) => ({
      questionIndex: index,
      question: q.question,
      options: q.options,
      type: q.type || "General",
    }));

    return res.status(201).json({
      message: "Quiz generated successfully.",
      sessionId: session._id,
      quizTitle: session.quizTitle,
      subject,
      difficulty,
      questions: publicQuestions,
      usedFallback,
      notice: usedFallback
        ? "Gemini is unavailable. This quiz uses built-in practice questions."
        : "",
    });
  } catch (error) {
    console.error("Generate quiz error:", error);

    return res.status(500).json({
      message: "Unable to generate quiz. Please try again.",
    });
  }
};

// Submit an answer and immediately receive its explanation
const submitAnswer = async (req, res) => {
  try {
    const { sessionId, questionIndex, selectedOption } = req.body;

    if (
      !sessionId ||
      !Number.isInteger(questionIndex) ||
      !["A", "B", "C", "D"].includes(selectedOption)
    ) {
      return res.status(400).json({
        message: "Invalid answer submission.",
      });
    }

    const session = await QuizSession.findOne({
      _id: sessionId,
      user: req.user._id,
      status: "in-progress",
    });

    if (!session) {
      return res.status(404).json({
        message: "Quiz session not found or already completed.",
      });
    }

    const question = session.questions[questionIndex];

    if (!question) {
      return res.status(400).json({
        message: "Invalid question number.",
      });
    }

    const alreadyAnswered = session.responses.some(
      (response) => response.questionIndex === questionIndex
    );

    if (alreadyAnswered) {
      return res.status(409).json({
        message: "This question has already been answered.",
      });
    }

    const isCorrect = question.answer === selectedOption;

    session.responses.push({
      questionIndex,
      selectedOption,
      isCorrect,
      answeredAt: new Date(),
    });

    await session.save();

    return res.status(200).json({
      isCorrect,
      correctAnswer: question.answer,
      explanation: question.explanation,
    });
  } catch (error) {
    console.error("Submit answer error:", error);

    return res.status(500).json({
      message: "Unable to submit answer.",
    });
  }
};

// Finish quiz and calculate the result on the backend
const finishQuiz = async (req, res) => {
  try {
    const { sessionId } = req.body;

    const session = await QuizSession.findOne({
      _id: sessionId,
      user: req.user._id,
      status: "in-progress",
    });

    if (!session) {
      return res.status(404).json({
        message: "Quiz session not found or already completed.",
      });
    }

    const totalQuestions = session.questions.length;
    const correctAnswers = session.responses.filter(
      (r) => r.isCorrect
    ).length;

    const incorrectAnswers = session.responses.filter(
      (r) => !r.isCorrect
    ).length;

    const unanswered = totalQuestions - session.responses.length;

    const percentage = Math.round(
      (correctAnswers / totalQuestions) * 100
    );

    session.status = "completed";
    session.score = correctAnswers;
    session.percentage = percentage;
    session.completedAt = new Date();

    await session.save();

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.quizHistory.push({
      quizId: session.quizId,
      quizTitle: session.quizTitle,
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      unanswered,
      score: correctAnswers,
      percentage,
      completedAt: new Date(),
    });

    user.quizzesTaken += 1;
    await user.save();

    const review = session.questions.map((q, index) => {
      const response = session.responses.find(
        (r) => r.questionIndex === index
      );

      return {
        question: q.question,
        options: q.options,
        correctAnswer: q.answer,
        selectedOption: response?.selectedOption || null,
        isCorrect: response?.isCorrect || false,
        explanation: q.explanation,
      };
    });

    return res.status(200).json({
      message: "Quiz completed successfully.",
      result: {
        totalQuestions,
        correctAnswers,
        incorrectAnswers,
        unanswered,
        score: correctAnswers,
        percentage,
      },
      review,
    });
  } catch (error) {
    console.error("Finish quiz error:", error);

    return res.status(500).json({
      message: "Unable to finish quiz.",
    });
  }
};

// Existing save functionality retained for compatibility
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
      return res.status(404).json({ message: "User not found." });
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
    });
  } catch (error) {
    console.error("Save quiz result error:", error);

    return res.status(500).json({
      message: "Failed to save quiz result.",
    });
  }
};

// Get quiz history
const getQuizHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      "quizHistory quizzesTaken"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found." });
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
  generateQuiz,
  submitAnswer,
  finishQuiz,
  saveQuizResult,
  getQuizHistory,
};
