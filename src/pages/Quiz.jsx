
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../api/api";

import {
  FaBrain,
  FaCode,
  FaDatabase,
  FaLaptopCode,
  FaNetworkWired,
  FaReact,
  FaJs,
  FaPython,
  FaCogs,
  FaArrowRight,
  FaCheckCircle,
  FaQuestionCircle,
  FaLayerGroup,
  FaBolt,
  FaSpinner,
} from "react-icons/fa";

function Quiz() {
  const navigate = useNavigate();

  const [subject, setSubject] = useState("JavaScript");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState(10);
  const [questionType, setQuestionType] = useState("Mixed");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subjects = [
    { name: "JavaScript", icon: FaJs, color: "text-yellow-500", bg: "bg-yellow-50" },
    { name: "React", icon: FaReact, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Python", icon: FaPython, color: "text-green-600", bg: "bg-green-50" },
    { name: "Java", icon: FaCode, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "C++", icon: FaCode, color: "text-indigo-600", bg: "bg-indigo-50" },
    { name: "DSA", icon: FaLaptopCode, color: "text-purple-600", bg: "bg-purple-50" },
    { name: "DBMS", icon: FaDatabase, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Operating Systems", icon: FaCogs, color: "text-red-500", bg: "bg-red-50" },
    { name: "Computer Networks", icon: FaNetworkWired, color: "text-teal-600", bg: "bg-teal-50" },
    { name: "OOPs", icon: FaCode, color: "text-pink-500", bg: "bg-pink-50" },
    { name: "System Design", icon: FaBrain, color: "text-green-600", bg: "bg-green-50" },
  ];

  const handleGenerateQuiz = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.post("/quiz/generate", {
        subject,
        difficulty,
        questionCount,
        questionType,
      });

      navigate("/quiz-attempt", {
        state: {
          sessionId: response.data.sessionId,
          quizId: response.data.sessionId,
          title: response.data.quizTitle,
          subject: response.data.subject,
          difficulty: response.data.difficulty,
          questions: response.data.questions,
          usedFallback: response.data.usedFallback || false,
          fallbackNotice: response.data.notice || "",
        },
      });
    } catch (err) {
      console.error("Quiz generation error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to generate quiz. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen px-6 py-8 lg:px-9">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-600">
            <FaBrain />
            Smart Assessment Workspace
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            AI Quiz Generator
          </h1>

          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Customize your quiz, test your knowledge, and track your preparation.
          </p>
        </div>

        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#401477] via-[#6427B5] to-[#5548C8] p-7 text-white shadow-xl shadow-purple-200/60 md:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-purple-100">
                <FaBolt />
                PERSONALIZED LEARNING
              </span>

              <h2 className="mt-5 text-2xl font-extrabold md:text-3xl">
                Challenge your knowledge.
                <br />
                Discover your potential.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-purple-100 md:text-base">
                Choose a subject, set your difficulty, and generate a quiz
                tailored to your technical interview preparation.
              </p>
            </div>

            <div className="flex h-36 w-36 shrink-0 items-center justify-center self-center rounded-full border border-white/20 bg-white/10 md:h-40 md:w-40">
              <FaBrain className="text-7xl text-white" />
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        </section>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Available Subjects",
              value: subjects.length,
              note: "Technical topics",
              icon: FaLayerGroup,
              color: "bg-purple-100 text-purple-600",
            },
            {
              title: "Difficulty Levels",
              value: 3,
              note: "Easy, Medium and Hard",
              icon: FaBolt,
              color: "bg-blue-100 text-blue-600",
            },
            {
              title: "Question Formats",
              value: 5,
              note: "Different question styles",
              icon: FaQuestionCircle,
              color: "bg-emerald-100 text-emerald-600",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon className="text-xl" />
                </div>

                <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                  {item.value}
                </h3>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.title}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {item.note}
                </p>
              </div>
            );
          })}
        </section>

        {/* Quiz Configuration */}
        <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-6 py-6 md:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <FaBrain className="text-xl" />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Configure Your Quiz
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Personalize your assessment experience.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-9 p-6 md:p-8">

            {/* Subject */}
            <div>
              <div className="mb-5">
                <h3 className="font-bold text-slate-900">
                  01. Select Your Subject
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  What would you like to practice today?
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {subjects.map((item) => {
                  const Icon = item.icon;
                  const selected = subject === item.name;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSubject(item.name)}
                      className={`relative flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-4 transition duration-200 hover:-translate-y-1 ${
                        selected
                          ? "border-purple-500 bg-purple-50 shadow-md shadow-purple-100"
                          : "border-slate-100 bg-white hover:border-purple-200 hover:bg-purple-50/40"
                      }`}
                    >
                      {selected && (
                        <FaCheckCircle className="absolute right-3 top-3 text-sm text-purple-600" />
                      )}

                      <Icon className={`text-3xl ${item.color}`} />

                      <span className={`text-center text-sm font-semibold ${
                        selected ? "text-purple-800" : "text-slate-700"
                      }`}>
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <div className="mb-5">
                <h3 className="font-bold text-slate-900">
                  02. Choose Difficulty
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Select the level that suits your preparation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    name: "Easy",
                    description: "Fundamental concepts",
                    active: "border-emerald-400 bg-emerald-50 text-emerald-700",
                  },
                  {
                    name: "Medium",
                    description: "Intermediate concepts",
                    active: "border-amber-400 bg-amber-50 text-amber-700",
                  },
                  {
                    name: "Hard",
                    description: "Advanced challenges",
                    active: "border-rose-400 bg-rose-50 text-rose-700",
                  },
                ].map((level) => (
                  <button
                    key={level.name}
                    type="button"
                    onClick={() => setDifficulty(level.name)}
                    className={`rounded-2xl border-2 p-5 text-left transition ${
                      difficulty === level.name
                        ? level.active
                        : "border-slate-100 bg-white text-slate-600 hover:border-purple-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{level.name}</span>

                      {difficulty === level.name && (
                        <FaCheckCircle />
                      )}
                    </div>

                    <p className="mt-2 text-xs opacity-75">
                      {level.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div>
              <div className="mb-5">
                <h3 className="font-bold text-slate-900">
                  03. Number of Questions
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  How many questions do you want in your quiz?
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[5, 10, 15, 20, 30].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`min-w-16 rounded-xl border-2 px-5 py-3 font-bold transition ${
                      questionCount === count
                        ? "border-purple-600 bg-purple-600 text-white shadow-md shadow-purple-200"
                        : "border-slate-200 bg-white text-slate-600 hover:border-purple-300 hover:text-purple-700"
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Type */}
            <div>
              <div className="mb-5">
                <h3 className="font-bold text-slate-900">
                  04. Question Format
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Choose the style of questions you want to practice.
                </p>
              </div>

              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              >
                <option value="Mixed">Mixed Questions</option>
                <option value="Conceptual">Conceptual</option>
                <option value="Output-based">Output Based</option>
                <option value="Scenario-based">Scenario Based</option>
                <option value="Coding logic">Coding Logic</option>
              </select>
            </div>

            {/* Selection Summary */}
            <div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-5">
              <h3 className="mb-4 text-sm font-bold text-purple-900">
                Your Quiz Summary
              </h3>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  ["Subject", subject],
                  ["Difficulty", difficulty],
                  ["Questions", questionCount],
                  ["Format", questionType],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs font-medium text-slate-500">
                      {label}
                    </p>
                    <p className="mt-1 break-words text-sm font-bold text-purple-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            {/* Generate */}
            <div>
              <button
                type="button"
                onClick={handleGenerateQuiz}
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Generating Your Quiz...
                  </>
                ) : (
                  <>
                    <FaBrain />
                    Generate My Quiz
                    <FaArrowRight />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-slate-400">
                Your quiz will be generated according to your selected preferences.
              </p>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Quiz;
