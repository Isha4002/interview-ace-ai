
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaTimesCircle,
  FaLightbulb,
  FaChartLine,
  FaInfoCircle,
  FaFileAlt,
  FaBriefcase,
  FaBullseye,
  FaStar,
  FaGraduationCap,
  FaClipboardCheck,
  FaExclamationTriangle,
} from "react-icons/fa";

function JobMatchResult() {
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [resumeName, setResumeName] = useState("resume.pdf");
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    try {
      const savedResult = sessionStorage.getItem("jobMatchResult");
      const savedName = sessionStorage.getItem("jobMatchResumeName");
      const fallbackStatus = sessionStorage.getItem("jobMatchUsedFallback");

      if (savedResult) {
        setResult(JSON.parse(savedResult));
      }

      if (savedName) {
        setResumeName(savedName);
      }

      setUsedFallback(fallbackStatus === "true");
    } catch (error) {
      console.error("Unable to load job matching result:", error);
    }
  }, []);

  if (!result) {
    return (
      <div className="bg-[#F7F7FC] min-h-screen">
        <Sidebar />

        <main className="ml-64 min-h-screen p-5 sm:p-8 flex items-center justify-center">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center max-w-lg w-full">
            <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6">
              <FaBriefcase />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              No Job Matching Result Found
            </h2>

            <p className="text-gray-500 mt-3 leading-7">
              Please upload your resume and enter a job description first to
              generate your compatibility report.
            </p>

            <button
              onClick={() => navigate("/resume")}
              className="mt-7 bg-purple-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
            >
              Go to Resume Analyzer
            </button>
          </div>
        </main>
      </div>
    );
  }

  const percentage = Math.min(
    100,
    Math.max(0, Number(result.matchPercentage) || 0)
  );

  const matchedSkills = Array.isArray(result.matchedSkills)
    ? result.matchedSkills
    : [];

  const missingSkills = Array.isArray(result.missingSkills)
    ? result.missingSkills
    : [];

  const strengths = Array.isArray(result.strengths)
    ? result.strengths
    : [];

  const improvements = Array.isArray(result.improvements)
    ? result.improvements
    : [];

  const relevantExperience = Array.isArray(result.relevantExperience)
    ? result.relevantExperience
    : [];

  const scoreColor =
    percentage >= 75
      ? "text-green-600"
      : percentage >= 50
      ? "text-yellow-600"
      : "text-red-600";

  const scoreTrack =
    percentage >= 75
      ? "#16a34a"
      : percentage >= 50
      ? "#eab308"
      : "#ef4444";

  const matchLevel =
    percentage >= 80
      ? "Excellent Match"
      : percentage >= 65
      ? "Good Match"
      : percentage >= 45
      ? "Moderate Match"
      : "Low Match";

  return (
    <div className="min-h-screen bg-[#F7F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen p-5 sm:p-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/resume")}
              className="w-11 h-11 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:text-purple-600 hover:border-purple-200 transition shadow-sm"
              aria-label="Back to resume analyzer"
            >
              <FaArrowLeft />
            </button>

            <div>
              <div className="flex items-center gap-2 text-purple-600 text-xs font-bold tracking-widest mb-1">
                <FaBriefcase />
                JOB COMPATIBILITY REPORT
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Job Match Analysis
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Understand how your resume aligns with the job requirements.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/resume")}
            className="flex items-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Analyze Another Job
            <FaArrowRight />
          </button>
        </div>

        {/* Fallback Notice */}
        {usedFallback && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 p-5 rounded-2xl mb-7 flex gap-3 items-start">
            <FaInfoCircle className="text-xl mt-1 shrink-0" />

            <div>
              <h3 className="font-bold">
                Basic Keyword Matching
              </h3>

              <p className="text-sm mt-1 leading-6">
                Gemini AI is currently unavailable. This result compares
                recognized keywords in your resume with the job description.
                It does not assess actual skill depth, experience quality, or
                overall job suitability.
              </p>
            </div>
          </div>
        )}

        {/* Resume Information Banner */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#5427C8] via-[#6839D8] to-[#8870F0] rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-purple-200 mb-7">
          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl">
              <FaFileAlt />
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              <p className="text-purple-100 text-xs font-bold tracking-widest">
                ANALYZED RESUME
              </p>

              <h2 className="text-xl sm:text-2xl font-bold mt-2 break-all">
                {resumeName}
              </h2>

              <p className="text-purple-100 text-sm mt-1">
                Resume and job description comparison completed.
              </p>
            </div>

            <div className="bg-white/20 rounded-xl px-5 py-3 text-center">
              <p className="text-purple-100 text-xs font-semibold">
                REPORT STATUS
              </p>

              <p className="font-bold flex items-center gap-2 mt-1">
                <FaCheckCircle />
                Available
              </p>
            </div>
          </div>
        </section>

        {/* Match Score and Assessment */}
        <section className="grid xl:grid-cols-5 gap-6 mb-7">

          {/* Score */}
          <div className="xl:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Overall Match Score
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Resume and job compatibility
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <FaBullseye />
              </div>
            </div>

            <div className="flex justify-center py-3">
              <div className="relative w-48 h-48">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full -rotate-90"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke="#f1f0f7"
                    strokeWidth="15"
                    fill="none"
                  />

                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke={scoreTrack}
                    strokeWidth="15"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={`${(percentage / 100) * 515} 515`}
                    className="transition-all duration-1000"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-5xl font-extrabold ${scoreColor}`}>
                    {percentage}%
                  </span>

                  <span className="text-sm text-gray-400 font-medium">
                    Match Score
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center mt-3">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                  percentage >= 75
                    ? "bg-green-50 text-green-700"
                    : percentage >= 50
                    ? "bg-yellow-50 text-yellow-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                <FaStar />
                {matchLevel}
              </span>
            </div>

            <p className="text-xs text-center text-gray-400 mt-5">
              {usedFallback
                ? "Basic keyword overlap score"
                : "AI-powered resume and job compatibility score"}
            </p>
          </div>

          {/* Overall Assessment */}
          <div className="xl:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <FaChartLine />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Overall Assessment
                </h2>

                <p className="text-sm text-gray-500">
                  Your profile compatibility overview
                </p>
              </div>
            </div>

            <p className="text-gray-600 leading-8">
              {result.overallAssessment ||
                "No overall assessment available."}
            </p>

            {result.recommendation && (
              <div className="mt-7 bg-purple-50 border border-purple-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FaLightbulb className="text-purple-600" />

                  <h3 className="font-bold text-purple-800">
                    Recommendation
                  </h3>
                </div>

                <p className="text-sm text-gray-700 leading-7">
                  {result.recommendation}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Skills Comparison */}
        <section className="grid lg:grid-cols-2 gap-6 mb-7">

          {/* Matching Skills */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                  <FaCheckCircle />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Matching Skills
                  </h2>

                  <p className="text-sm text-gray-500">
                    Skills aligned with the job.
                  </p>
                </div>
              </div>

              <span className="bg-green-50 text-green-700 rounded-full px-3 py-1 text-sm font-bold">
                {matchedSkills.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {matchedSkills.length > 0 ? (
                matchedSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-green-50 border border-green-100 text-green-700 rounded-full text-sm font-semibold"
                  >
                    <FaCheckCircle className="inline mr-2" />
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No matching keywords identified.
                </p>
              )}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                  <FaTimesCircle />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Missing Skills / Keywords
                  </h2>

                  <p className="text-sm text-gray-500">
                    Potential areas to develop.
                  </p>
                </div>
              </div>

              <span className="bg-red-50 text-red-700 rounded-full px-3 py-1 text-sm font-bold">
                {missingSkills.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {missingSkills.length > 0 ? (
                missingSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-red-50 border border-red-100 text-red-700 rounded-full text-sm font-semibold"
                  >
                    <FaTimesCircle className="inline mr-2" />
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No missing keywords identified.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Relevant Experience */}
        <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 mb-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaBriefcase />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Relevant Experience
              </h2>

              <p className="text-sm text-gray-500">
                Experience identified as relevant to the job.
              </p>
            </div>
          </div>

          {relevantExperience.length > 0 ? (
            <div className="space-y-3">
              {relevantExperience.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-blue-50/70 border border-blue-100 rounded-xl p-4"
                >
                  <FaCheckCircle className="text-blue-600 mt-1 shrink-0" />

                  <p className="text-sm text-gray-700 leading-7">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No relevant experience details available.
            </p>
          )}
        </section>

        {/* Strengths and Improvements */}
        <section className="grid lg:grid-cols-2 gap-6 mb-7">

          {/* Strengths */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <FaCheckCircle />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Your Strengths
                </h2>

                <p className="text-sm text-gray-500">
                  Positive aspects of your profile.
                </p>
              </div>
            </div>

            {strengths.length > 0 ? (
              <div className="space-y-3">
                {strengths.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <FaCheckCircle className="text-green-500 mt-1 shrink-0" />

                    <p className="text-sm text-gray-700 leading-7">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No strengths available.
              </p>
            )}
          </div>

          {/* Improvements */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
                <FaLightbulb />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Areas for Improvement
                </h2>

                <p className="text-sm text-gray-500">
                  Ways to improve your job alignment.
                </p>
              </div>
            </div>

            {improvements.length > 0 ? (
              <div className="space-y-3">
                {improvements.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <FaLightbulb className="text-yellow-500 mt-1 shrink-0" />

                    <p className="text-sm text-gray-700 leading-7">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No improvement suggestions available.
              </p>
            )}
          </div>
        </section>

        {/* Final Assessment */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#5427C8] to-[#8870F0] text-white rounded-3xl p-7 sm:p-9 shadow-lg shadow-purple-200 mb-7">
          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
              <FaGraduationCap />
            </div>

            <div>
              <p className="text-purple-100 text-xs font-bold tracking-widest">
                FINAL JOB COMPATIBILITY ASSESSMENT
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                {matchLevel}
              </h2>

              <p className="text-purple-100 mt-3 leading-7 max-w-3xl">
                {usedFallback
                  ? "This percentage represents keyword overlap only. Review the matched and missing keywords, and manually assess your suitability for the role."
                  : result.recommendation ||
                    "Review the suggestions above to improve your alignment with the job requirements."}
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pb-6">
          <p className="text-sm text-gray-400">
            InterviewAce AI · Job Match Report
          </p>

          <button
            onClick={() => navigate("/resume")}
            className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Analyze Another Job
            <FaArrowRight />
          </button>
        </div>

      </main>
    </div>
  );
}

export default JobMatchResult;
