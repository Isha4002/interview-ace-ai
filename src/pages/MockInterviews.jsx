
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaLaptopCode,
  FaServer,
  FaLayerGroup,
  FaDatabase,
  FaMicrophone,
  FaArrowRight,
  FaClock,
  FaQuestionCircle,
  FaRobot,
  FaPlay,
  FaGraduationCap,
} from "react-icons/fa";

function MockInterviews() {
  const interviews = [
    {
      title: "Frontend Developer",
      questions: 15,
      level: "Beginner",
      duration: "15 Questions",
      description:
        "Practice HTML, CSS, JavaScript, React and frontend development concepts.",
      icon: FaLaptopCode,
      color: "purple",
      topics: ["HTML & CSS", "JavaScript", "React"],
    },
    {
      title: "Backend Developer",
      questions: 15,
      level: "Intermediate",
      duration: "15 Questions",
      description:
        "Test your knowledge of APIs, databases, server-side logic and backend systems.",
      icon: FaServer,
      color: "blue",
      topics: ["Node.js", "REST APIs", "Databases"],
    },
    {
      title: "Full Stack Developer",
      questions: 20,
      level: "Advanced",
      duration: "20 Questions",
      description:
        "Prepare for end-to-end development questions across frontend and backend.",
      icon: FaLayerGroup,
      color: "emerald",
      topics: ["Frontend", "Backend", "Integration"],
    },
    {
      title: "Data Scientist",
      questions: 20,
      level: "Advanced",
      duration: "20 Questions",
      description:
        "Explore machine learning, statistics, Python and data science fundamentals.",
      icon: FaDatabase,
      color: "orange",
      topics: ["Python", "Machine Learning", "Statistics"],
    },
  ];

  const colorStyles = {
    purple: {
      icon: "bg-purple-100 text-purple-600",
      border: "hover:border-purple-200",
      button: "hover:bg-purple-700",
    },
    blue: {
      icon: "bg-blue-100 text-blue-600",
      border: "hover:border-blue-200",
      button: "hover:bg-blue-700",
    },
    emerald: {
      icon: "bg-emerald-100 text-emerald-600",
      border: "hover:border-emerald-200",
      button: "hover:bg-emerald-700",
    },
    orange: {
      icon: "bg-orange-100 text-orange-600",
      border: "hover:border-orange-200",
      button: "hover:bg-orange-700",
    },
  };

  const levelStyles = {
    Beginner: "bg-emerald-50 text-emerald-700",
    Intermediate: "bg-amber-50 text-amber-700",
    Advanced: "bg-rose-50 text-rose-700",
  };

  const totalQuestions = interviews.reduce(
    (total, item) => total + item.questions,
    0
  );

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen px-6 py-8 lg:px-9">

        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-600">
            <FaMicrophone />
            AI Interview Workspace
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Mock Interviews
          </h1>

          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Practice role-based interviews and build confidence for your next opportunity.
          </p>
        </div>

        {/* Hero Banner */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#401477] via-[#6427B5] to-[#5548C8] p-7 text-white shadow-xl shadow-purple-200/60 md:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-purple-100">
                <FaGraduationCap />
                PREPARE. PRACTICE. PERFORM.
              </span>

              <h2 className="mt-5 text-2xl font-extrabold md:text-3xl">
                Your next interview starts here.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-purple-100 md:text-base">
                Experience role-based interview practice, improve your
                technical knowledge, and become more confident with every session.
              </p>

              <a
                href="#interview-roles"
                className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-purple-700 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
              >
                Explore Interview Roles
                <FaArrowRight />
              </a>
            </div>

            <div className="flex h-36 w-36 shrink-0 items-center justify-center self-center rounded-full border border-white/20 bg-white/10 md:h-40 md:w-40">
              <FaRobot className="text-7xl text-white" />
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        </section>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Available Roles",
              value: interviews.length,
              description: "Choose your interview path",
              icon: FaGraduationCap,
              color: "bg-purple-100 text-purple-600",
            },
            {
              title: "Interview Questions",
              value: totalQuestions,
              description: "Across all available roles",
              icon: FaQuestionCircle,
              color: "bg-blue-100 text-blue-600",
            },
            {
              title: "AI Interview Practice",
              value: "AI",
              description: "AI-powered interview experience",
              icon: FaRobot,
              color: "bg-emerald-100 text-emerald-600",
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
                </div>

                <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                  {item.value}
                </h3>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.title}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Interview Roles */}
        <section id="interview-roles">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Choose Your Interview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a role that matches your career goals.
            </p>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {interviews.map((item) => {
              const Icon = item.icon;
              const styles = colorStyles[item.color];

              return (
                <div
                  key={item.title}
                  className={`group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${styles.border}`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.icon}`}>
                      <Icon className="text-2xl" />
                    </div>

                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${levelStyles[item.level]}`}>
                      {item.level}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-5 text-xs font-medium text-slate-500">
                    <span className="flex items-center gap-2">
                      <FaQuestionCircle className="text-purple-500" />
                      {item.questions} Questions
                    </span>

                    <span className="flex items-center gap-2">
                      <FaClock className="text-purple-500" />
                      Practice Session
                    </span>
                  </div>

                  <Link
                    to="/interview-session"
                    state={{ role: item.title }}
                    className={`mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-purple-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-purple-100 transition ${styles.button}`}
                  >
                    <FaPlay className="text-xs" />
                    Start Interview
                    <FaArrowRight className="ml-auto transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Tip */}
        <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50/70 p-5">
          <div className="flex items-start gap-3">
            <FaGraduationCap className="mt-1 text-xl text-purple-600" />

            <div>
              <h3 className="font-bold text-purple-900">
                Interview Preparation Tip
              </h3>

              <p className="mt-1 text-sm leading-6 text-purple-700">
                Practice explaining your thought process clearly. Strong
                communication is just as important as technical knowledge.
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default MockInterviews;
