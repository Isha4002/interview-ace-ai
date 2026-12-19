
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../api/api";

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

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await API.post("/interview/generate", {
          role,
          level: "Intermediate",
        });

        setQuestions(response.data.questions);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to generate questions. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [role]);

  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError("Please enter your answer first.");
      return;
    }

    setError("");
    setEvaluating(true);

    try {
      const response = await API.post("/interview/evaluate", {
        role,
        question: questions[currentQuestion],
        answer,
      });

      const updatedEvaluations = [
        ...evaluations,
        {
          question: questions[currentQuestion],
          answer,
          ...response.data.evaluation,
        },
      ];

      setEvaluations(updatedEvaluations);
      setAnswer("");

      if (currentQuestion === questions.length - 1) {
        await API.post("/interview/complete");
        setCompleted(true);
      } else {
        setCurrentQuestion((prev) => prev + 1);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not evaluate your answer. Please try again."
      );
    } finally {
      setEvaluating(false);
    }
  };

  const finalScore = evaluations.length
    ? Math.round(
        evaluations.reduce((total, item) => total + item.score, 0) /
          (evaluations.length * 10) *
          100
      )
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F7FC]">
        <p className="text-purple-600 text-xl font-semibold">
          Gemini is preparing your interview...
        </p>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col gap-4 items-center justify-center bg-[#F8F7FC]">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => navigate("/mock-interviews")}
          className="bg-purple-600 text-white px-6 py-3 rounded-xl"
        >
          Back to Interviews
        </button>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="bg-[#F8F7FC] min-h-screen flex items-center justify-center p-6">
        <div className="bg-white p-10 rounded-3xl shadow-lg max-w-2xl w-full">
          <h1 className="text-3xl font-bold text-center mb-4">
            Interview Complete 🎉
          </h1>

          <p className="text-center text-gray-500">{role}</p>

          <div className="text-7xl font-bold text-green-600 text-center my-6">
            {finalScore}%
          </div>

          <p className="text-center text-gray-500 mb-8">
            Your score is calculated from Gemini's evaluation of your answers.
          </p>

          <h2 className="text-xl font-bold mb-4">Answer Feedback</h2>

          <div className="space-y-5">
            {evaluations.map((item, index) => (
              <div key={index} className="border rounded-xl p-5">
                <h3 className="font-semibold">
                  {index + 1}. {item.question}
                </h3>

                <p className="text-purple-600 font-bold mt-2">
                  Score: {item.score}/10
                </p>

                <p className="text-gray-600 mt-2">
                  {item.feedback}
                </p>

                <div className="mt-3">
                  <p className="font-semibold text-green-700">Strengths</p>
                  <ul className="list-disc ml-5 text-gray-600">
                    {item.strengths?.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3">
                  <p className="font-semibold text-orange-700">Improvements</p>
                  <ul className="list-disc ml-5 text-gray-600">
                    {item.improvements?.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/mock-interviews")}
            className="w-full mt-8 bg-purple-600 text-white py-3 rounded-xl"
          >
            Back to Interviews
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">
        <h1 className="text-3xl font-bold mb-2">
          {role} Mock Interview
        </h1>

        <p className="text-gray-500 mb-8">
          AI-powered interview practice with personalized feedback.
        </p>

        <div className="bg-white p-6 rounded-2xl shadow mb-8">
          <div className="w-full bg-gray-200 h-3 rounded-full mb-4">
            <div
              className="bg-purple-600 h-3 rounded-full"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <p className="text-gray-500">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold mb-4">Interview Question</h2>
            <p className="text-lg leading-8">
              {questions[currentQuestion]}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-semibold mb-4">Your Answer</h2>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full h-72 border rounded-xl p-4 resize-none outline-none focus:border-purple-500"
            />
          </div>
        </div>

        {error && (
          <p className="text-red-600 mt-4">{error}</p>
        )}

        <div className="flex justify-between mt-8">
          <button
            onClick={() => navigate("/mock-interviews")}
            disabled={evaluating}
            className="bg-red-500 text-white px-6 py-3 rounded-xl"
          >
            End Interview
          </button>

          <button
            onClick={submitAnswer}
            disabled={evaluating || !answer.trim()}
            className="bg-purple-600 text-white px-6 py-3 rounded-xl disabled:opacity-50"
          >
            {evaluating
              ? "Gemini is evaluating..."
              : currentQuestion === questions.length - 1
              ? "Finish Interview"
              : "Submit & Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InterviewSession;
