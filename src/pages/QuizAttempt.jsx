
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { quizData } from "../data/quizData";
import API from "../api/api";

function QuizAttempt() {
  const navigate = useNavigate();
  const location = useLocation();

  const quizId = location.state?.id || "javascript";
  const currentQuiz = quizData[quizId];
  const questions = currentQuiz?.questions || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [completed, setCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);

  const [saveStatus, setSaveStatus] = useState("pending");
  const [saveError, setSaveError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const saveAttempted = useRef(false);

  const finalScore = questions.filter(
    (question, index) =>
      answers[index] === question.answer && submitted[index]
  ).length;

  const attempted = Object.keys(submitted).filter(
    (key) => submitted[key]
  ).length;

  const unanswered = questions.length - attempted;
  const incorrect = attempted - finalScore;

  const percentage =
    questions.length > 0
      ? Math.round((finalScore / questions.length) * 100)
      : 0;

  // Timer
  useEffect(() => {
    if (completed) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCompleted(true);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [completed]);

  // Save quiz result to MongoDB
  useEffect(() => {
    if (!completed || !currentQuiz || questions.length === 0) {
      return;
    }

    if (saveAttempted.current) return;

    saveAttempted.current = true;

    const saveResult = async () => {
      try {
        setSaveStatus("saving");
        setSaveError("");

        const response = await API.post("/quiz/save", {
          quizId,
          quizTitle: currentQuiz.title,
          totalQuestions: questions.length,
          correctAnswers: finalScore,
          incorrectAnswers: incorrect,
          unanswered,
          score: finalScore,
          percentage,
        });

        setSaveStatus("saved");
        console.log("Quiz result saved:", response.data);
      } catch (error) {
        console.error("Quiz result saving failed:", error);

        setSaveStatus("failed");
        setSaveError(
          error.response?.data?.message ||
          "Unable to save quiz result. Please try again."
        );

        saveAttempted.current = false;
      }
    };

    saveResult();
  }, [
    completed,
    retryCount,
    currentQuiz,
    quizId,
    questions.length,
    finalScore,
    incorrect,
    unanswered,
    percentage,
  ]);

  const handleRetrySave = () => {
    if (saveStatus === "saving") return;

    setSaveStatus("pending");
    setRetryCount((prev) => prev + 1);
  };

  if (!currentQuiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Quiz not found</h2>
          <button
            onClick={() => navigate("/quiz")}
            className="mt-4 bg-purple-600 text-white px-6 py-3 rounded-xl"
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
  const isSubmitted = submitted[currentQuestion] || false;

  const handleSelect = (option) => {
    if (isSubmitted) return;

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: option,
    }));
  };

  const handleSubmitAnswer = () => {
    if (!selected || isSubmitted) return;

    setSubmitted((prev) => ({
      ...prev,
      [currentQuestion]: true,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // Completed quiz screen
  if (completed) {
    return (
      <div className="bg-[#F8F7FC] min-h-screen">
        <Sidebar />

        <div className="ml-64 p-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg max-w-4xl mx-auto">

            <h1 className="text-4xl font-bold text-center mb-4">
              Quiz Completed 🎉
            </h1>

            <p className="text-center text-gray-500">
              {currentQuiz.title}
            </p>

            <div className="text-7xl font-bold text-purple-600 text-center my-6">
              {finalScore}/{questions.length}
            </div>

            <p className="text-center text-xl font-semibold">
              {percentage}% Score
            </p>

            {/* MongoDB save status */}
            <div className="mt-6 text-center">
              {saveStatus === "pending" || saveStatus === "saving" ? (
                <p className="text-blue-600 font-medium">
                  Saving your quiz result...
                </p>
              ) : saveStatus === "saved" ? (
                <p className="text-green-600 font-semibold">
                  ✓ Quiz result saved successfully!
                </p>
              ) : (
                <div>
                  <p className="text-red-600 font-medium">
                    {saveError}
                  </p>

                  <button
                    onClick={handleRetrySave}
                    className="mt-3 bg-red-600 text-white px-5 py-2 rounded-xl hover:bg-red-700"
                  >
                    Retry Saving
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-green-50 p-4 rounded-xl text-center">
                <p className="text-gray-500">Correct</p>
                <p className="text-2xl font-bold text-green-600">
                  {finalScore}
                </p>
              </div>

              <div className="bg-red-50 p-4 rounded-xl text-center">
                <p className="text-gray-500">Incorrect</p>
                <p className="text-2xl font-bold text-red-600">
                  {incorrect}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl text-center">
                <p className="text-gray-500">Unanswered</p>
                <p className="text-2xl font-bold text-blue-600">
                  {unanswered}
                </p>
              </div>
            </div>

            {/* Answer Review */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-5">
                Answer Review
              </h2>

              <div className="space-y-5">
                {questions.map((question, index) => {
                  const userAnswer = answers[index];
                  const wasSubmitted = submitted[index];
                  const isCorrect =
                    wasSubmitted && userAnswer === question.answer;

                  return (
                    <div
                      key={index}
                      className="border rounded-2xl p-5"
                    >
                      <h3 className="font-semibold text-lg">
                        {index + 1}. {question.question}
                      </h3>

                      <p className="mt-3 text-gray-600">
                        Your answer:{" "}
                        <span className="font-medium">
                          {wasSubmitted ? userAnswer : "Not answered"}
                        </span>
                      </p>

                      <p className="mt-2 text-gray-600">
                        Correct answer:{" "}
                        <span className="font-semibold text-green-700">
                          {question.answer}
                        </span>
                      </p>

                      <p
                        className={`mt-2 font-semibold ${
                          isCorrect ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {isCorrect
                          ? "Correct Answer ✓"
                          : wasSubmitted
                          ? "Incorrect Answer ✗"
                          : "Not Attempted"}
                      </p>

                      <div className="bg-purple-50 p-4 rounded-xl mt-4">
                        <p className="font-semibold text-purple-700">
                          Explanation
                        </p>
                        <p className="text-gray-700 mt-1">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => navigate("/quiz")}
              className="w-full mt-8 bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700"
            >
              Back to Quizzes
            </button>

          </div>
        </div>
      </div>
    );
  }

  // Active quiz screen
  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            {currentQuiz.title}
          </h1>

          <div className="bg-white px-4 py-2 rounded-xl shadow">
            ⏱ {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          <div className="w-full bg-gray-200 h-3 rounded-full">
            <div
              className="bg-purple-600 h-3 rounded-full transition-all"
              style={{
                width: `${
                  ((currentQuestion + 1) / questions.length) * 100
                }%`,
              }}
            />
          </div>

          <p className="mt-3 text-gray-500">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow">

          <h2 className="text-2xl font-semibold mb-8">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-4">
            {questions[currentQuestion].options.map((option) => {
              const correct =
                questions[currentQuestion].answer === option;

              let style =
                selected === option
                  ? "bg-purple-100 border-purple-500"
                  : "bg-white hover:bg-gray-50";

              if (isSubmitted && correct) {
                style = "bg-green-100 border-green-500";
              } else if (
                isSubmitted &&
                selected === option &&
                !correct
              ) {
                style = "bg-red-100 border-red-500";
              }

              return (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  disabled={isSubmitted}
                  className={`w-full text-left p-4 rounded-xl border transition ${style}`}
                >
                  {option}

                  {isSubmitted && correct && (
                    <span className="float-right text-green-700 font-semibold">
                      ✓ Correct
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {isSubmitted && (
            <div className="bg-purple-50 p-5 rounded-xl mt-6">
              <h3 className="font-bold text-purple-700">
                Explanation
              </h3>

              <p className="text-gray-700 mt-2">
                {questions[currentQuestion].explanation}
              </p>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-4 mt-8">

            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="border border-purple-600 text-purple-600 px-6 py-3 rounded-xl disabled:opacity-40"
            >
              ← Previous
            </button>

            {!isSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={!selected}
                className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 disabled:opacity-50"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700"
              >
                {currentQuestion === questions.length - 1
                  ? "Finish Quiz"
                  : "Next Question →"}
              </button>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default QuizAttempt;
