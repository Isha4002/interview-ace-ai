
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaRoad,
  FaCheckCircle,
  FaRegCircle,
  FaGraduationCap,
  FaTrophy,
  FaArrowLeft,
  FaChartLine,
  FaBookOpen,
  FaBullseye,
  FaStar,
  FaRocket,
} from "react-icons/fa";

function RoadmapDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const roadmapTitle =
    location.state?.roadmap || "Frontend Developer";

  const defaultTopics = [
    "HTML & CSS",
    "JavaScript",
    "React",
    "Redux",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git & GitHub",
    "Testing",
    "Deployment",
  ];

  const [completedTopics, setCompletedTopics] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(roadmapTitle);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setCompletedTopics(
            parsed.filter((topic) => defaultTopics.includes(topic))
          );
        } else {
          setCompletedTopics([]);
        }
      } else {
        setCompletedTopics([]);
      }
    } catch (error) {
      console.error("Unable to load roadmap progress:", error);
      setCompletedTopics([]);
    }
  }, [roadmapTitle]);

  const toggleTopic = (topic) => {
    const updated = completedTopics.includes(topic)
      ? completedTopics.filter((t) => t !== topic)
      : [...completedTopics, topic];

    setCompletedTopics(updated);

    localStorage.setItem(
      roadmapTitle,
      JSON.stringify(updated)
    );
  };

  const progress = Math.round(
    (completedTopics.length / defaultTopics.length) * 100
  );

  const remainingTopics = defaultTopics.length - completedTopics.length;

  const getTopicStatus = (topic, index) => {
    if (completedTopics.includes(topic)) return "completed";

    const firstIncomplete = defaultTopics.findIndex(
      (item) => !completedTopics.includes(item)
    );

    return index === firstIncomplete ? "current" : "upcoming";
  };

  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen p-5 sm:p-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/roadmaps")}
              className="w-11 h-11 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:text-purple-600 hover:border-purple-200 transition shadow-sm"
              aria-label="Back to roadmaps"
            >
              <FaArrowLeft />
            </button>

            <div>
              <div className="flex items-center gap-2 text-purple-600 text-xs font-bold tracking-widest mb-1">
                <FaRoad />
                LEARNING ROADMAP
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {roadmapTitle}
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Your step-by-step learning journey.
              </p>
            </div>
          </div>

          <span className="flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-xl text-sm font-semibold">
            <FaGraduationCap />
            Career Learning Path
          </span>
        </div>

        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#5427C8] via-[#6839D8] to-[#8870F0] rounded-3xl p-7 sm:p-9 text-white shadow-lg shadow-purple-200 mb-7">
          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-white/10" />
          <div className="absolute right-48 -bottom-28 w-52 h-52 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="max-w-xl text-center sm:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm font-semibold mb-4">
                <FaRocket />
                Keep Moving Forward
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                Build Your Skills.
                <br />
                Achieve Your Career Goals.
              </h2>

              <p className="text-purple-100 mt-3 leading-7">
                Follow your learning path, complete each topic, and monitor
                your progress as you work towards becoming a {roadmapTitle}.
              </p>
            </div>

            <div className="w-36 h-36 rounded-full border-8 border-white/25 flex flex-col items-center justify-center shrink-0 bg-white/10">
              <span className="text-4xl font-extrabold">
                {progress}%
              </span>

              <span className="text-xs text-purple-100 mt-1">
                Completed
              </span>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
            <div className="w-11 h-11 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-xl mb-4">
              <FaBookOpen />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">
              {defaultTopics.length}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Total Topics
            </p>
          </div>

          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
            <div className="w-11 h-11 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-xl mb-4">
              <FaCheckCircle />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">
              {completedTopics.length}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Topics Completed
            </p>
          </div>

          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
            <div className="w-11 h-11 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center text-xl mb-4">
              <FaBullseye />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">
              {remainingTopics}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Topics Remaining
            </p>
          </div>

        </section>

        {/* Progress Overview */}
        <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 mb-7">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Your Learning Progress
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Track how much of your roadmap you've completed.
              </p>
            </div>

            <span className="text-2xl font-extrabold text-purple-600">
              {progress}%
            </span>
          </div>

          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap justify-between gap-2 text-sm text-gray-500 mt-4">
            <span>
              {completedTopics.length} of {defaultTopics.length} topics completed
            </span>

            <span>
              {remainingTopics === 0
                ? "All topics completed!"
                : `${remainingTopics} topics left`}
            </span>
          </div>

          {progress === 100 && (
            <div className="mt-5 bg-green-50 border border-green-100 rounded-xl p-4 flex items-center gap-3">
              <FaTrophy className="text-green-600 text-2xl" />

              <div>
                <p className="font-bold text-green-800">
                  Roadmap Completed!
                </p>

                <p className="text-sm text-green-700 mt-1">
                  Congratulations! You've completed every topic in this
                  learning path.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Learning Path */}
        <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">

          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Your Learning Path
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Complete each topic as you learn.
              </p>
            </div>

            <span className="bg-purple-50 text-purple-700 px-4 py-2 rounded-xl text-sm font-semibold">
              {completedTopics.length}/{defaultTopics.length} Done
            </span>
          </div>

          <div className="relative">
            <div className="space-y-4">
              {defaultTopics.map((topic, index) => {
                const status = getTopicStatus(topic, index);
                const isCompleted = status === "completed";
                const isCurrent = status === "current";

                return (
                  <div
                    key={topic}
                    className={`relative flex items-center gap-4 p-4 sm:p-5 rounded-2xl border transition duration-200 ${
                      isCompleted
                        ? "bg-green-50/60 border-green-200"
                        : isCurrent
                        ? "bg-purple-50 border-purple-200 shadow-sm"
                        : "bg-white border-gray-100 hover:border-purple-200 hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-bold ${
                        isCompleted
                          ? "bg-green-100 text-green-700"
                          : isCurrent
                          ? "bg-purple-600 text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {isCompleted ? (
                        <FaCheckCircle className="text-xl" />
                      ) : (
                        String(index + 1).padStart(2, "0")
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-bold ${
                          isCompleted
                            ? "text-green-800"
                            : "text-gray-900"
                        }`}
                      >
                        {topic}
                      </h3>

                      <p className="text-xs mt-1 text-gray-500">
                        {isCompleted
                          ? "Successfully completed"
                          : isCurrent
                          ? "Your next learning milestone"
                          : "Upcoming topic"}
                      </p>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer shrink-0">
                      <span
                        className={`hidden sm:inline text-xs font-semibold ${
                          isCompleted
                            ? "text-green-700"
                            : "text-gray-500"
                        }`}
                      >
                        {isCompleted ? "Completed" : "Mark done"}
                      </span>

                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleTopic(topic)}
                        className="w-5 h-5 accent-purple-600 cursor-pointer"
                        aria-label={`Mark ${topic} as ${
                          isCompleted ? "incomplete" : "completed"
                        }`}
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Learning Tip */}
          <div className="mt-7 bg-purple-50 border border-purple-100 rounded-2xl p-5 flex items-start gap-3">
            <FaStar className="text-purple-600 text-xl mt-1 shrink-0" />

            <div>
              <h3 className="font-bold text-purple-900">
                Learning Tip
              </h3>

              <p className="text-sm text-purple-800 mt-1 leading-6">
                Focus on understanding concepts rather than simply checking
                topics off. Practice what you learn by building small projects
                and solving real problems.
              </p>
            </div>
          </div>

        </section>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-7 pb-5">
          <p className="text-sm text-gray-400">
            InterviewAce AI · Keep learning, keep growing.
          </p>

          <button
            onClick={() => navigate("/roadmaps")}
            className="flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-800 transition"
          >
            <FaArrowLeft />
            Back to All Roadmaps
          </button>
        </div>

      </main>
    </div>
  );
}

export default RoadmapDetails;
