
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";
import API from "../api/api";

import {
  FaCode,
  FaRobot,
  FaClipboardList,
  FaFire,
  FaTrophy,
  FaChartLine,
  FaArrowRight,
  FaGraduationCap,
  FaBullseye,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaStar,
  FaSpinner
} from "react-icons/fa";

function Progress() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [quizHistory, setQuizHistory] = useState([]);
  const [quizzesTaken, setQuizzesTaken] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const dsaSolved = Number(user?.dsaSolved || 0);
  const mockInterviews = Number(user?.mockInterviews || 0);
  const streak = Number(user?.streak || 0);

  // Fetch actual quiz history from MongoDB
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/quiz/history");
        const history = response.data.quizHistory || [];

        const sortedHistory = [...history].sort(
          (a, b) =>
            new Date(b.completedAt) - new Date(a.completedAt)
        );

        setQuizHistory(sortedHistory);
        setQuizzesTaken(sortedHistory.length);

      } catch (err) {
        console.error("Progress fetch error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load quiz progress."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  // Average quiz percentage
  const averageScore =
    quizHistory.length > 0
      ? Math.round(
          quizHistory.reduce(
            (total, quiz) =>
              total + Number(quiz.percentage || 0),
            0
          ) / quizHistory.length
        )
      : 0;

  // Preparation targets
  const targets = {
    dsa: 100,
    interviews: 10,
    quizzes: 20,
    streak: 30
  };

  // Progress calculations
  const progressValues = [
    Math.min((dsaSolved / targets.dsa) * 100, 100),
    Math.min((mockInterviews / targets.interviews) * 100, 100),
    Math.min((quizzesTaken / targets.quizzes) * 100, 100),
    Math.min((streak / targets.streak) * 100, 100)
  ];

  const totalProgress = Math.round(
    progressValues.reduce((total, value) => total + value, 0) /
    progressValues.length
  );

  // Achievement level
  const getAchievement = () => {
    if (totalProgress >= 80) {
      return {
        title: "Interview Champion",
        emoji: "🏆",
        description: "Excellent progress! You're doing great.",
        color: "text-amber-600",
        background: "bg-amber-50"
      };
    }

    if (totalProgress >= 50) {
      return {
        title: "Rising Interview Star",
        emoji: "🌟",
        description: "You're making good progress. Keep going!",
        color: "text-purple-600",
        background: "bg-purple-50"
      };
    }

    if (totalProgress >= 25) {
      return {
        title: "Dedicated Learner",
        emoji: "🚀",
        description: "You're building momentum. Stay consistent!",
        color: "text-blue-600",
        background: "bg-blue-50"
      };
    }

    return {
      title: "Beginner",
      emoji: "🌱",
      description: "Every expert starts somewhere. Keep learning!",
      color: "text-green-600",
      background: "bg-green-50"
    };
  };

  const achievement = getAchievement();

  const stats = [
    {
      title: "DSA Problems Solved",
      value: dsaSolved,
      target: targets.dsa,
      icon: FaCode,
      color: "text-purple-600",
      background: "bg-purple-100",
      progress: progressValues[0]
    },
    {
      title: "Mock Interviews",
      value: mockInterviews,
      target: targets.interviews,
      icon: FaRobot,
      color: "text-blue-600",
      background: "bg-blue-100",
      progress: progressValues[1]
    },
    {
      title: "Quizzes Taken",
      value: loading ? "..." : quizzesTaken,
      target: targets.quizzes,
      icon: FaClipboardList,
      color: "text-orange-600",
      background: "bg-orange-100",
      progress: progressValues[2]
    },
    {
      title: "Day Streak",
      value: streak,
      target: targets.streak,
      icon: FaFire,
      color: "text-red-600",
      background: "bg-red-100",
      progress: progressValues[3]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen p-5 sm:p-8">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-purple-600 text-sm font-semibold mb-2">
              <FaChartLine />
              YOUR PERFORMANCE
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Progress & Analytics
            </h1>

            <p className="text-gray-500 mt-2">
              Track your preparation and celebrate every milestone.
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-3 rounded-xl font-semibold hover:border-purple-300 hover:text-purple-600 transition"
          >
            Dashboard
            <FaArrowRight />
          </button>
        </div>

        {/* Overall Progress Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5427C8] via-[#6839D8] to-[#8870F0] p-7 sm:p-9 text-white shadow-xl shadow-purple-200 mb-8">

          <div className="absolute -right-12 -top-20 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute right-40 -bottom-28 w-64 h-64 rounded-full bg-white/10" />

          <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">

            <div>
              <div className="flex items-center gap-2 text-purple-100 text-sm font-semibold mb-4">
                <FaBullseye />
                OVERALL PREPARATION
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold">
                Keep going, {user?.name || "Learner"}!
              </h2>

              <p className="text-purple-100 mt-3 max-w-xl leading-relaxed">
                Every problem solved and every interview practiced
                brings you one step closer to your dream job.
              </p>

              <div className="mt-7">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-purple-100">
                    Overall target completion
                  </span>

                  <span className="font-bold">
                    {totalProgress}%
                  </span>
                </div>

                <div className="h-3 rounded-full bg-white/20 overflow-hidden max-w-xl">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-700"
                    style={{ width: `${totalProgress}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-purple-100 mt-3">
                Based on your DSA, interview, quiz and streak targets.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-40 h-40 rounded-full border-[10px] border-white/20 flex items-center justify-center relative">
                <div
                  className="absolute inset-0 rounded-full border-[10px] border-white border-t-transparent"
                  style={{
                    transform: `rotate(${totalProgress * 3.6}deg)`
                  }}
                />

                <div className="text-center">
                  <p className="text-4xl font-extrabold">
                    {totalProgress}%
                  </p>
                  <p className="text-xs text-purple-100 mt-1">
                    Completed
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <div className="flex justify-between items-start">
                  <div className={`w-12 h-12 ${stat.background} ${stat.color} rounded-xl flex items-center justify-center text-xl`}>
                    <Icon />
                  </div>

                  <span className="text-xs text-gray-400 font-medium">
                    Target: {stat.target}
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mt-5">
                  {stat.value}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {stat.title}
                </p>

                <div className="mt-5">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-400">
                      Target progress
                    </span>

                    <span className="font-bold text-gray-700">
                      {Math.round(stat.progress)}%
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-700"
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}

        </section>

        {/* Performance and Achievement */}
        <section className="grid lg:grid-cols-2 gap-6 mb-8">

          {/* Performance Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Performance Summary
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Your preparation at a glance
                </p>
              </div>

              <div className="w-11 h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <FaGraduationCap className="text-xl" />
              </div>
            </div>

            <div className="space-y-4">

              <div className="flex items-center justify-between p-4 rounded-xl bg-purple-50">
                <div className="flex items-center gap-3">
                  <FaCode className="text-purple-600 text-xl" />
                  <span className="text-sm text-gray-700">
                    DSA Problems Solved
                  </span>
                </div>

                <span className="font-bold text-purple-700">
                  {dsaSolved}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50">
                <div className="flex items-center gap-3">
                  <FaRobot className="text-blue-600 text-xl" />
                  <span className="text-sm text-gray-700">
                    Mock Interviews
                  </span>
                </div>

                <span className="font-bold text-blue-700">
                  {mockInterviews}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-orange-50">
                <div className="flex items-center gap-3">
                  <FaClipboardList className="text-orange-600 text-xl" />
                  <span className="text-sm text-gray-700">
                    Quizzes Attempted
                  </span>
                </div>

                <span className="font-bold text-orange-700">
                  {loading ? "..." : quizzesTaken}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-green-50">
                <div className="flex items-center gap-3">
                  <FaChartLine className="text-green-600 text-xl" />
                  <span className="text-sm text-gray-700">
                    Average Quiz Score
                  </span>
                </div>

                <span className="font-bold text-green-700">
                  {loading ? "..." : `${averageScore}%`}
                </span>
              </div>

            </div>
          </div>

          {/* Achievement */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Achievement Level
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Your current preparation milestone
                </p>
              </div>

              <div className="w-11 h-11 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
                <FaTrophy className="text-xl" />
              </div>
            </div>

            <div className={`rounded-2xl ${achievement.background} min-h-64 flex flex-col items-center justify-center text-center p-7`}>
              <div className="text-7xl mb-4">
                {achievement.emoji}
              </div>

              <h3 className={`text-2xl font-bold ${achievement.color}`}>
                {achievement.title}
              </h3>

              <p className="text-gray-600 text-sm mt-3 max-w-xs">
                {achievement.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
                <FaStar className="text-amber-500" />
                Keep completing your preparation goals!
              </div>
            </div>

          </div>
        </section>

        {/* Preparation Goals */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">

          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FaBullseye className="text-xl" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Preparation Goals
              </h2>

              <p className="text-sm text-gray-500">
                Track your progress against your targets
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="border border-gray-100 rounded-xl p-5"
                >
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className={stat.color} />

                      <span className="font-semibold text-gray-700 text-sm">
                        {stat.title}
                      </span>
                    </div>

                    {stat.progress >= 100 ? (
                      <FaCheckCircle className="text-green-500" />
                    ) : (
                      <span className="text-xs text-gray-400">
                        In progress
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-center mt-4 text-sm">
                    <span className="font-bold text-gray-900">
                      {stat.value} / {stat.target}
                    </span>

                    <span className="text-purple-600 font-semibold">
                      {Math.round(stat.progress)}%
                    </span>
                  </div>

                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-3">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                </div>
              );
            })}

          </div>
        </section>

        {/* Quiz History */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Quiz Performance History
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Review your previous quiz attempts and scores
              </p>
            </div>

            <div className="w-11 h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
              <FaCalendarAlt className="text-lg" />
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <FaSpinner className="animate-spin text-2xl text-purple-600 mb-3" />
              Loading quiz history...
            </div>
          ) : error ? (
            <div className="flex items-center justify-center gap-3 py-10 text-red-500">
              <FaExclamationCircle />
              {error}
            </div>
          ) : quizHistory.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl mb-4">
                <FaClipboardList />
              </div>

              <h3 className="font-bold text-gray-800">
                No quiz attempts yet
              </h3>

              <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                Complete your first quiz to start tracking your
                performance here.
              </p>

              <button
                onClick={() => navigate("/quiz")}
                className="mt-5 px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition"
              >
                Start a Quiz
                <FaArrowRight className="inline ml-2" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">

              {quizHistory.map((quiz) => (
                <div
                  key={quiz._id}
                  className="border border-gray-100 rounded-xl p-5 hover:border-purple-200 hover:shadow-sm transition"
                >
                  <div className="flex justify-between items-center flex-wrap gap-4">

                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {quiz.quizTitle}
                      </h3>

                      <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                        <FaCalendarAlt className="text-purple-500" />

                        {new Date(quiz.completedAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          }
                        )}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-600">
                        {quiz.percentage}%
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {quiz.correctAnswers}/{quiz.totalQuestions} correct
                      </p>
                    </div>

                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2 mt-5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          Math.max(Number(quiz.percentage) || 0, 0),
                          100
                        )}%`
                      }}
                    />
                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

        {/* Footer */}
        <div className="text-center text-sm text-gray-400 mt-8 pb-4">
          Keep learning. Keep practicing. Keep growing. 🚀
        </div>

      </main>
    </div>
  );
}

export default Progress;
