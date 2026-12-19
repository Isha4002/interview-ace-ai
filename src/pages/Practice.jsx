
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCode,
  FaSearch,
  FaCheckCircle,
  FaLayerGroup,
  FaArrowRight,
  FaFilter,
  FaRedo,
  FaChartLine,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import questions from "../data/questions";

function Practice() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [topic, setTopic] = useState("All");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const solved = user?.dsaSolved || 0;

  const progress = Math.min(
    100,
    Math.round((solved / questions.length) * 100)
  );

  const topics = useMemo(
    () => [...new Set(questions.map((q) => q.topic))].sort(),
    []
  );

  const difficultyCounts = {
    All: questions.length,
    Easy: questions.filter((q) => q.difficulty === "Easy").length,
    Medium: questions.filter((q) => q.difficulty === "Medium").length,
    Hard: questions.filter((q) => q.difficulty === "Hard").length,
  };

  const filtered = questions.filter((q) => {
    const matchesSearch = q.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDifficulty =
      filter === "All" || q.difficulty === filter;

    const matchesTopic =
      topic === "All" || q.topic === topic;

    return matchesSearch && matchesDifficulty && matchesTopic;
  });

  const difficultyStyle = {
    Easy: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Medium: "bg-amber-50 text-amber-700 border-amber-100",
    Hard: "bg-rose-50 text-rose-700 border-rose-100",
  };

  const clearFilters = () => {
    setSearch("");
    setFilter("All");
    setTopic("All");
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      <Sidebar />

      <main className="min-h-screen ml-64 px-6 py-8 lg:px-9">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-600">
              <FaCode />
              Coding Workspace
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              DSA Practice
            </h1>

            <p className="mt-2 text-sm text-slate-500 md:text-base">
              Build problem-solving skills, one challenge at a time.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="rounded-xl border border-purple-100 bg-white px-5 py-3 text-sm font-semibold text-purple-700 shadow-sm transition hover:bg-purple-50"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Hero Progress Card */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#401477] via-[#6427B5] to-[#5548C8] p-7 text-white shadow-xl shadow-purple-200/60 md:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-purple-100">
                <FaLayerGroup />
                YOUR CODING JOURNEY
              </span>

              <h2 className="mt-5 text-2xl font-extrabold md:text-3xl">
                Become better with every problem.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-purple-100 md:text-base">
                Practice data structures and algorithms, improve your logic,
                and prepare for technical interviews with structured challenges.
              </p>

              <a
                href="#problems"
                className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-purple-700 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
              >
                Explore Problems
                <FaArrowRight />
              </a>
            </div>

            <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center self-center rounded-full border-4 border-white/20 bg-white/10 md:h-40 md:w-40">
              <span className="text-4xl font-extrabold">{progress}%</span>
              <span className="mt-1 text-xs font-medium text-purple-100">
                Completed
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        </section>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Questions",
              value: questions.length,
              icon: FaCode,
              color: "bg-purple-100 text-purple-600",
              note: "Available challenges",
            },
            {
              title: "Solved Questions",
              value: solved,
              icon: FaCheckCircle,
              color: "bg-emerald-100 text-emerald-600",
              note: "Keep up the progress",
            },
            {
              title: "Easy Problems",
              value: difficultyCounts.Easy,
              icon: FaLayerGroup,
              color: "bg-blue-100 text-blue-600",
              note: "Build your foundation",
            },
            {
              title: "Medium + Hard",
              value: difficultyCounts.Medium + difficultyCounts.Hard,
              icon: FaCode,
              color: "bg-orange-100 text-orange-600",
              note: "Challenge yourself",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon className="text-xl" />
                  </div>
                  <FaChartPlaceholder />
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

        {/* Difficulty Selection */}
        <section className="mb-9">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-900">
              Choose Your Difficulty
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select a level to find challenges that match your skills.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {["Easy", "Medium", "Hard"].map((level) => {
              const selected = filter === level;

              const styles = {
                Easy: {
                  bg: "bg-emerald-50",
                  icon: "text-emerald-600",
                  border: "border-emerald-200",
                },
                Medium: {
                  bg: "bg-amber-50",
                  icon: "text-amber-600",
                  border: "border-amber-200",
                },
                Hard: {
                  bg: "bg-rose-50",
                  icon: "text-rose-600",
                  border: "border-rose-200",
                },
              };

              return (
                <button
                  key={level}
                  onClick={() => setFilter(selected ? "All" : level)}
                  className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:shadow-md ${
                    selected
                      ? `${styles[level].border} bg-white ring-2 ring-purple-100 shadow-md`
                      : "border-slate-100 bg-white shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{level}</span>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${styles[level].bg} ${styles[level].icon}`}>
                      <FaCode />
                    </span>
                  </div>

                  <p className="mt-3 text-3xl font-extrabold text-slate-900">
                    {difficultyCounts[level]}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {selected ? "Click to clear selection" : `Explore ${level.toLowerCase()} challenges`}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Problem Explorer */}
        <section id="problems">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Explore Coding Challenges
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter problems by title, topic, or difficulty.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="grid gap-4 md:grid-cols-[1fr_230px]">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search problems by name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div className="relative">
                <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                >
                  <option value="All">All Topics</option>
                  {topics.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {["All", "Easy", "Medium", "Hard"].map((level) => (
                <button
                  key={level}
                  onClick={() => setFilter(level)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    filter === level
                      ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                      : "bg-slate-100 text-slate-600 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                  {level} ({difficultyCounts[level]})
                </button>
              ))}

              <button
                onClick={clearFilters}
                className="ml-auto inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
              >
                <FaRedo />
                Reset Filters
              </button>
            </div>
          </div>

          {/* Results Header */}
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">
              Coding Challenges
            </h3>

            <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
              {filtered.length} found
            </span>
          </div>

          {/* Problem List */}
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            {filtered.map((q, index) => (
              <div
                key={q.id}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 transition last:border-0 hover:bg-purple-50/40"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-sm font-extrabold text-purple-700">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0">
                    <h4 className="truncate font-bold text-slate-800">
                      {q.title}
                    </h4>

                    <p className="mt-1 text-xs font-medium text-purple-600">
                      {q.topic}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${difficultyStyle[q.difficulty] || "bg-slate-100 text-slate-600 border-slate-200"}`}>
                    {q.difficulty}
                  </span>

                  <Link
                    to={`/problem/${q.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-purple-700 hover:shadow-md"
                  >
                    Solve
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-2xl text-purple-500">
                  <FaSearch />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-800">
                  No problems found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}

function FaChartPlaceholder() {
  return (
    <span className="text-slate-200">
      <FaChartLineIcon />
    </span>
  );
}

function FaChartLineIcon() {
  return <FaChartLine />;
}

export default Practice;
