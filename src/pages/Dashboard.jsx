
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
  FaArrowRight,
  FaChartLine,
  FaFileAlt,
  FaMicrophone,
  FaGraduationCap,
  FaBolt,
  FaTrophy,
  FaCalendarAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();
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

  useEffect(() => {
    const fetchQuizHistory = async () => {
      try {
        setLoadingQuizzes(true);
        setQuizError("");

        const response = await API.get("/quiz/history");
        const history = response.data.quizHistory || [];

        setQuizHistory(
          [...history].sort(
            (a, b) =>
              new Date(b.completedAt) - new Date(a.completedAt)
          )
        );

        setQuizzesTaken(
          Number(response.data.quizzesTaken ?? history.length)
        );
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

  // Weekly quiz chart data
  const today = new Date();
  const monday = new Date(today);
  const day = monday.getDay();

  monday.setDate(monday.getDate() + (day === 0 ? -6 : 1 - day));
  monday.setHours(0, 0, 0, 0);

  const chartData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    const count = quizHistory.filter((quiz) => {
      const completedDate = new Date(quiz.completedAt);

      return (
        completedDate.getFullYear() === date.getFullYear() &&
        completedDate.getMonth() === date.getMonth() &&
        completedDate.getDate() === date.getDate()
      );
    }).length;

    return {
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      quizzes: count,
    };
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const stats = [
    {
      title: "DSA Problems Solved",
      value: dsaSolved,
      icon: <FaCode />,
      color: "text-purple-600",
      background: "bg-purple-100",
      description: "Keep solving problems",
    },
    {
      title: "Mock Interviews",
      value: mockInterviews,
      icon: <FaRobot />,
      color: "text-blue-600",
      background: "bg-blue-100",
      description: "Build interview confidence",
    },
    {
      title: "Quizzes Taken",
      value: quizzesTaken,
      icon: <FaClipboardList />,
      color: "text-orange-600",
      background: "bg-orange-100",
      description: "Test your knowledge",
    },
    {
      title: "Day Streak",
      value: streak,
      icon: <FaFire />,
      color: "text-rose-600",
      background: "bg-rose-100",
      description: "Stay consistent",
    },
  ];

  const quickActions = [
    {
      title: "DSA Practice",
      description: "Solve coding challenges",
      icon: <FaCode />,
      color: "bg-purple-100 text-purple-700",
      path: "/practice",
    },
    {
      title: "AI Mock Interview",
      description: "Practice interview questions",
      icon: <FaMicrophone />,
      color: "bg-blue-100 text-blue-700",
      path: "/aiinterview",
    },
    {
      title: "Technical Quiz",
      description: "Test your technical knowledge",
      icon: <FaClipboardList />,
      color: "bg-orange-100 text-orange-700",
      path: "/quiz",
    },
    {
      title: "Resume Analyzer",
      description: "Improve your resume",
      icon: <FaFileAlt />,
      color: "bg-pink-100 text-pink-700",
      path: "/resume",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6FC]">
      <Sidebar />

      <main className="ml-64 px-5 sm:px-8 py-8">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-5 mb-8">

          <div>
            <div className="flex items-center gap-2 text-sm text-purple-600 font-semibold mb-2">
              <FaBolt />
              YOUR PERSONAL PREPARATION SPACE
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Welcome back, {user?.name || "User"}!
              <span className="ml-2">👋</span>
            </h1>

            <p className="text-slate-500 mt-2">
              Every practice session brings you closer to your goals.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="hidden sm:flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <div>
                <p className="font-bold text-sm text-slate-800">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-slate-400">
                  {user?.role || "Student"}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-white border border-red-100 text-red-500 px-4 py-3 rounded-xl hover:bg-red-50 transition font-semibold text-sm"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>
        </header>

        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#32116B] via-[#5422A1] to-[#4338A8] p-7 sm:p-9 mb-8 shadow-xl shadow-purple-200">

          <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute right-48 -bottom-40 w-72 h-72 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-7">

            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 bg-white/15 text-purple-100 px-3 py-1.5 rounded-full text-xs font-bold mb-4">
                <FaGraduationCap />
                YOUR INTERVIEW JOURNEY
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Ready to level up your skills?
              </h2>

              <p className="text-purple-100/80 mt-3 leading-7">
                Practice coding, prepare for interviews and keep
                building your confidence. Your next opportunity
                starts with what you do today.
              </p>

              <button
                onClick={() => navigate("/practice")}
                className="mt-6 bg-white text-purple-800 px-5 py-3 rounded-xl font-bold text-sm hover:bg-purple-50 transition shadow-lg"
              >
                Start Practicing <FaArrowRight className="inline ml-2" />
              </button>
            </div>

            <div className="hidden lg:flex w-36 h-36 rounded-full bg-white/10 border border-white/20 items-center justify-center">
              <FaRobot className="text-white text-7xl" />
            </div>

          </div>
        </section>

        {/* Statistics */}
        <section className="mb-9">

          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Your Overview
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                A snapshot of your preparation activity
              </p>
            </div>

            <button
              onClick={() => navigate("/progress")}
              className="text-purple-700 text-sm font-bold hover:underline"
            >
              View Progress →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {stats.map((stat) => (
              <div
                key={stat.title}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="flex justify-between items-start">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${stat.background} ${stat.color}`}>
                    {stat.icon}
                  </div>

                  <FaChartLine className="text-slate-200 text-xl" />
                </div>

                <h3 className="text-3xl font-extrabold text-slate-900 mt-5">
                  {stat.value}
                </h3>

                <p className="text-sm font-bold text-slate-700 mt-1">
                  {stat.title}
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  {stat.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-9">

          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">
              Quick Actions
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Pick up where you want to improve today.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {quickActions.map((action) => (
              <button
                key={action.title}
                onClick={() => navigate(action.path)}
                className="text-left bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-purple-200 hover:-translate-y-1 transition group"
              >
                <div className="flex justify-between items-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${action.color}`}>
                    {action.icon}
                  </div>

                  <FaArrowRight className="text-slate-300 group-hover:text-purple-600 group-hover:translate-x-1 transition" />
                </div>

                <h3 className="font-extrabold text-slate-800 mt-5">
                  {action.title}
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  {action.description}
                </p>
              </button>
            ))}

          </div>
        </section>

        {/* Charts and Recent Activity */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

          {/* Weekly Progress */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">

            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Weekly Progress
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Quiz completions this week
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700">
                <FaChartLine className="text-lg" />
              </div>
            </div>

            {loadingQuizzes ? (
              <div className="h-[290px] flex items-center justify-center text-slate-400">
                Loading progress...
              </div>
            ) : quizError ? (
              <div className="h-[290px] flex items-center justify-center text-red-500 text-sm text-center">
                {quizError}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={290}>
                <LineChart
                  data={chartData}
                  margin={{ top: 20, right: 12, left: -20, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="quizGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="4 4"
                    vertical={false}
                    stroke="#F1F0F6"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94A3B8", fontSize: 12 }}
                    dy={10}
                  />

                  <YAxis
                    allowDecimals={false}
                    domain={[0, "auto"]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94A3B8", fontSize: 12 }}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #EDE9FE",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                    }}
                    formatter={(value) => [
                      value,
                      "Quizzes completed",
                    ]}
                  />

                  <Line
                    type="monotone"
                    dataKey="quizzes"
                    stroke="#7C3AED"
                    strokeWidth={3}
                    dot={{ r: 5, fill: "#7C3AED", strokeWidth: 2, stroke: "#fff" }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}

          </div>

          {/* Recent Activity */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">

            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Recent Activity
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Your latest quiz attempts
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                <FaClipboardList className="text-lg" />
              </div>
            </div>

            {loadingQuizzes ? (
              <div className="text-center py-12 text-slate-400">
                Loading recent activity...
              </div>
            ) : quizError ? (
              <div className="text-center py-12 text-red-500 text-sm">
                {quizError}
              </div>
            ) : quizHistory.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto mb-4">
                  <FaClipboardList className="text-2xl text-purple-300" />
                </div>

                <p className="font-bold text-slate-700">
                  No recent quiz activity
                </p>

                <p className="text-sm text-slate-400 mt-2">
                  Your completed quizzes will appear here.
                </p>

                <button
                  onClick={() => navigate("/quiz")}
                  className="mt-5 text-purple-700 font-bold text-sm hover:underline"
                >
                  Attempt a Quiz →
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {quizHistory.slice(0, 4).map((quiz) => (
                  <div
                    key={quiz._id}
                    className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF9FF] border border-purple-50 hover:border-purple-200 transition"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-slate-800 truncate">
                        {quiz.quizTitle}
                      </p>

                      <p className="text-xs text-slate-500 mt-2">
                        {quiz.correctAnswers}/{quiz.totalQuestions} correct
                        <span className="mx-2">•</span>
                        {new Date(quiz.completedAt).toLocaleDateString(
                          "en-IN",
                          { day: "numeric", month: "short" }
                        )}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xl font-extrabold text-purple-700">
                        {quiz.percentage}%
                      </p>
                      <p className="text-xs text-slate-400">
                        Score
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </section>

        {/* Recent Quiz Results */}
        <section className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-8">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Recent Quiz Results
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Review your latest performance
              </p>
            </div>

            <button
              onClick={() => navigate("/quiz")}
              className="text-purple-700 font-bold text-sm hover:underline"
            >
              Take a Quiz →
            </button>
          </div>

          {loadingQuizzes ? (
            <p className="text-slate-400 text-center py-8">
              Loading quiz results...
            </p>
          ) : quizError ? (
            <p className="text-red-500 text-center py-8">
              {quizError}
            </p>
          ) : quizHistory.length === 0 ? (
            <div className="text-center py-10">
              <FaTrophy className="text-4xl text-purple-200 mx-auto mb-4" />

              <p className="font-bold text-slate-700">
                Your achievements start here.
              </p>

              <p className="text-sm text-slate-400 mt-2">
                Complete your first quiz to see your results.
              </p>

              <button
                onClick={() => navigate("/quiz")}
                className="mt-5 bg-purple-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-purple-800 transition"
              >
                Start Your First Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {quizHistory.slice(0, 5).map((quiz) => (
                <div
                  key={quiz._id}
                  className="border border-slate-100 rounded-2xl p-5 flex flex-wrap justify-between items-center gap-4 hover:bg-purple-50/40 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700">
                      <FaClipboardList className="text-xl" />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800">
                        {quiz.quizTitle}
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        <FaCalendarAlt className="inline mr-1" />
                        {new Date(quiz.completedAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>

                      <p className="text-sm text-slate-500 mt-1">
                        {quiz.correctAnswers}/{quiz.totalQuestions} correct
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-extrabold text-purple-700">
                      {quiz.percentage}%
                    </p>

                    <p className="text-sm text-slate-500">
                      {quiz.score} points
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </section>

        {/* Bottom motivation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-purple-50 border border-purple-100 rounded-2xl p-5 mb-6">
          <div>
            <p className="font-bold text-purple-900">
              Consistency is your biggest advantage.
            </p>
            <p className="text-sm text-purple-700 mt-1">
              Keep practicing and make progress every day.
            </p>
          </div>

          <button
            onClick={() => navigate("/progress")}
            className="flex items-center gap-2 text-purple-800 font-bold text-sm hover:underline"
          >
            My Progress <FaArrowRight />
          </button>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
