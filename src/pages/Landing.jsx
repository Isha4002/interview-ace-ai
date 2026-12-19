
import { Link } from "react-router-dom";
import {
  FaRobot,
  FaArrowRight,
  FaCode,
  FaMicrophone,
  FaBrain,
  FaFileAlt,
  FaChartLine,
  FaCheckCircle,
  FaPlay,
  FaStar,
  FaGraduationCap,
  FaLaptopCode,
} from "react-icons/fa";
import hero from "../assets/hero.svg";

function Landing() {
  const features = [
    {
      icon: <FaCode />,
      title: "DSA Practice",
      description:
        "Solve coding problems, practice algorithms and improve your problem-solving skills.",
      color: "bg-violet-100 text-violet-700",
    },
    {
      icon: <FaMicrophone />,
      title: "AI Mock Interviews",
      description:
        "Prepare for real interviews with AI-powered questions and answer feedback.",
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      icon: <FaBrain />,
      title: "Technical Quizzes",
      description:
        "Test your knowledge with interactive quizzes across important technical subjects.",
      color: "bg-blue-100 text-blue-700",
    },
    {
      icon: <FaFileAlt />,
      title: "Resume Analyzer",
      description:
        "Analyze your resume and discover opportunities to improve your profile.",
      color: "bg-pink-100 text-pink-700",
    },
    {
      icon: <FaGraduationCap />,
      title: "Learning Roadmaps",
      description:
        "Follow structured learning paths and build your technical knowledge step by step.",
      color: "bg-orange-100 text-orange-700",
    },
    {
      icon: <FaChartLine />,
      title: "Progress Tracking",
      description:
        "Monitor your preparation, track your activity and understand your progress.",
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9FF] text-slate-900 overflow-hidden">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-200">
              <FaRobot className="text-white text-xl" />
            </div>

            <span className="text-xl font-extrabold tracking-tight">
              InterviewAce <span className="text-purple-600">AI</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-9 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-purple-600 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-purple-600 transition">
              How It Works
            </a>
            <a href="#why-us" className="hover:text-purple-600 transition">
              Why InterviewAce
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden sm:block px-4 py-2.5 text-sm font-bold text-slate-700 hover:text-purple-700 transition"
            >
              Log In
            </Link>

            <Link
              to="/signup"
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 text-white text-sm font-bold shadow-lg shadow-purple-200 hover:shadow-purple-300 hover:-translate-y-0.5 transition"
            >
              Get Started <FaArrowRight className="inline ml-1" />
            </Link>
          </div>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative">
        <div className="absolute -top-40 -right-40 w-[550px] h-[550px] rounded-full bg-purple-200/40 blur-[110px]" />
        <div className="absolute top-40 -left-40 w-[400px] h-[400px] rounded-full bg-indigo-100/60 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-24">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* HERO CONTENT */}
            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200 text-purple-700 text-xs sm:text-sm font-bold mb-7">
                <FaStar className="text-purple-500" />
                YOUR PERSONAL AI INTERVIEW COMPANION
              </div>

              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight">
                Your Dream Job.
                <br />
                Your Preparation.
                <br />
                <span className="bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Your Success.
                </span>
              </h1>

              <p className="text-lg text-slate-500 mt-7 max-w-xl leading-8">
                Everything you need to prepare for technical interviews
                in one place. Practice DSA, take AI mock interviews,
                test your knowledge and build a stronger resume.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <Link
                  to="/signup"
                  className="px-7 py-4 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 text-white font-bold shadow-xl shadow-purple-200 hover:shadow-purple-300 hover:-translate-y-1 transition"
                >
                  Start Preparing Free
                  <FaArrowRight className="inline ml-3" />
                </Link>

                <a
                  href="#features"
                  className="px-7 py-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold hover:border-purple-300 hover:text-purple-700 transition flex items-center gap-3 shadow-sm"
                >
                  <FaPlay className="text-purple-600 text-sm" />
                  Explore Features
                </a>

              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-9 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  AI-powered preparation
                </span>
                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  All-in-one platform
                </span>
              </div>

            </div>

            {/* HERO VISUAL */}
            <div className="relative">

              <div className="absolute inset-8 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full blur-[80px] opacity-40" />

              <div className="relative bg-white/70 border border-white rounded-[2rem] shadow-2xl shadow-purple-200/60 p-5 sm:p-8 backdrop-blur-xl">

                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs font-bold text-purple-600 uppercase tracking-widest">
                      InterviewAce AI
                    </p>
                    <h3 className="text-xl font-extrabold mt-1">
                      Your Preparation Hub
                    </h3>
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center">
                    <FaRobot className="text-purple-700 text-xl" />
                  </div>
                </div>

                <img
                  src={hero}
                  alt="AI interview preparation"
                  className="w-full max-h-[290px] object-contain"
                />

                <div className="grid grid-cols-2 gap-3 mt-5">

                  <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4">
                    <FaCode className="text-purple-600 text-xl mb-2" />
                    <p className="font-bold text-slate-800 text-sm">
                      DSA Practice
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Improve coding skills
                    </p>
                  </div>

                  <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
                    <FaMicrophone className="text-indigo-600 text-xl mb-2" />
                    <p className="font-bold text-slate-800 text-sm">
                      Mock Interviews
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Practice with AI
                    </p>
                  </div>

                </div>

                <div className="absolute -right-4 top-24 hidden sm:flex items-center gap-3 bg-white rounded-2xl p-3 shadow-xl border border-purple-100">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <FaCheckCircle className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Keep improving</p>
                    <p className="text-[10px] text-slate-400">
                      One step at a time
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FEATURE INTRO */}
      <section id="features" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center max-w-2xl mx-auto mb-16">

            <span className="text-purple-700 font-bold text-sm uppercase tracking-[3px]">
              Everything in one place
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold mt-4">
              Prepare for every
              <span className="text-purple-600"> opportunity.</span>
            </h2>

            <p className="text-slate-500 mt-5 leading-7">
              From your first coding problem to your final interview,
              access the tools you need to become interview-ready.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-[#FAF9FF] border border-slate-100 rounded-3xl p-7 hover:bg-white hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/70 hover:-translate-y-2 transition duration-300"
              >

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${feature.color} group-hover:scale-110 transition`}>
                  {feature.icon}
                </div>

                <h3 className="text-xl font-extrabold mt-6">
                  {feature.title}
                </h3>

                <p className="text-slate-500 text-sm leading-7 mt-3">
                  {feature.description}
                </p>

                <div className="mt-6 text-purple-700 text-sm font-bold flex items-center gap-2">
                  Explore your potential
                  <FaArrowRight className="group-hover:translate-x-2 transition" />
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-[#F7F5FF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">
            <span className="text-purple-700 font-bold text-sm uppercase tracking-[3px]">
              Simple and effective
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold mt-4">
              Your preparation journey
            </h2>

            <p className="text-slate-500 mt-4">
              Start small. Practice consistently. Grow with confidence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                number: "01",
                title: "Create Your Account",
                text: "Set up your account and access your personal preparation dashboard.",
                icon: <FaRobot />,
              },
              {
                number: "02",
                title: "Practice and Learn",
                text: "Solve DSA questions, take quizzes and practice mock interviews.",
                icon: <FaLaptopCode />,
              },
              {
                number: "03",
                title: "Track Your Growth",
                text: "Review your progress and identify where you can improve.",
                icon: <FaChartLine />,
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative bg-white rounded-3xl p-8 border border-purple-100 shadow-sm hover:shadow-xl hover:shadow-purple-100 transition"
              >
                <div className="flex justify-between items-center">
                  <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-2xl">
                    {step.icon}
                  </div>

                  <span className="text-4xl font-black text-purple-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold mt-7">
                  {step.title}
                </h3>

                <p className="text-slate-500 leading-7 mt-3 text-sm">
                  {step.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="bg-gradient-to-br from-[#21103F] via-[#35156A] to-[#27216F] rounded-[2rem] p-9 sm:p-14 lg:p-16 relative overflow-hidden">

            <div className="absolute -right-24 -top-24 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl" />
            <div className="absolute -left-20 -bottom-28 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

              <div className="text-white">
                <span className="text-purple-300 font-bold text-sm uppercase tracking-[3px]">
                  Built for your next opportunity
                </span>

                <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-5">
                  Don't just prepare.
                  <br />
                  <span className="text-purple-300">
                    Prepare with purpose.
                  </span>
                </h2>

                <p className="text-purple-100/80 mt-6 leading-8 max-w-lg">
                  Make your preparation more structured with coding
                  practice, AI-assisted interviews, quizzes and
                  personalized progress tracking.
                </p>
              </div>

              <div className="relative bg-white/10 border border-white/20 rounded-3xl p-7 sm:p-9 backdrop-blur-lg">

                {[
                  "Practice technical coding questions",
                  "Prepare with AI mock interviews",
                  "Test your technical knowledge",
                  "Analyze and improve your resume",
                  "Track your preparation journey",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 py-3 text-white">
                    <FaCheckCircle className="text-green-300 shrink-0" />
                    <span className="text-sm sm:text-base font-medium">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-[#FAF9FF]">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-100 flex items-center justify-center mb-7">
            <FaRobot className="text-purple-700 text-3xl" />
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Ready to take the
            <span className="text-purple-600"> next step?</span>
          </h2>

          <p className="text-slate-500 mt-5 text-lg leading-8">
            Start your interview preparation journey with InterviewAce AI.
          </p>

          <Link
            to="/signup"
            className="inline-flex items-center gap-3 mt-9 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 text-white font-bold shadow-xl shadow-purple-200 hover:-translate-y-1 hover:shadow-purple-300 transition"
          >
            Create Your Free Account
            <FaArrowRight />
          </Link>

          <p className="text-xs text-slate-400 mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-700 font-bold hover:underline">
              Sign in here
            </Link>
          </p>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#17102B] text-white py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                <FaRobot className="text-xl" />
              </div>
              <span className="text-lg font-extrabold">
                InterviewAce <span className="text-purple-400">AI</span>
              </span>
            </Link>

            <div className="flex flex-wrap justify-center gap-7 text-sm text-gray-400">
              <a href="#features" className="hover:text-white transition">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-white transition">
                How It Works
              </a>
              <Link to="/login" className="hover:text-white transition">
                Login
              </Link>
              <Link to="/signup" className="hover:text-white transition">
                Sign Up
              </Link>
            </div>

          </div>

          <div className="border-t border-white/10 mt-8 pt-7 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} InterviewAce AI. Built to help you prepare for your next opportunity.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Landing;
