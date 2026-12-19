
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../api/api";

import {
  FaRobot,
  FaCode,
  FaClock,
  FaCheckCircle,
  FaArrowRight,
  FaArrowLeft,
  FaLightbulb,
  FaTrophy,
  FaChartLine,
  FaSignOutAlt,
  FaSpinner,
  FaStar,
  FaClipboardCheck,
  FaExclamationTriangle,
  FaRedo,
} from "react-icons/fa";

// Fallback questions for when Gemini quota is unavailable
const fallbackQuestions = {
  "Frontend Developer": [
    "What is the difference between HTML, CSS and JavaScript?",
    "Explain the Virtual DOM in React and how it improves performance.",
    "What are React hooks? Explain useState and useEffect.",
    "What is the difference between let, const and var in JavaScript?",
    "How do you improve the performance of a React application?",
  ],
  "Backend Developer": [
    "What is REST API and explain its main HTTP methods.",
    "What is middleware in Node.js and Express?",
    "Explain the difference between SQL and NoSQL databases.",
    "What is JWT authentication and how does it work?",
    "How do you handle errors in an Express application?",
  ],
  "Full Stack Developer": [
    "Explain the architecture of a MERN stack application.",
    "How does React communicate with an Express backend?",
    "What is the difference between authentication and authorization?",
    "How do you manage state in a React application?",
    "Explain how you would deploy a full-stack application.",
  ],
  "Data Scientist": [
    "What is the difference between supervised and unsupervised learning?",
    "Explain overfitting and how you can prevent it.",
    "What is the difference between classification and regression?",
    "Explain how a decision tree works.",
    "What is feature engineering and why is it important?",
  ],
};

// Local evaluation when Gemini is unavailable.
// This is a heuristic fallback, not an AI assessment.
const evaluateLocally = (answer) => {
  const words = answer.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  let score = 0;

  if (wordCount >= 10) score = 4;
  if (wordCount >= 25) score = 6;
  if (wordCount >= 50) score = 8;
  if (wordCount >= 100) score = 9;

  return {
    score,
    maxScore: 10,
    strengths:
      wordCount >= 25
        ? ["You provided a reasonably detailed response."]
        : ["You attempted the interview question."],
    improvements:
      wordCount < 25
        ? [
            "Explain the concept in more detail.",
            "Include a practical example.",
          ]
        : [
            "Include more technical details.",
            "Structure your answer with clear examples.",
          ],
    feedback:
      `Your response contains ${wordCount} words. ` +
      "This fallback checks answer length only; it does not assess technical correctness. " +
      "Try explaining the concept, its working and a practical example.",
  };
};

