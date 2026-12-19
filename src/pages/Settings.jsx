
import { useState, useContext, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import {
  FaUser,
  FaEnvelope,
  FaShieldAlt,
  FaLock,
  FaCheckCircle,
  FaExclamationCircle,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaKey,
  FaUserCircle,
  FaInfoCircle,
} from "react-icons/fa";

function Settings() {
  const { user, setUser } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordSaving, setPasswordSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
    setName(user?.name || "");
  }, [user]);

  // Update profile
  const handleSave = async () => {
    if (!name.trim()) {
      setError("Name cannot be empty.");
      setMessage("");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await API.put("/auth/profile", {
        name: name.trim(),
      });

      setUser(response.data.user);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Change password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    try {
      setPasswordSaving(true);

      const response = await API.put("/auth/change-password", {
        currentPassword,
        newPassword,
        confirmPassword,
      });

      setPasswordMessage(
        response.data.message || "Password changed successfully!"
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {
      setPasswordError(
        err.response?.data?.message ||
          "Unable to change password."
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const inputClass =
    "w-full bg-[#F9F8FC] border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-800 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100 placeholder:text-gray-400";

  const passwordInputClass =
    "w-full bg-[#F9F8FC] border border-gray-200 rounded-xl pl-4 pr-12 py-3.5 text-sm text-gray-800 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100 placeholder:text-gray-400";

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7F7FC] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-purple-600 font-semibold mt-4">
            Loading settings...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-9">
        <div className="max-w-6xl mx-auto">

          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-[0.18em] mb-3">
              <FaShieldAlt />
              Account Management
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Settings
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your personal information and account security.
            </p>
          </div>

          {/* Profile Banner */}
          <section className="relative overflow-hidden bg-gradient-to-r from-[#4F35B8] via-[#6849D8] to-[#8060E9] rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-purple-200 mb-8">
            <div className="absolute -right-16 -top-24 w-64 h-64 rounded-full bg-white/10" />
            <div className="absolute right-40 -bottom-32 w-64 h-64 rounded-full bg-white/10" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-4xl font-bold shrink-0">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <div className="flex-1">
                <p className="text-purple-100 text-xs font-bold uppercase tracking-wider">
                  Your Account
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                  {user.name || "Student"}
                </h2>

                <p className="text-purple-100 text-sm mt-1 break-all">
                  {user.email}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-white/15 border border-white/20 px-3 py-1.5 rounded-full text-xs font-semibold">
                    {user.role || "Student"}
                  </span>

                  <span className="bg-green-400/20 border border-green-200/20 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
                    Account Active
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/10 items-center justify-center text-2xl">
                <FaUserCircle />
              </div>
            </div>
          </section>

          {/* Main Settings Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Profile Overview */}
            <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <FaUser className="text-lg" />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Profile Overview
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Your account details
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center py-5">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center text-4xl font-bold shadow-lg shadow-purple-200">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mt-5">
                  {user.name}
                </h3>

                <p className="text-sm text-gray-500 mt-1 break-all">
                  {user.email}
                </p>

                <span className="mt-4 px-4 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold capitalize">
                  {user.role || "student"}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-5 mt-2 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center">
                    <FaUser />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      Full Name
                    </p>
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {user.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center">
                    <FaEnvelope />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      Email Address
                    </p>
                    <p className="text-sm font-semibold text-gray-800 break-all">
                      {user.email}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Account Information */}
            <section className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <FaUser className="text-lg" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Account Information
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Update your personal account details.
                  </p>
                </div>
              </div>

              <div className="space-y-6">

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError("");
                        setMessage("");
                      }}
                      className={`${inputClass} pl-11`}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      type="email"
                      value={user.email || ""}
                      readOnly
                      className={`${inputClass} pl-11 bg-gray-100 cursor-not-allowed`}
                    />
                  </div>

                  <p className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                    <FaInfoCircle />
                    Email address cannot currently be changed.
                  </p>
                </div>

                {/* Save Button */}
                <div className="pt-2">
                  <button
                    onClick={handleSave}
                    disabled={saving || name.trim() === user.name}
                    className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Saving Changes...
                      </>
                    ) : (
                      <>
                        <FaSave />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>

                {message && (
                  <div className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
                    <FaCheckCircle className="mt-0.5 shrink-0" />
                    {message}
                  </div>
                )}

                {error && (
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
                    <FaExclamationCircle className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Security Section */}
          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 mt-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <FaLock className="text-xl" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Security & Password
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Keep your account protected with a strong password.
                  </p>
                </div>
              </div>

              <span className="flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 border border-green-100 px-4 py-2 rounded-full w-fit">
                <FaShieldAlt />
                Account Security
              </span>
            </div>

            <form
              onSubmit={handleChangePassword}
              className="max-w-2xl space-y-6"
            >

              {/* Current Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Password
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showPasswords.current ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                    autoComplete="current-password"
                    className={`${passwordInputClass} pl-11`}
                  />

                  <button
                    type="button"
                    onClick={() => togglePassword("current")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition"
                    aria-label="Toggle current password visibility"
                  >
                    {showPasswords.current ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  New Password
                </label>

                <div className="relative">
                  <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showPasswords.new ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter your new password"
                    autoComplete="new-password"
                    className={`${passwordInputClass} pl-11`}
                  />

                  <button
                    type="button"
                    onClick={() => togglePassword("new")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition"
                    aria-label="Toggle new password visibility"
                  >
                    {showPasswords.new ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Your new password must contain at least 8 characters.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm New Password
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showPasswords.confirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your new password"
                    autoComplete="new-password"
                    className={`${passwordInputClass} pl-11`}
                  />

                  <button
                    type="button"
                    onClick={() => togglePassword("confirm")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showPasswords.confirm ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Update Password */}
              <button
                type="submit"
                disabled={passwordSaving}
                className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-7 py-3.5 rounded-xl font-semibold text-sm shadow-lg shadow-purple-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {passwordSaving ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Updating Password...
                  </>
                ) : (
                  <>
                    <FaLock />
                    Update Password
                  </>
                )}
              </button>

              {passwordMessage && (
                <div className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
                  <FaCheckCircle className="mt-0.5 shrink-0" />
                  {passwordMessage}
                </div>
              )}

              {passwordError && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
                  <FaExclamationCircle className="mt-0.5 shrink-0" />
                  {passwordError}
                </div>
              )}
            </form>
          </section>

          {/* Footer Note */}
          <div className="flex items-start gap-3 bg-purple-50 border border-purple-100 rounded-2xl p-5 mt-7">
            <FaShieldAlt className="text-purple-600 mt-0.5 shrink-0" />

            <div>
              <p className="text-sm font-bold text-purple-900">
                Your account, your control
              </p>
              <p className="text-xs text-purple-700 mt-1 leading-relaxed">
                Keep your profile information up to date and use a strong,
                unique password to protect your InterviewAce AI account.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
