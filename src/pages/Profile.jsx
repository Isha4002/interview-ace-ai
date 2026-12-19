
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/api";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";

import {
  FaUser,
  FaEnvelope,
  FaCode,
  FaRobot,
  FaClipboardList,
  FaFire,
  FaEdit,
  FaSignOutAlt,
  FaArrowRight,
  FaGraduationCap,
  FaShieldAlt,
  FaCalendarAlt,
  FaTimes,
  FaSave,
  FaSpinner,
  FaChartLine,
  FaCheckCircle,
} from "react-icons/fa";

function Profile() {
  const navigate = useNavigate();
  const { user, setUser, logout } = useContext(AuthContext);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);
  const [quizzesTaken, setQuizzesTaken] = useState(
    Number(user?.quizzesTaken || 0)
  );

  useEffect(() => {
    setName(user?.name || "");
  }, [user]);

  useEffect(() => {
    const fetchQuizHistory = async () => {
      try {
        const response = await API.get("/quiz/history");
        setQuizzesTaken(response.data.quizzesTaken || 0);
      } catch (error) {
        console.error("Failed to fetch quiz count:", error);
      }
    };

    fetchQuizHistory();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleUpdateProfile = async () => {
    if (!name.trim()) {
      alert("Name cannot be empty.");
      return;
    }

    try {
      setSaving(true);

      const res = await API.put("/auth/profile", {
        name: name.trim(),
      });

      setUser(res.data.user);
      setEditing(false);
      alert("Profile Updated Successfully 🎉");
    } catch (error) {
      console.error("Profile update error:", error);

      alert(
        error.response?.data?.message ||
        "Profile update failed."
      );
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7FC]">
        <div className="text-center">
          <FaSpinner className="animate-spin text-3xl text-purple-600 mx-auto mb-3" />
          <p className="text-purple-600 font-semibold">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "DSA Problems Solved",
      value: user.dsaSolved || 0,
      icon: FaCode,
      color: "text-purple-600",
      bg: "bg-purple-100",
      description: "Coding progress",
    },
    {
      title: "Mock Interviews",
      value: user.mockInterviews || 0,
      icon: FaRobot,
      color: "text-blue-600",
      bg: "bg-blue-100",
      description: "Interview practice",
    },
    {
      title: "Quizzes Taken",
      value: quizzesTaken,
      icon: FaClipboardList,
      color: "text-orange-600",
      bg: "bg-orange-100",
      description: "Knowledge checks",
    },
    {
      title: "Day Streak",
      value: user.streak || 0,
      icon: FaFire,
      color: "text-red-600",
      bg: "bg-red-100",
      description: "Consistency tracker",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen p-5 sm:p-8">

        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-purple-600 text-sm font-semibold mb-2">
              <FaUser />
              ACCOUNT SETTINGS
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              My Profile
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your account and track your learning journey.
            </p>
          </div>

          <button
            onClick={() => navigate("/settings")}
            className="flex items-center gap-2 bg-white border border-gray-200 px-5 py-3 rounded-xl text-gray-700 font-semibold hover:border-purple-300 hover:text-purple-600 transition"
          >
            Account Settings
            <FaArrowRight />
          </button>
        </div>

        {/* Profile Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5427C8] via-[#6839D8] to-[#8870F0] p-7 sm:p-9 text-white shadow-xl shadow-purple-200 mb-8">

          <div className="absolute -right-12 -top-20 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute right-48 -bottom-28 w-64 h-64 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-center gap-6">

            <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center text-5xl font-bold shadow-lg">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-purple-100 text-sm font-semibold mb-2">
                <FaGraduationCap />
                INTERVIEWACE AI MEMBER
              </div>

              <h2 className="text-3xl font-bold">
                {user.name}
              </h2>

              <p className="text-purple-100 mt-2 flex items-center justify-center sm:justify-start gap-2">
                <FaEnvelope />
                {user.email}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">
                <span className="px-4 py-1.5 rounded-full bg-white/20 text-sm font-medium capitalize">
                  {user.role || "Student"}
                </span>

                <span className="px-4 py-1.5 rounded-full bg-white/20 text-sm font-medium flex items-center gap-2">
                  <FaShieldAlt />
                  Active Account
                </span>
              </div>
            </div>

            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-2 bg-white text-purple-700 px-5 py-3 rounded-xl font-bold hover:bg-purple-50 transition shadow-lg"
            >
              <FaEdit />
              Edit Profile
            </button>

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
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center text-xl`}>
                    <Icon />
                  </div>

                  <FaChartLine className="text-gray-300 text-lg" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mt-5">
                  {stat.value}
                </h3>

                <p className="text-sm font-semibold text-gray-700 mt-1">
                  {stat.title}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  {stat.description}
                </p>
              </div>
            );
          })}

        </section>

        {/* Account Information and Actions */}
        <section className="grid lg:grid-cols-2 gap-6 mb-8">

          {/* Account Information */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Account Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Your personal account details
                </p>
              </div>

              <div className="w-11 h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <FaUser className="text-lg" />
              </div>
            </div>

            <div className="space-y-4">

              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                <div className="w-11 h-11 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                  <FaUser />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400 font-medium">
                    FULL NAME
                  </p>

                  <p className="font-semibold text-gray-800 mt-1 break-words">
                    {user.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                <div className="w-11 h-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <FaEnvelope />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400 font-medium">
                    EMAIL ADDRESS
                  </p>

                  <p className="font-semibold text-gray-800 mt-1 break-all">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                <div className="w-11 h-11 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                  <FaShieldAlt />
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-medium">
                    ACCOUNT ROLE
                  </p>

                  <p className="font-semibold text-gray-800 mt-1 capitalize">
                    {user.role || "Student"}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Quick Actions
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Manage your account and preparation
              </p>
            </div>

            <div className="space-y-4">

              <button
                onClick={() => setEditing(true)}
                className="w-full flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50 transition group text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-lg">
                    <FaEdit />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      Edit Personal Details
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Update your profile name
                    </p>
                  </div>
                </div>

                <FaArrowRight className="text-gray-400 group-hover:text-purple-600 transition" />
              </button>

              <button
                onClick={() => navigate("/progress")}
                className="w-full flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50 transition group text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-lg">
                    <FaChartLine />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      View My Progress
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Explore your performance analytics
                    </p>
                  </div>
                </div>

                <FaArrowRight className="text-gray-400 group-hover:text-purple-600 transition" />
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-between gap-4 p-4 rounded-xl border border-red-100 hover:border-red-200 hover:bg-red-50 transition group text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-red-100 text-red-500 rounded-xl flex items-center justify-center text-lg">
                    <FaSignOutAlt />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      Logout
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Sign out of your account
                    </p>
                  </div>
                </div>

                <FaArrowRight className="text-gray-400 group-hover:text-red-500 transition" />
              </button>

            </div>
          </div>

        </section>

        {/* Profile Information Footer */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
              <FaCheckCircle />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">
                Your learning journey matters.
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Keep practicing and building your interview skills.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-800 transition"
          >
            Go to Dashboard
            <FaArrowRight />
          </button>

        </div>

        <div className="text-center text-sm text-gray-400 mt-8 pb-4">
          InterviewAce AI · Your journey to interview success 🚀
        </div>

      </main>

      {/* Edit Profile Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-gray-950/50 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">

            <div className="bg-gradient-to-r from-[#5427C8] to-[#8870F0] px-6 py-6 text-white flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  Edit Profile
                </h2>

                <p className="text-purple-100 text-sm mt-1">
                  Update your personal information
                </p>
              </div>

              <button
                onClick={() => {
                  setName(user.name || "");
                  setEditing(false);
                }}
                disabled={saving}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition disabled:opacity-50"
                aria-label="Close edit profile"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500" />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !saving) {
                      handleUpdateProfile();
                    }
                  }}
                  className="w-full border border-gray-200 bg-gray-50 pl-11 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition"
                  placeholder="Enter your full name"
                  maxLength={60}
                  autoFocus
                />
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Your updated name will appear across your account.
              </p>

              <div className="flex gap-3 mt-7">

                <button
                  onClick={handleUpdateProfile}
                  disabled={saving || !name.trim()}
                  className="flex-1 flex items-center justify-center gap-2 bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Save Changes
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setName(user.name || "");
                    setEditing(false);
                  }}
                  disabled={saving}
                  className="px-5 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition disabled:opacity-50"
                >
                  Cancel
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Profile;
