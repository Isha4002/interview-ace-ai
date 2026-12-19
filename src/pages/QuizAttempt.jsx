
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../api/api";

function QuizAttempt() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    sessionId,
    title,
    subject,
    difficulty,
    questions = [],
    usedFallback = false,
    fallbackNotice = "",
  } = location.state || {};

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const [completed, setCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [submitting, setSubmitting] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [result, setResult] = useState(null);
  const [review, setReview] = useState([]);
  const [error, setError] = useState("");

  const finishingRef = useRef(false);

  const handleFinishQuiz = async () => {
    if (finishingRef.current || completed) return;

    finishingRef.current = true;
    setFinishing(true);
    setError("");

    try {
      const response = await API.post("/quiz/finish", {
        sessionId,
      });

      setResult(response.data.result);
      setReview(response.data.review);
      setCompleted(true);
    } catch (err) {
      console.error("Quiz completion error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to finish quiz. Please try again."
      );

      finishingRef.current = false;
    } finally {
      setFinishing(false);
    }
  };

  // Quiz timer
  useEffect(() => {
    if (completed || !sessionId) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [completed, sessionId]);

  // Automatically finish when time runs out
  useEffect(() => {
    if (timeLeft === 0 && !completed) {
      handleFinishQuiz();
    }
  }, [timeLeft, completed]);

  // Redirect if quiz data is missing
  if (!sessionId || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7FC] px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center border border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-3xl mx-auto mb-5">
            !
          </div>

          <h2 className="text-2xl font-bold text-gray-900">
            Quiz not found
          </h2>

          <p className="text-gray-500 mt-3 leading-relaxed">
            Your quiz session could not be found. Please generate a new quiz
            to continue.
          </p>

          <button
            onClick={() => navigate("/quiz")}
            className="mt-7 w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 rounded-xl transition"
          >
            Back to Quizzes
          </button>
        </div>
      </div>
    );
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const selected = answers[currentQuestion] || "";
  const currentFeedback = feedback[currentQuestion];
  const isSubmitted = Boolean(currentFeedback);

  const attempted = Object.keys(feedback).length;
  const correctAnswers = Object.values(feedback).filter(
    (item) => item.isCorrect
  ).length;

  const handleSelect = (optionKey) => {
    if (isSubmitted || submitting || finishing) return;

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: optionKey,
    }));
  };

  // Submit answer to backend
  const handleSubmitAnswer = async () => {
    if (!selected || isSubmitted || submitting) return;

    try {
      setSubmitting(true);
      setError("");

      const response = await API.post("/quiz/answer", {
        sessionId,
        questionIndex: currentQuestion,
        selectedOption: selected,
      });

      setFeedback((prev) => ({
        ...prev,
        [currentQuestion]: response.data,
      }));
    } catch (err) {
      console.error("Answer submission error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to submit your answer. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      handleFinishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // Completed quiz screen
  if (completed && result) {
    const percentage = Number(result.percentage) || 0;

    const scoreColor =
      percentage >= 75
        ? "text-green-600"
        : percentage >= 45
        ? "text-amber-600"
        : "text-red-500";

    const scoreMessage =
      percentage >= 85
        ? "Excellent performance!"
        : percentage >= 70
        ? "Great work!"
        : percentage >= 50
        ? "Good effort. Keep improving!"
        : "Keep practising. You will get better!";

    return (
      <div className="min-h-screen bg-[#F7F7FC]">
        <Sidebar />

        <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-9">
          <div className="max-w-5xl mx-auto">

            {/* Completion Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#4F35B8] via-[#6849D8] to-[#8B5CF6] rounded-[28px] p-7 sm:p-10 text-white shadow-xl">
              <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full bg-white/10" />
              <div className="absolute right-28 -bottom-28 w-64 h-64 rounded-full bg-white/10" />

              <div className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-3xl mx-auto mb-5">
                  ✓
                </div>

                <p className="text-purple-100 text-sm font-semibold uppercase tracking-[0.2em]">
                  Assessment completed
                </p>

                <h1 className="text-3xl sm:text-4xl font-bold mt-3">
                  Quiz Completed!
                </h1>

                <p className="text-purple-100 mt-3">
                  {scoreMessage}
                </p>

                <div className="mt-8">
                  <p className="text-purple-100 text-sm">{title}</p>
                  <p className="text-white/75 text-sm mt-1">
                    {subject} · {difficulty}
                  </p>
                </div>
              </div>
            </div>

            {/* Score Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-7">

              <div className="md:col-span-1 bg-white rounded-3xl border border-gray-100 shadow-sm p-7 flex flex-col items-center justify-center">
                <p className="text-sm font-semibold text-gray-500">
                  Your Score
                </p>

                <div className="relative w-40 h-40 mt-5">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
                    <circle
                      cx="80"
                      cy="80"
                      r="68"
                      stroke="#F0EDFA"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="68"
                      stroke="#7655DC"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(percentage / 100) * 427} 427`}
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-4xl font-extrabold ${scoreColor}`}>
                      {percentage}%
                    </span>
                    <span className="text-xs text-gray-400 mt-1">
                      Accuracy
                    </span>
                  </div>
                </div>

                <p className="text-gray-500 text-sm mt-4">
                  {result.score} out of {result.totalQuestions} correct
                </p>
              </div>

              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-green-50 rounded-3xl border border-green-100 p-6 flex flex-col justify-center">
                  <div className="w-11 h-11 rounded-xl bg-green-100 text-green-700 flex items-center justify-center text-xl font-bold">
                    ✓
                  </div>
                  <p className="text-sm text-green-700 mt-5">
                    Correct Answers
                  </p>
                  <h2 className="text-3xl font-bold text-green-700 mt-1">
                    {result.correctAnswers}
                  </h2>
                </div>

                <div className="bg-red-50 rounded-3xl border border-red-100 p-6 flex flex-col justify-center">
                  <div className="w-11 h-11 rounded-xl bg-red-100 text-red-700 flex items-center justify-center text-xl font-bold">
                    ✕
                  </div>
                  <p className="text-sm text-red-700 mt-5">
                    Incorrect Answers
                  </p>
                  <h2 className="text-3xl font-bold text-red-700 mt-1">
                    {result.incorrectAnswers}
                  </h2>
                </div>

                <div className="bg-blue-50 rounded-3xl border border-blue-100 p-6 flex flex-col justify-center">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
                    –
                  </div>
                  <p className="text-sm text-blue-700 mt-5">
                    Unanswered
                  </p>
                  <h2 className="text-3xl font-bold text-blue-700 mt-1">
                    {result.unanswered}
                  </h2>
                </div>
              </div>
            </div>

            {/* Answer Review */}
            <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8 mt-7">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Answer Review
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Review your responses and understand the correct answers.
                  </p>
                </div>

                <span className="text-sm font-semibold text-purple-700 bg-purple-50 px-4 py-2 rounded-full w-fit">
                  {review.length} Questions
                </span>
              </div>

              <div className="space-y-5">
                {review.map((question, index) => (
                  <div
                    key={index}
                    className="border border-gray-100 rounded-2xl p-5 sm:p-6 hover:border-purple-200 transition"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        Question {index + 1}
                      </span>

                      <span
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                          question.isCorrect
                            ? "bg-green-50 text-green-700"
                            : question.selectedOption
                            ? "bg-red-50 text-red-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {question.isCorrect
                          ? "Correct"
                          : question.selectedOption
                          ? "Incorrect"
                          : "Not Attempted"}
                      </span>
                    </div>

                    <h3 className="font-semibold text-gray-900 text-base sm:text-lg leading-relaxed">
                      {question.question}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                          Your Answer
                        </p>
                        <p className="text-sm font-medium text-gray-800 mt-2">
                          {question.selectedOption
                            ? `${question.selectedOption}. ${question.options[question.selectedOption]}`
                            : "Not answered"}
                        </p>
                      </div>

                      <div className="bg-green-50 rounded-xl p-4">
                        <p className="text-xs text-green-700 font-semibold uppercase tracking-wide">
                          Correct Answer
                        </p>
                        <p className="text-sm font-semibold text-green-800 mt-2">
                          {question.correctAnswer}.{" "}
                          {question.options[question.correctAnswer]}
                        </p>
                      </div>
                    </div>

                    <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mt-4">
                      <p className="text-sm font-bold text-purple-800">
                        Explanation
                      </p>
                      <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <button
              onClick={() => navigate("/quiz")}
              className="w-full mt-7 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-purple-200 transition"
            >
              Back to Quizzes
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Active quiz screen
  const current = questions[currentQuestion];

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredProgress = (attempted / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-9">
        <div className="max-w-5xl mx-auto">

          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-purple-600 uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-purple-600" />
                Quiz in progress
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {title}
              </h1>

              <p className="text-gray-500 mt-2">
                {subject} <span className="mx-2">·</span> {difficulty}
              </p>
            </div>

            <div
              className={`flex items-center gap-3 px-5 py-3 rounded-2xl border shadow-sm w-fit ${
                timeLeft <= 60
                  ? "bg-red-50 border-red-200 text-red-600"
                  : "bg-white border-gray-100 text-gray-800"
              }`}
            >
              <span className="text-xl">⏱</span>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold opacity-70">
                  Time Remaining
                </p>
                <p className="text-xl font-bold tabular-nums">
                  {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                </p>
              </div>
            </div>
          </div>

          {/* Fallback Notice */}
          {usedFallback && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-2xl mb-6">
              <div className="flex items-start gap-3">
                <span className="text-xl">ⓘ</span>
                <div>
                  <p className="font-bold text-sm">
                    Built-in question bank
                  </p>
                  <p className="text-sm mt-1 text-amber-800 leading-relaxed">
                    {fallbackNotice ||
                      "These questions are from our built-in question bank because AI generation is temporarily unavailable."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Progress Overview */}
          <section className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-sm mb-6">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <p className="text-sm font-bold text-gray-900">
                  Your Progress
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Keep going, you're doing great!
                </p>
              </div>

              <span className="text-sm font-bold text-purple-700">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-violet-400 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex flex-wrap justify-between gap-3 mt-4 text-xs sm:text-sm">
              <p className="text-gray-500">
                Question{" "}
                <span className="font-bold text-gray-900">
                  {currentQuestion + 1}
                </span>{" "}
                of {questions.length}
              </p>

              <p className="text-gray-500">
                Answered{" "}
                <span className="font-bold text-gray-900">
                  {attempted}/{questions.length}
                </span>
              </p>

              <p className="text-green-600 font-semibold">
                {correctAnswers} Correct
              </p>
            </div>
          </section>

          {/* Question Navigation */}
          <section className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-sm mb-6">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
              Question Navigator
            </p>

            <div className="flex flex-wrap gap-2">
              {questions.map((_, index) => {
                const answered = Boolean(feedback[index]);
                const isCurrent = currentQuestion === index;
                const isCorrect = feedback[index]?.isCorrect;

                let classes =
                  "bg-gray-100 text-gray-500 border border-transparent";

                if (answered && isCorrect) {
                  classes = "bg-green-50 text-green-700 border border-green-200";
                } else if (answered && !isCorrect) {
                  classes = "bg-red-50 text-red-700 border border-red-200";
                }

                if (isCurrent) {
                  classes =
                    "bg-purple-600 text-white border border-purple-600 shadow-md shadow-purple-200";
                }

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentQuestion(index)}
                    disabled={submitting || finishing}
                    className={`w-10 h-10 rounded-xl text-sm font-bold transition ${classes} disabled:opacity-50`}
                    title={`Question ${index + 1}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 mt-5 text-xs text-gray-500">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                Current
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                Correct
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                Incorrect
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                Not answered
              </span>
            </div>
          </section>

          {/* Main Question */}
          <section className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-2 rounded-full">
                  Question {currentQuestion + 1}
                </span>

                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-2 rounded-full">
                  {current.type || "General"}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-relaxed">
                {current.question}
              </h2>

              <p className="text-sm text-gray-500 mt-3 mb-7">
                Select the most appropriate answer from the options below.
              </p>

              {/* Options */}
              <div className="space-y-3">
                {Object.entries(current.options).map(([key, value]) => {
                  const isCorrect =
                    currentFeedback?.correctAnswer === key;

                  const isWrongSelection =
                    isSubmitted && selected === key && !isCorrect;

                  let style =
                    selected === key
                      ? "border-purple-500 bg-purple-50 ring-2 ring-purple-100"
                      : "border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50";

                  if (isSubmitted && isCorrect) {
                    style =
                      "border-green-400 bg-green-50 ring-2 ring-green-100";
                  } else if (isWrongSelection) {
                    style =
                      "border-red-400 bg-red-50 ring-2 ring-red-100";
                  }

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelect(key)}
                      disabled={isSubmitted || submitting || finishing}
                      className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 ${style} disabled:cursor-default`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-sm font-bold ${
                            isSubmitted && isCorrect
                              ? "bg-green-600 text-white"
                              : isWrongSelection
                              ? "bg-red-500 text-white"
                              : selected === key
                              ? "bg-purple-600 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {key}
                        </span>

                        <span className="flex-1 text-sm sm:text-base text-gray-800 font-medium leading-relaxed pt-1">
                          {value}
                        </span>

                        {isSubmitted && isCorrect && (
                          <span className="text-green-600 font-bold text-sm">
                            ✓
                          </span>
                        )}

                        {isWrongSelection && (
                          <span className="text-red-600 font-bold text-sm">
                            ✕
                          </span>
                        )}

                        {!isSubmitted && selected === key && (
                          <span className="text-purple-600 font-bold text-sm">
                            ✓
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback */}
              {isSubmitted && (
                <div
                  className={`p-5 sm:p-6 rounded-2xl mt-7 border ${
                    currentFeedback.isCorrect
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold ${
                        currentFeedback.isCorrect
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {currentFeedback.isCorrect ? "✓" : "✕"}
                    </span>

                    <h3
                      className={`font-bold text-lg ${
                        currentFeedback.isCorrect
                          ? "text-green-800"
                          : "text-red-800"
                      }`}
                    >
                      {currentFeedback.isCorrect
                        ? "Correct Answer!"
                        : "Incorrect Answer"}
                    </h3>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Correct Answer
                    </p>
                    <p className="text-sm font-semibold text-gray-800 mt-2">
                      {currentFeedback.correctAnswer}.{" "}
                      {current.options[currentFeedback.correctAnswer]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-200/70">
                    <p className="text-sm font-bold text-purple-800">
                      Explanation
                    </p>
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                      {currentFeedback.explanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mt-6 text-sm">
                  {error}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 mt-9 pt-6 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={
                    currentQuestion === 0 || submitting || finishing
                  }
                  className="px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                {!isSubmitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitAnswer}
                    disabled={!selected || submitting || finishing}
                    className="px-7 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg shadow-purple-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Checking Answer..." : "Submit Answer"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={finishing}
                    className="px-7 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg shadow-purple-200 transition disabled:opacity-50"
                  >
                    {finishing
                      ? "Finishing..."
                      : currentQuestion === questions.length - 1
                      ? "Finish Quiz"
                      : "Next Question →"}
                  </button>
                )}
              </div>

              {finishing && (
                <div className="text-center mt-5">
                  <p className="text-sm font-medium text-purple-600">
                    Calculating your final result...
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Bottom Information */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-5 px-1">
            <p className="text-xs text-gray-400">
              Your answers are submitted and evaluated through your quiz session.
            </p>

            <p className="text-xs font-semibold text-gray-500">
              {Math.round(answeredProgress)}% of questions answered
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default QuizAttempt;
