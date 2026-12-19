
import { useEffect, useState, useContext } from "react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import API from "../api/api";

import {
  FaCode,
  FaRobot,
  FaClipboardList,
  FaFire,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();

  // Get logged-in user from AuthContext
  const { user, logout } = useContext(AuthContext);

  const [quizHistory, setQuizHistory] = useState([]);
  const [quizzesTaken, setQuizzesTaken] = useState(
    Number(user?.quizzesTaken || 0)
  );

  const [loadingQuizzes, setLoadingQuizzes] = useState(true);
  const [quizError, setQuizError] = useState("");

  const dsaSolved = Number(user?.dsaSolved || 0);
  const mockInterviews = Number(user?.mockInterviews || 0);
  const streak = Number(user?.streak || 0);

  // Fetch quiz history from MongoDB
  useEffect(() => {
    const fetchQuizHistory = async () => {
      try {
        setLoadingQuizzes(true);
        setQuizError("");

        const response = await API.get("/quiz/history");

        setQuizHistory(response.data.quizHistory || []);
        setQuizzesTaken(response.data.quizzesTaken || 0);
      } catch (error) {
        console.error("Quiz history error:", error);

        setQuizError(
          error.response?.data?.message ||
          "Unable to load quiz history."
        );
      } finally {
        setLoadingQuizzes(false);
      }
    };

    fetchQuizHistory();
  }, []);

  const chartData = [
    { day: "Mon", solved: Math.max(0, dsaSolved - 6) },
    { day: "Tue", solved: Math.max(0, dsaSolved - 5) },
    { day: "Wed", solved: Math.max(0, dsaSolved - 4) },
    { day: "Thu", solved: Math.max(0, dsaSolved - 3) },
    { day: "Fri", solved: Math.max(0, dsaSolved - 2) },
    { day: "Sat", solved: Math.max(0, dsaSolved - 1) },
    { day: "Sun", solved: dsaSolved },
  ];

  // Logout using AuthContext
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold">
              Welcome Back, {user?.name || "User"} 👋
            </h1>

            <p className="text-gray-500 mt-2">
              Let's continue your interview preparation
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="bg-white p-3 rounded-xl shadow">
              🔔
            </button>

            {/* User Profile Avatar */}
            <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
              {user?.name
                ? user.name.charAt(0).toUpperCase()
                : "U"}
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600"
            >
              Logout
            </button>

          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <FaCode className="text-purple-600 text-3xl mb-4" />

            <h2 className="text-4xl font-bold text-purple-600">
              {dsaSolved}
            </h2>

            <p className="text-gray-500 mt-2">
              DSA Problems Solved
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <FaRobot className="text-blue-600 text-3xl mb-4" />

            <h2 className="text-4xl font-bold text-blue-600">
              {mockInterviews}
            </h2>

            <p className="text-gray-500 mt-2">
              Mock Interviews
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <FaClipboardList className="text-orange-500 text-3xl mb-4" />

            <h2 className="text-4xl font-bold text-orange-500">
              {quizzesTaken}
            </h2>

            <p className="text-gray-500 mt-2">
              Quizzes Taken
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <FaFire className="text-red-500 text-3xl mb-4" />

            <h2 className="text-4xl font-bold text-red-500">
              {streak}
            </h2>

            <p className="text-gray-500 mt-2">
              Day Streak
            </p>
          </div>

        </div>

        {/* Weekly Progress and Recent Activity */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">

          {/* Weekly Progress Chart */}
          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-2xl font-bold mb-4">
              Weekly Progress
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="solved"
                  stroke="#7C3AED"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>

          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-2xl font-bold mb-4">
              Recent Activity
            </h2>

            <div className="space-y-4">

              <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                💻 DSA Solved: {dsaSolved}
              </div>

              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                🎤 Interviews Completed: {mockInterviews}
              </div>

              <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                📝 Quizzes Attempted: {quizzesTaken}
              </div>

              <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                🔥 Current Streak: {streak} Days
              </div>

            </div>
          </div>

        </div>

        {/* Recent Quiz Results */}
        <div className="bg-white p-6 rounded-2xl shadow mt-8">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Recent Quiz Results
            </h2>

            <button
              onClick={() => navigate("/quiz")}
              className="text-purple-600 font-semibold hover:underline"
            >
              Take a Quiz →
            </button>

          </div>

          {loadingQuizzes ? (
            <p className="text-gray-500 text-center py-6">
              Loading quiz results...
            </p>
          ) : quizError ? (
            <p className="text-red-500 text-center py-6">
              {quizError}
            </p>
          ) : quizHistory.length === 0 ? (
            <div className="text-center py-8">

              <FaClipboardList className="text-4xl text-gray-300 mx-auto mb-3" />

              <p className="text-gray-500">
                No quiz attempts yet.
              </p>

              <button
                onClick={() => navigate("/quiz")}
                className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-xl hover:bg-purple-700"
              >
                Start Your First Quiz
              </button>

            </div>
          ) : (
            <div className="space-y-4">

              {quizHistory.slice(0, 5).map((quiz) => (
                <div
                  key={quiz._id}
                  className="border border-gray-100 rounded-xl p-5 flex flex-wrap justify-between items-center gap-4"
                >

                  <div>
                    <h3 className="font-bold text-lg">
                      {quiz.quizTitle}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(quiz.completedAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {quiz.correctAnswers}/{quiz.totalQuestions} correct
                    </p>
                  </div>

                  <div className="text-right">

                    <p className="text-2xl font-bold text-purple-600">
                      {quiz.percentage}%
                    </p>

                    <p className="text-sm text-gray-500">
                      {quiz.score} points
                    </p>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
