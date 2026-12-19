
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaArrowLeft,
  FaLightbulb,
  FaBriefcase,
  FaChartLine,
} from "react-icons/fa";
import Sidebar from "../components/Sidebar";

const JobMatchResult = () => {
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [resumeName, setResumeName] = useState("");

  useEffect(() => {
    const savedResult = sessionStorage.getItem("jobMatchResult");
    const savedName = sessionStorage.getItem("jobMatchResumeName");

    if (savedResult) {
      try {
        setResult(JSON.parse(savedResult));
        setResumeName(savedName || "Your Resume");
      } catch (error) {
        console.error("Unable to load job match results:", error);
      }
    }
  }, []);

  if (!result) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Sidebar />

        <main className="ml-64 min-h-screen p-8 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-gray-800">
            No Job Match Results Found
          </h2>

          <p className="text-gray-500 mt-2">
            Please analyze your resume against a job description first.
          </p>

          <button
            onClick={() => navigate("/resume")}
            className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg"
          >
            Go to Resume Analyzer
          </button>
        </main>
      </div>
    );
  }

  const {
    matchPercentage = 0,
    overallAssessment,
    matchedSkills = [],
    missingSkills = [],
    relevantExperience = [],
    strengths = [],
    improvements = [],
    recommendation,
  } = result;

  // Dynamic score colors
  const score = Math.max(
    0,
    Math.min(100, Number(matchPercentage) || 0)
  );

  const getScoreColors = () => {
    if (score < 50) {
      return {
        border: "border-red-500",
        text: "text-red-600",
        background: "bg-red-50",
        label: "Poor Match",
      };
    }

    if (score < 70) {
      return {
        border: "border-orange-400",
        text: "text-orange-500",
        background: "bg-orange-50",
        label: "Needs Improvement",
      };
    }

    if (score < 80) {
      return {
        border: "border-yellow-400",
        text: "text-yellow-600",
        background: "bg-yellow-50",
        label: "Good Match",
      };
    }

    if (score < 90) {
      return {
        border: "border-lime-500",
        text: "text-lime-600",
        background: "bg-lime-50",
        label: "Very Good Match",
      };
    }

    return {
      border: "border-green-500",
      text: "text-green-600",
      background: "bg-green-50",
      label: "Excellent Match",
    };
  };

  const scoreColors = getScoreColors();

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      {/* Main content with sidebar spacing */}
      <main className="ml-64 min-h-screen p-6 md:p-10">

        <div className="max-w-6xl mx-auto">

          {/* Back Button */}

          <button
            onClick={() => navigate("/resume")}
            className="flex items-center gap-2 text-purple-600 font-medium mb-8 hover:text-purple-800"
          >
            <FaArrowLeft />
            Back to Resume Analyzer
          </button>

          {/* Header */}

          <div className="mb-8">
            <p className="text-sm text-gray-500">
              Resume analyzed
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mt-1">
              Job Match Results
            </h1>

            <p className="text-gray-500 mt-2 break-all">
              {resumeName}
            </p>
          </div>

          {/* Score and Assessment */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            {/* Match Score */}

            <div className="bg-white rounded-2xl shadow-sm p-7 flex flex-col items-center justify-center">

              <div
                className={`w-40 h-40 rounded-full border-[12px] ${scoreColors.border} ${scoreColors.background} flex items-center justify-center transition-all duration-500`}
              >
                <div className="text-center">
                  <h2 className={`text-4xl font-bold ${scoreColors.text}`}>
                    {score}%
                  </h2>

                  <p className="text-sm text-gray-500">
                    Match Score
                  </p>
                </div>
              </div>

              <span
                className={`mt-5 px-4 py-2 rounded-full text-sm font-semibold ${scoreColors.background} ${scoreColors.text}`}
              >
                {scoreColors.label}
              </span>

              <p className="text-gray-500 text-sm mt-3 text-center">
                Resume compatibility with the job description
              </p>
            </div>

            {/* Overall Assessment */}

            <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-7">

              <div className="flex items-center gap-3 mb-4">
                <FaChartLine className="text-purple-600 text-xl" />

                <h2 className="text-xl font-bold text-gray-800">
                  Overall Assessment
                </h2>
              </div>

              <p className="text-gray-600 leading-7">
                {overallAssessment || "No assessment available."}
              </p>

              <div className="mt-6 p-4 rounded-xl bg-purple-50">
                <h3 className="font-semibold text-purple-800 mb-2">
                  Recommendation
                </h3>

                <p className="text-gray-700">
                  {recommendation || "No recommendation available."}
                </p>
              </div>

            </div>
          </div>

          {/* Matched and Missing Skills */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-5">
                <FaCheckCircle className="text-green-500" />
                Matched Skills
              </h2>

              {matchedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {matchedSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 rounded-lg bg-green-50 text-green-700 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  No matched skills identified.
                </p>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-5">
                <FaTimesCircle className="text-red-500" />
                Missing Skills
              </h2>

              {missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {missingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 rounded-lg bg-red-50 text-red-700 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  No missing skills identified.
                </p>
              )}
            </div>

          </div>

          {/* Experience and Strengths */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-5">
                Relevant Experience
              </h2>

              <ul className="space-y-3">
                {relevantExperience.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-gray-600"
                  >
                    <FaBriefcase className="text-purple-500 mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {relevantExperience.length === 0 && (
                <p className="text-gray-500">
                  No relevant experience identified.
                </p>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-5">
                Your Strengths
              </h2>

              <ul className="space-y-3">
                {strengths.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-gray-600"
                  >
                    <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {strengths.length === 0 && (
                <p className="text-gray-500">
                  No strengths identified.
                </p>
              )}
            </div>

          </div>

          {/* Improvements */}

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-5">
              <FaLightbulb className="text-yellow-500" />
              Areas to Improve
            </h2>

            <ul className="space-y-3">
              {improvements.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-gray-600"
                >
                  <span className="text-purple-600 font-bold">
                    {index + 1}.
                  </span>

                  {item}
                </li>
              ))}
            </ul>

            {improvements.length === 0 && (
              <p className="text-gray-500">
                No improvement suggestions available.
              </p>
            )}

          </div>

          {/* Bottom Button */}

          <div className="flex justify-center pb-8">
            <button
              onClick={() => navigate("/resume")}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition"
            >
              Analyze Another Resume
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default JobMatchResult;
