
import { useContext, useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";
import API from "../api/api";

import {
  FaCode,
  FaRobot,
  FaClipboardList,
  FaFire,
} from "react-icons/fa";

function Progress() {
  const { user } = useContext(AuthContext);

  const [quizHistory, setQuizHistory] = useState([]);
  const [quizzesTaken, setQuizzesTaken] = useState(
    Number(user?.quizzesTaken || 0)
  );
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

        setQuizHistory(response.data.quizHistory || []);
        setQuizzesTaken(response.data.quizzesTaken || 0);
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

  // Calculate average quiz percentage
  const averageScore =
    quizHistory.length > 0
      ? Math.round(
          quizHistory.reduce(
            (total, quiz) => total + Number(quiz.percentage || 0),
            0
          ) / quizHistory.length
        )
      : 0;

  // Overall progress based on defined preparation targets
  const targets = {
    dsa: 100,
    interviews: 10,
    quizzes: 20,
    streak: 30,
  };

  const progressValues = [
    Math.min((dsaSolved / targets.dsa) * 100, 100),
    Math.min((mockInterviews / targets.interviews) * 100, 100),
    Math.min((quizzesTaken / targets.quizzes) * 100, 100),
    Math.min((streak / targets.streak) * 100, 100),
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
      };
    }

    if (totalProgress >= 50) {
      return {
        title: "Rising Interview Star",
        emoji: "🌟",
        description: "You're making good progress. Keep going!",
      };
    }

    if (totalProgress >= 25) {
      return {
        title: "Dedicated Learner",
        emoji: "🚀",
        description: "You're building momentum. Stay consistent!",
      };
    }

    return {
      title: "Beginner",
      emoji: "🌱",
      description: "Every expert starts somewhere. Keep learning!",
    };
  };

  const achievement = getAchievement();

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Progress & Analytics 📊
          </h1>

          <p className="text-gray-500 mt-2">
            Track your interview preparation journey
          </p>
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-3xl p-8 shadow mb-8">

          <div className="flex justify-between items-center flex-wrap gap-4">

            <div>
              <h2 className="text-2xl font-bold">
                Overall Progress
              </h2>

              <p className="text-gray-500 mt-2">
                Keep going, {user?.name || "User"}! 🚀
              </p>
            </div>

            <h2 className="text-5xl font-bold text-purple-600">
              {totalProgress}%
            </h2>

          </div>

          <div className="w-full bg-gray-200 rounded-full h-5 mt-6">
            <div
              className="bg-purple-600 h-5 rounded-full transition-all duration-500"
              style={{
                width: `${totalProgress}%`,
              }}
            />
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Based on targets of 100 DSA problems, 10 interviews,
            20 quizzes and a 30-day streak.
          </p>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl shadow">
            <FaCode className="text-purple-600 text-3xl mb-4" />

            <h2 className="text-3xl font-bold">
              {dsaSolved}
            </h2>

            <p className="text-gray-500">
              DSA Problems Solved
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <FaRobot className="text-blue-600 text-3xl mb-4" />

            <h2 className="text-3xl font-bold">
              {mockInterviews}
            </h2>

            <p className="text-gray-500">
              Mock Interviews
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <FaClipboardList className="text-orange-500 text-3xl mb-4" />

            <h2 className="text-3xl font-bold">
              {quizzesTaken}
            </h2>

            <p className="text-gray-500">
              Quizzes Taken
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <FaFire className="text-red-500 text-3xl mb-4" />

            <h2 className="text-3xl font-bold">
              {streak}
            </h2>

            <p className="text-gray-500">
              Day Streak
            </p>
          </div>

        </div>

        {/* Analytics */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Performance Summary */}
          <div className="bg-white rounded-2xl p-6 shadow">

            <h2 className="text-xl font-bold mb-4">
              Performance Summary
            </h2>

            <div className="space-y-4">

              <div className="bg-purple-50 p-4 rounded-xl">
                🎯 You have solved
                <span className="font-bold text-purple-600">
                  {" "}{dsaSolved}{" "}
                </span>
                DSA problems.
              </div>

              <div className="bg-blue-50 p-4 rounded-xl">
                🎤 Completed
                <span className="font-bold text-blue-600">
                  {" "}{mockInterviews}{" "}
                </span>
                mock interviews.
              </div>

              <div className="bg-orange-50 p-4 rounded-xl">
                📝 Attempted
                <span className="font-bold text-orange-600">
                  {" "}{quizzesTaken}{" "}
                </span>
                quizzes.
              </div>

              <div className="bg-green-50 p-4 rounded-xl">
                📈 Average quiz score:
                <span className="font-bold text-green-600">
                  {" "}{averageScore}%
                </span>
              </div>

            </div>

          </div>

          {/* Achievement */}
          <div className="bg-white rounded-2xl p-6 shadow">

            <h2 className="text-xl font-bold mb-4">
              Achievement Level
            </h2>

            <div className="h-72 flex flex-col justify-center items-center">

              <div className="text-8xl">
                {achievement.emoji}
              </div>

              <h3 className="text-2xl font-bold mt-4">
                {achievement.title}
              </h3>

              <p className="text-gray-500 mt-2 text-center">
                {achievement.description}
              </p>

            </div>

          </div>

        </div>

        {/* Quiz Performance History */}
        <div className="bg-white rounded-2xl p-6 shadow mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Quiz Performance History
          </h2>

          {loading ? (
            <p className="text-gray-500 text-center py-6">
              Loading quiz history...
            </p>
          ) : error ? (
            <p className="text-red-500 text-center py-6">
              {error}
            </p>
          ) : quizHistory.length === 0 ? (
            <p className="text-gray-500 text-center py-6">
              No quiz attempts available yet. Complete your first quiz
              to see your performance here.
            </p>
          ) : (
            <div className="space-y-4">

              {quizHistory.map((quiz) => (
                <div
                  key={quiz._id}
                  className="border rounded-xl p-5"
                >

                  <div className="flex justify-between items-center flex-wrap gap-3">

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
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-600">
                        {quiz.percentage}%
                      </p>

                      <p className="text-sm text-gray-500">
                        {quiz.correctAnswers}/{quiz.totalQuestions} correct
                      </p>
                    </div>

                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{
                        width: `${Math.min(
                          Math.max(Number(quiz.percentage) || 0, 0),
                          100
                        )}%`,
                      }}
                    />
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

export default Progress;
