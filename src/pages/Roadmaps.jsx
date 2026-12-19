
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaLaptopCode,
  FaServer,
  FaLayerGroup,
  FaDatabase,
  FaJava,
  FaPython,
  FaArrowRight,
  FaGraduationCap,
  FaBookOpen,
  FaRoute,
  FaCheckCircle,
} from "react-icons/fa";

function Roadmaps() {
  const roadmaps = [
    {
      title: "Frontend Developer",
      tech: "HTML, CSS, JavaScript, React",
      progress: 65,
      icon: FaLaptopCode,
      color: "purple",
      description: "Build responsive interfaces and modern web applications.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Backend Developer",
      tech: "Node.js, Express, MongoDB",
      progress: 40,
      icon: FaServer,
      color: "blue",
      description: "Learn server-side development, APIs and database management.",
      skills: ["Node.js", "Express", "MongoDB"],
    },
    {
      title: "Full Stack Developer",
      tech: "MERN Stack",
      progress: 50,
      icon: FaLayerGroup,
      color: "emerald",
      description: "Master both frontend and backend development.",
      skills: ["MongoDB", "Express", "React", "Node.js"],
    },
    {
      title: "Data Scientist",
      tech: "Python, ML, Data Analysis",
      progress: 30,
      icon: FaDatabase,
      color: "orange",
      description: "Explore data analysis, statistics and machine learning.",
      skills: ["Python", "Statistics", "Machine Learning"],
    },
    {
      title: "Java Developer",
      tech: "Java, Spring Boot, MySQL",
      progress: 55,
      icon: FaJava,
      color: "rose",
      description: "Develop Java applications and backend services.",
      skills: ["Java", "Spring Boot", "MySQL"],
    },
    {
      title: "Python Developer",
      tech: "Python, Django, APIs",
      progress: 45,
      icon: FaPython,
      color: "amber",
      description: "Build applications and APIs using Python frameworks.",
      skills: ["Python", "Django", "REST APIs"],
    },
  ];

  const colorStyles = {
    purple: "bg-purple-100 text-purple-600",
    blue: "bg-blue-100 text-blue-600",
    emerald: "bg-emerald-100 text-emerald-600",
    orange: "bg-orange-100 text-orange-600",
    rose: "bg-rose-100 text-rose-600",
    amber: "bg-amber-100 text-amber-600",
  };

  const averageProgress = Math.round(
    roadmaps.reduce((total, item) => total + item.progress, 0) /
      roadmaps.length
  );

  const completedCount = roadmaps.filter(
    (item) => item.progress === 100
  ).length;

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen px-6 py-8 lg:px-9">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-600">
            <FaRoute />
            Learning Workspace
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Learning Roadmaps
          </h1>

          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Follow structured learning paths and build skills for your dream career.
          </p>
        </div>

        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#401477] via-[#6427B5] to-[#5548C8] p-7 text-white shadow-xl shadow-purple-200/60 md:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-purple-100">
                <FaGraduationCap />
                YOUR CAREER JOURNEY
              </span>

              <h2 className="mt-5 text-2xl font-extrabold md:text-3xl">
                Turn your learning into a career.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-purple-100 md:text-base">
                Choose a career path, explore essential technologies, and
                follow a structured journey toward becoming interview-ready.
              </p>
            </div>

            <div className="flex h-36 w-36 shrink-0 items-center justify-center self-center rounded-full border border-white/20 bg-white/10 md:h-40 md:w-40">
              <FaGraduationCap className="text-7xl text-white" />
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        </section>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Available Roadmaps",
              value: roadmaps.length,
              note: "Explore career paths",
              icon: FaRoute,
              color: "bg-purple-100 text-purple-600",
            },
            {
              title: "Average Progress",
              value: `${averageProgress}%`,
              note: "Across all roadmaps",
              icon: FaBookOpen,
              color: "bg-blue-100 text-blue-600",
            },
            {
              title: "Completed Paths",
              value: completedCount,
              note: "Fully completed roadmaps",
              icon: FaCheckCircle,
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

        {/* Roadmap Cards */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Choose Your Career Path
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a roadmap to explore its learning journey.
            </p>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {roadmaps.map((roadmap) => {
              const Icon = roadmap.icon;

              return (
                <div
                  key={roadmap.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${colorStyles[roadmap.color]}`}>
                      <Icon className="text-2xl" />
                    </div>

                    <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700">
                      {roadmap.progress}% Complete
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                    {roadmap.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {roadmap.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {roadmap.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Progress */}
                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">
                        Learning Progress
                      </span>

                      <span className="text-sm font-bold text-purple-700">
                        {roadmap.progress}%
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 transition-all duration-500"
                        style={{ width: `${roadmap.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-xs font-medium text-slate-400">
                      {roadmap.tech}
                    </span>

                    <Link
                      to="/roadmap-details"
                      state={{ roadmap: roadmap.title }}
                      className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-purple-700"
                    >
                      View Roadmap
                      <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>
    </div>
  );
}

export default Roadmaps;
