
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRobot } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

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
      await login(formData.email, formData.password);
      alert("Login Successful 🎉");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <div className="flex items-center justify-center gap-2 mb-6">
          <FaRobot className="text-purple-600 text-2xl" />
          <h1 className="text-xl font-bold">InterviewAce AI</h1>
        </div>

        <h2 className="text-3xl font-bold text-center">
          Welcome Back!
        </h2>

        <p className="text-center text-gray-500 mt-2">
          Login to continue your preparation journey.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mt-8">
            <label className="text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full mt-2 border p-3 rounded-xl outline-none focus:border-purple-500"
            />
          </div>

          <div className="mt-4">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full mt-2 border p-3 rounded-xl outline-none focus:border-purple-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl mt-6 font-semibold hover:bg-purple-700 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-500">
          Don't have an account?

          <Link to="/signup" className="text-purple-600 font-semibold ml-2">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
