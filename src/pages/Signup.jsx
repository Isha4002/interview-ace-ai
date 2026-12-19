
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaRobot,
  FaCode,
  FaMicrophone,
  FaBrain,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signup(
        formData.name,
        formData.email,
        formData.password
      );

      alert("Account Created Successfully 🎉");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Signup Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#100923]">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Dark purple overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#100923]/95 via-[#241044]/85 to-[#100923]/95" />

      {/* Background lighting */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/30 rounded-full blur-[120px]" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-2 gap-12 items-center">

        {/* Left information section */}
        <div className="text-white hidden md:block">

          <div className="flex items-center gap-3 mb-12">
            <div className="bg-purple-600 p-3 rounded-xl shadow-lg shadow-purple-900/50">
              <FaRobot className="text-2xl" />
            </div>

            <span className="text-2xl font-bold tracking-wide">
              InterviewAce <span className="text-purple-400">AI</span>
            </span>
          </div>

          <p className="text-purple-300 uppercase tracking-[4px] text-sm font-semibold mb-5">
            Start your journey today
          </p>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
            Your Future.
            <br />
            <span className="text-purple-400">
              Your Preparation.
            </span>
          </h1>

          <p className="text-gray-300 text-lg mt-7 leading-relaxed max-w-lg">
            Build the skills, confidence, and knowledge you need
            to stand out in your next technical interview.
            Your preparation journey starts here.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <FaCode className="text-purple-300 text-xl" />
              </div>

              <div>
                <h3 className="font-semibold">Practice DSA</h3>
                <p className="text-sm text-gray-400">
                  Strengthen your coding and problem-solving skills.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <FaMicrophone className="text-purple-300 text-xl" />
              </div>

              <div>
                <h3 className="font-semibold">Mock Interviews</h3>
                <p className="text-sm text-gray-400">
                  Get comfortable with real interview scenarios.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <FaBrain className="text-purple-300 text-xl" />
              </div>

              <div>
                <h3 className="font-semibold">Track Your Growth</h3>
                <p className="text-sm text-gray-400">
                  Understand your progress and improve every day.
                </p>
              </div>
            </div>

          </div>

          <div className="flex items-center gap-2 mt-12 text-sm text-gray-400">
            <FaCheckCircle className="text-green-400" />
            One step closer to your dream opportunity.
          </div>
        </div>

        {/* Signup card */}
        <div className="w-full max-w-md mx-auto">

          {/* Mobile logo */}
          <div className="flex md:hidden items-center justify-center gap-3 mb-8 text-white">
            <FaRobot className="text-purple-400 text-3xl" />
            <span className="text-2xl font-bold">
              InterviewAce <span className="text-purple-400">AI</span>
            </span>
          </div>

          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/40 p-8 sm:p-10 border border-white/30">

            <div className="text-center mb-8">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-100 flex items-center justify-center mb-5">
                <FaRobot className="text-purple-600 text-3xl" />
              </div>

              <h2 className="text-3xl font-extrabold text-gray-900">
                Create Account
              </h2>

              <p className="text-gray-500 mt-3">
                Join InterviewAce AI and start preparing smarter.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    minLength={6}
                    autoComplete="new-password"
                    required
                    className="w-full bg-gray-50 border border-gray-200 p-4 pr-20 rounded-xl outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-purple-600 hover:text-purple-800"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Use at least 6 characters.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-700 to-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-purple-200 hover:shadow-purple-300 hover:scale-[1.01] transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <FaArrowRight />}
              </button>

            </form>

            <div className="flex items-center gap-3 my-7">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                Begin your journey
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <p className="text-center text-gray-600">
              Already have an account?

              <Link
                to="/login"
                className="text-purple-700 font-bold ml-2 hover:text-purple-900"
              >
                Sign In
              </Link>
            </p>

          </div>

          <p className="text-center text-gray-400 text-xs mt-6">
            © {new Date().getFullYear()} InterviewAce AI. Keep learning. Keep growing.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;
