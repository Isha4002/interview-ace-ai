
import { useState, useContext, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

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
      setPasswordError("New password must contain at least 8 characters.");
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

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-purple-600 font-semibold">
          Loading settings...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">

        <h1 className="text-4xl font-bold mb-2">
          Settings
        </h1>

        <p className="text-gray-500 mb-8">
          Manage your account settings
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Profile Card */}
          <div className="bg-white p-8 rounded-3xl shadow">

            <div className="flex flex-col items-center">

              <div className="w-24 h-24 rounded-full bg-purple-600 text-white flex items-center justify-center text-4xl font-bold">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <h2 className="text-2xl font-bold mt-4">
                {user.name}
              </h2>

              <p className="text-gray-500 break-all">
                {user.email}
              </p>

              <span className="mt-3 bg-purple-100 text-purple-700 px-4 py-1 rounded-full">
                {user.role || "student"}
              </span>

            </div>

          </div>

          {/* Account Information */}
          <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow">

            <h2 className="text-2xl font-bold mb-6">
              Account Information
            </h2>

            <div className="space-y-5">

              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  value={user.email || ""}
                  readOnly
                  className="w-full border rounded-xl p-3 bg-gray-100 text-gray-500"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Email address cannot currently be changed.
                </p>
              </div>

              <button
                onClick={handleSave}
                disabled={saving || name.trim() === user.name}
                className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              {message && (
                <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                  ✓ {message}
                </div>
              )}

              {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-xl">
                  {error}
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-white p-8 rounded-3xl shadow mt-8">

          <h2 className="text-2xl font-bold mb-2">
            Change Password
          </h2>

          <p className="text-gray-500 mb-6">
            Update your password to keep your account secure.
          </p>

          <form
            onSubmit={handleChangePassword}
            className="max-w-2xl space-y-5"
          >

            <div>
              <label className="block mb-2 font-medium">
                Current Password
              </label>

              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                autoComplete="current-password"
                className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                autoComplete="new-password"
                className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <p className="text-xs text-gray-500 mt-2">
                Password must contain at least 8 characters.
              </p>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Confirm New Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                autoComplete="new-password"
                className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={passwordSaving}
              className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 disabled:opacity-50"
            >
              {passwordSaving ? "Updating..." : "Update Password"}
            </button>

            {passwordMessage && (
              <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                ✓ {passwordMessage}
              </div>
            )}

            {passwordError && (
              <div className="bg-red-100 text-red-700 p-3 rounded-xl">
                {passwordError}
              </div>
            )}

          </form>
        </div>

      </div>
    </div>
  );
}

export default Settings;