function InterviewSession() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = location.state?.role || "Frontend Developer";

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const [fallbackEvaluation, setFallbackEvaluation] = useState(false);

  // Generate questions
  useEffect(() => {
    let active = true;

    const fetchQuestions = async () => {
      try {
        const response = await API.post("/interview/generate", {
          role,
          level: "Intermediate",
        });

        if (
          !Array.isArray(response.data.questions) ||
          response.data.questions.length === 0
        ) {
          throw new Error("Invalid question response.");
        }

        if (active) {
          setQuestions(response.data.questions);
        }
      } catch (err) {
        console.error("Interview generation failed:", err);

        if (active) {
          const questionsForRole =
            fallbackQuestions[role] ||
            fallbackQuestions["Frontend Developer"];

          setQuestions(questionsForRole);
          setUsingFallback(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchQuestions();

    return () => {
      active = false;
    };
  }, [role]);

  // Submit answer
  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError("Please enter your answer first.");
      return;
    }

    setError("");
    setEvaluating(true);

    let evaluation;

    try {
      const response = await API.post("/interview/evaluate", {
        role,
        question: questions[currentQuestion],
        answer,
      });

      evaluation = response.data.evaluation;
    } catch (err) {
      console.error("AI evaluation unavailable:", err);

      evaluation = evaluateLocally(answer);
      setFallbackEvaluation(true);
    }

    const updatedEvaluations = [
      ...evaluations,
      {
        question: questions[currentQuestion],
        answer,
        ...evaluation,
      },
    ];

    setEvaluations(updatedEvaluations);
    setAnswer("");

    if (currentQuestion === questions.length - 1) {
      try {
        await API.post("/interview/complete");
      } catch (err) {
        console.error("Could not update interview counter:", err);
        setError(
          "Interview completed, but the progress counter could not be updated. Please check your connection."
        );
      }

      setCompleted(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }

    setEvaluating(false);
  };

  const finalScore = evaluations.length
    ? Math.round(
        (evaluations.reduce((total, item) => total + item.score, 0) /
          (evaluations.length * 10)) *
          100
      )
    : 0;

  const averageScore = evaluations.length
    ? (
        evaluations.reduce((total, item) => total + item.score, 0) /
        evaluations.length
      ).toFixed(1)
    : "0.0";

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F7FC] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
          <div className="w-20 h-20 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-6">
            <FaRobot className="text-4xl animate-pulse" />
          </div>

          <FaSpinner className="animate-spin text-purple-600 text-2xl mx-auto mb-4" />

          <h2 className="text-2xl font-bold text-gray-900">
            Preparing Your Interview
          </h2>

          <p className="text-gray-500 mt-3">
            Generating questions for your {role} interview. This may take a
            moment.
          </p>
        </div>
      </div>
    );
  }

  // Completed Interview Screen
  if (completed) {
    return (
      <div className="min-h-screen bg-[#F7F7FC] flex items-center justify-center p-5 sm:p-8">
        <div className="bg-white max-w-3xl w-full rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

          <div className="bg-gradient-to-r from-[#5427C8] to-[#8870F0] text-white text-center p-9">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-5">
              <FaTrophy className="text-4xl text-yellow-300" />
            </div>

            <p className="text-purple-100 font-semibold text-sm tracking-widest">
              INTERVIEW COMPLETED
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold mt-3">
              Great Work! 🎉
            </h1>

            <p className="text-purple-100 mt-2">
              You have completed your {role} mock interview.
            </p>
          </div>

          <div className="p-6 sm:p-9">

            <div className="grid sm:grid-cols-3 gap-4 mb-8">

              <div className="bg-purple-50 rounded-2xl p-5 text-center">
                <FaChartLine className="text-purple-600 text-2xl mx-auto mb-3" />

                <h2 className="text-3xl font-bold text-purple-700">
                  {finalScore}%
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Overall Score
                </p>
              </div>

              <div className="bg-blue-50 rounded-2xl p-5 text-center">
                <FaStar className="text-blue-600 text-2xl mx-auto mb-3" />

                <h2 className="text-3xl font-bold text-blue-700">
                  {averageScore}/10
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Average Rating
                </p>
              </div>

              <div className="bg-green-50 rounded-2xl p-5 text-center">
                <FaClipboardCheck className="text-green-600 text-2xl mx-auto mb-3" />

                <h2 className="text-3xl font-bold text-green-700">
                  {evaluations.length}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Questions Attempted
                </p>
              </div>

            </div>

            {usingFallback && (
              <div className="bg-orange-50 border border-orange-200 text-orange-700 rounded-xl p-4 mb-4 flex gap-3 items-start">
                <FaExclamationTriangle className="mt-1 shrink-0" />

                <p className="text-sm">
                  Predefined questions were used because AI question
                  generation was unavailable.
                </p>
              </div>
            )}

            {fallbackEvaluation && (
              <div className="bg-orange-50 border border-orange-200 text-orange-700 rounded-xl p-4 mb-6 flex gap-3 items-start">
                <FaExclamationTriangle className="mt-1 shrink-0" />

                <p className="text-sm">
                  Some evaluations used basic fallback scoring rather than AI
                  assessment. Fallback scores are based on answer length, not
                  technical correctness.
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
                {error}
              </div>
            )}

            <div className="mb-5">
              <h2 className="text-xl font-bold text-gray-900">
                Your Interview Feedback
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Review your answers and identify areas to improve.
              </p>
            </div>

            <div className="space-y-5">
              {evaluations.map((item, index) => (
                <div
                  key={index}
                  className="border border-gray-100 rounded-2xl p-5 bg-gray-50/70"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-bold text-gray-800 flex-1">
                      <span className="text-purple-600 mr-2">
                        Q{index + 1}.
                      </span>
                      {item.question}
                    </h3>

                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold">
                      {item.score}/10
                    </span>
                  </div>

                  <div className="mt-4 bg-white rounded-xl p-4">
                    <p className="text-xs text-gray-400 font-bold mb-2 uppercase tracking-wide">
                      Your Answer
                    </p>

                    <p className="text-gray-700 text-sm leading-7 whitespace-pre-wrap">
                      {item.answer}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-bold text-gray-800 mb-2">
                      Feedback
                    </p>

                    <p className="text-sm text-gray-600 leading-7">
                      {item.feedback}
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mt-5">

                    <div className="bg-green-50 rounded-xl p-4">
                      <p className="font-bold text-green-700 text-sm flex items-center gap-2 mb-3">
                        <FaCheckCircle />
                        Strengths
                      </p>

                      <ul className="space-y-2 text-sm text-gray-600">
                        {item.strengths?.map((point, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-green-600">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-orange-50 rounded-xl p-4">
                      <p className="font-bold text-orange-700 text-sm flex items-center gap-2 mb-3">
                        <FaLightbulb />
                        Areas to Improve
                      </p>

                      <ul className="space-y-2 text-sm text-gray-600">
                        {item.improvements?.map((point, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-orange-600">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button
                onClick={() => navigate("/mock-interviews")}
                className="flex-1 flex items-center justify-center gap-2 bg-purple-600 text-white py-3.5 rounded-xl font-semibold hover:bg-purple-700 transition"
              >
                Back to Interviews
                <FaArrowRight />
              </button>

              <button
                onClick={() => navigate("/dashboard")}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-200 transition"
              >
                Go to Dashboard
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  // Active Interview Screen
  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen p-5 sm:p-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <div className="flex items-center gap-2 text-purple-600 text-sm font-semibold mb-2">
              <FaRobot />
              MOCK INTERVIEW SESSION
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              {role} Interview
            </h1>

            <p className="text-gray-500 mt-2">
              Answer each question and receive personalized feedback.
            </p>
          </div>

          <button
            onClick={() => navigate("/mock-interviews")}
            disabled={evaluating}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold hover:border-red-200 hover:text-red-600 transition disabled:opacity-50"
          >
            <FaSignOutAlt />
            End Interview
          </button>

        </div>

        {/* Fallback Notice */}
        {usingFallback && (
          <div className="bg-orange-50 border border-orange-200 text-orange-700 rounded-2xl p-4 mb-6 flex gap-3 items-start">
            <FaExclamationTriangle className="mt-1 shrink-0" />

            <div>
              <p className="font-bold text-sm">
                AI question generation unavailable
              </p>

              <p className="text-sm mt-1">
                You're using predefined practice questions for this session.
              </p>
            </div>
          </div>
        )}

        {/* Progress Card */}
        <section className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-6">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">

            <div>
              <p className="text-sm text-gray-500">
                Interview Progress
              </p>

              <h2 className="text-xl font-bold text-gray-900 mt-1">
                Question {currentQuestion + 1} of {questions.length}
              </h2>
            </div>

            <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-bold text-sm">
              {Math.round(progress)}% Completed
            </span>

          </div>

          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-5 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <FaClipboardCheck className="text-purple-500" />
              {evaluations.length} Answered
            </span>

            <span className="flex items-center gap-2">
              <FaClock className="text-blue-500" />
              Intermediate Level
            </span>

            <span className="flex items-center gap-2">
              <FaCode className="text-indigo-500" />
              {role}
            </span>
          </div>

        </section>

        {/* Question and Answer */}
        <section className="grid xl:grid-cols-2 gap-6">

          {/* Question Panel */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="bg-gradient-to-r from-[#5427C8] to-[#8870F0] p-6 text-white">
              <div className="flex items-center gap-2 text-purple-100 text-sm font-semibold">
                <FaRobot />
                INTERVIEWER
              </div>

              <h2 className="text-2xl font-bold mt-3">
                Your Question
              </h2>

              <p className="text-purple-100 text-sm mt-1">
                Read carefully before answering.
              </p>
            </div>

            <div className="p-7 min-h-[280px] flex flex-col justify-center">
              <span className="text-xs font-bold tracking-widest text-purple-600 mb-4">
                QUESTION {currentQuestion + 1}
              </span>

              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 leading-relaxed">
                {questions[currentQuestion]}
              </h3>

              <div className="mt-7 bg-purple-50 border border-purple-100 rounded-xl p-4 flex gap-3">
                <FaLightbulb className="text-purple-600 text-xl shrink-0 mt-1" />

                <p className="text-sm text-purple-800 leading-6">
                  Tip: Explain the concept clearly, describe how it works, and
                  include a practical example wherever possible.
                </p>
              </div>
            </div>
          </div>

          {/* Answer Panel */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Your Answer
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Write your response below.
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg">
                <FaCode />
              </div>
            </div>

            <textarea
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                if (error) setError("");
              }}
              placeholder="Start typing your answer here...

Explain the concept, how it works, and give a practical example."
              className="w-full min-h-[280px] border border-gray-200 bg-gray-50 rounded-xl p-5 text-gray-800 leading-7 resize-y outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition placeholder:text-gray-400"
            />

            <div className="flex items-center justify-between text-xs text-gray-400 mt-3">
              <span>
                {answer.trim()
                  ? answer.trim().split(/\s+/).filter(Boolean).length
                  : 0}{" "}
                words
              </span>

              <span>Be clear and structured</span>
            </div>

            {error && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={submitAnswer}
              disabled={evaluating || !answer.trim()}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 transition shadow-lg shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {evaluating ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Evaluating Your Answer...
                </>
              ) : currentQuestion === questions.length - 1 ? (
                <>
                  Finish Interview
                  <FaCheckCircle />
                </>
              ) : (
                <>
                  Submit Answer & Next
                  <FaArrowRight />
                </>
              )}
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">
              Your answer will be evaluated before moving to the next question.
            </p>

          </div>

        </section>

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mt-8 pb-4">
          <FaRobot className="text-purple-400" />
          InterviewAce AI · Practice. Improve. Succeed.
        </div>

      </main>
    </div>
  );
}

export default InterviewSession;
