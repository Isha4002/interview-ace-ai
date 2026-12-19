
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaCheckCircle,
  FaTimesCircle,
  FaLightbulb,
  FaChartLine,
  FaArrowLeft,
  FaArrowRight,
  FaInfoCircle,
  FaFileAlt,
  FaStar,
  FaExclamationTriangle,
  FaBullseye,
  FaGraduationCap,
  FaClipboardCheck,
} from "react-icons/fa";

function ResumeResult() {
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);
  const [resumeName, setResumeName] = useState("resume.pdf");
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    try {
      const savedAnalysis = sessionStorage.getItem("resumeAnalysis");
      const savedName = sessionStorage.getItem("resumeName");
      const fallbackStatus = sessionStorage.getItem("resumeUsedFallback");

      if (savedAnalysis) {
        setAnalysis(JSON.parse(savedAnalysis));
      }

      if (savedName) {
        setResumeName(savedName);
      }

      setUsedFallback(fallbackStatus === "true");
    } catch (error) {
      console.error("Unable to load resume analysis:", error);
    }
  }, []);

  if (!analysis) {
    return (
      <div className="bg-[#F7F7FC] min-h-screen">
        <Sidebar />

        <main className="ml-64 min-h-screen p-5 sm:p-8 flex items-center justify-center">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center max-w-lg w-full">
            <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6">
              <FaFileAlt />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              No Resume Analysis Found
            </h2>

            <p className="text-gray-500 mt-3 leading-7">
              Please upload your resume and analyze it first to view your
              results.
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

  const score = Math.min(100, Math.max(0, Number(analysis.atsScore) || 0));

  const scoreColor =
    score >= 80
      ? "text-green-600"
      : score >= 60
      ? "text-yellow-600"
      : "text-red-600";

  const scoreBackground =
    score >= 80
      ? "from-green-500 to-emerald-600"
      : score >= 60
      ? "from-yellow-500 to-orange-500"
      : "from-red-500 to-rose-600";

  const scoreTrack =
    score >= 80
      ? "#16a34a"
      : score >= 60
      ? "#eab308"
      : "#ef4444";

  const strength =
    score >= 85
      ? "Excellent Resume"
      : score >= 70
      ? "Strong Resume"
      : score >= 50
      ? "Good Resume"
      : "Needs Improvement";

  const strengths = Array.isArray(analysis.strengths)
    ? analysis.strengths
    : [];

  const weaknesses = Array.isArray(analysis.weaknesses)
    ? analysis.weaknesses
    : [];

  const skills = Array.isArray(analysis.skills)
    ? analysis.skills
    : [];

  const missingSkills = Array.isArray(analysis.missingSkills)
    ? analysis.missingSkills
    : [];

  const suggestions = Array.isArray(analysis.suggestions)
    ? analysis.suggestions
    : [];

  const sections =
    analysis.sectionAnalysis &&
    typeof analysis.sectionAnalysis === "object"
      ? analysis.sectionAnalysis
      : {};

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
                <FaClipboardCheck />
                RESUME REPORT
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Resume Analysis
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Your resume evaluation and improvement report.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/resume")}
            className="flex items-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Analyze Another Resume
            <FaArrowRight />
          </button>
        </div>

        {/* Fallback Notice */}
        {usedFallback && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 p-5 rounded-2xl mb-7 flex gap-3 items-start">
            <FaInfoCircle className="text-xl mt-1 shrink-0" />

            <div>
              <h3 className="font-bold">
                Basic Resume Analysis
              </h3>

              <p className="text-sm mt-1 leading-6">
                Gemini AI is currently unavailable. This result uses
                rule-based checks of resume sections and technical keywords.
                It is not a full AI-powered ATS evaluation.
              </p>
            </div>
          </div>
        )}

        {/* Resume File Banner */}
        <section className="bg-gradient-to-r from-[#5427C8] via-[#6839D8] to-[#8870F0] rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-purple-200 mb-7 relative overflow-hidden">
          <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-white/10" />
          <div className="absolute right-40 -bottom-24 w-48 h-48 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl">
              <FaFileAlt />
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              <p className="text-purple-100 text-xs font-bold tracking-widest">
                ANALYZED DOCUMENT
              </p>

              <h2 className="text-xl sm:text-2xl font-bold mt-2 break-all">
                {resumeName}
              </h2>

              <p className="text-purple-100 text-sm mt-1">
                Resume analysis report generated successfully.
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

        {/* Score and Summary */}
        <section className="grid xl:grid-cols-5 gap-6 mb-7">

          {/* Score Card */}
          <div className="xl:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Overall Resume Score
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {usedFallback
                    ? "Basic resume check"
                    : "ATS compatibility"}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <FaChartLine className="text-lg" />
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
                    strokeDasharray={`${(score / 100) * 515} 515`}
                    className="transition-all duration-1000"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-5xl font-extrabold ${scoreColor}`}>
                    {score}
                  </span>

                  <span className="text-sm text-gray-400 font-medium">
                    out of 100
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center mt-3">
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                score >= 80
                  ? "bg-green-50 text-green-700"
                  : score >= 60
                  ? "bg-yellow-50 text-yellow-700"
                  : "bg-red-50 text-red-700"
              }`}>
                <FaStar />
                {strength}
              </span>
            </div>

            <p className="text-xs text-center text-gray-400 mt-5">
              {usedFallback
                ? "Rule-based score, not a full ATS evaluation"
                : "AI-generated resume compatibility score"}
            </p>
          </div>

          {/* Summary */}
          <div className="xl:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <FaFileAlt />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Resume Summary
                </h2>

                <p className="text-sm text-gray-500">
                  An overview of your resume
                </p>
              </div>
            </div>

            <p className="text-gray-600 leading-8">
              {analysis.summary || "No summary available."}
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mt-7">

              <div className="bg-green-50 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FaCheckCircle className="text-green-600" />
                  <h3 className="font-bold text-green-800">
                    Strengths
                  </h3>
                </div>

                {strengths.length > 0 ? (
                  <ul className="space-y-3">
                    {strengths.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-gray-700 leading-6"
                      >
                        <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500">
                    No strengths identified.
                  </p>
                )}
              </div>

              <div className="bg-red-50 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FaTimesCircle className="text-red-600" />
                  <h3 className="font-bold text-red-800">
                    Weaknesses
                  </h3>
                </div>

                {weaknesses.length > 0 ? (
                  <ul className="space-y-3">
                    {weaknesses.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-gray-700 leading-6"
                      >
                        <FaTimesCircle className="text-red-500 mt-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500">
                    No major weaknesses identified.
                  </p>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* Section Analysis */}
        <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 mb-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <FaClipboardCheck />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Resume Section Analysis
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Feedback on individual sections of your resume.
              </p>
            </div>
          </div>

          {Object.keys(sections).length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {Object.entries(sections).map(([section, feedback]) => (
                <div
                  key={section}
                  className="bg-[#F8F7FC] border border-purple-100 rounded-2xl p-5 hover:border-purple-300 transition"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <FaCheckCircle className="text-purple-600" />

                    <h3 className="font-bold capitalize text-gray-900">
                      {section}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 leading-7">
                    {feedback || "No feedback available."}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              No section analysis available.
            </p>
          )}
        </section>

        {/* Skills */}
        <section className="grid lg:grid-cols-2 gap-6 mb-7">

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <FaCheckCircle />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Skills Detected
                </h2>

                <p className="text-sm text-gray-500">
                  Skills identified in your resume.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.length > 0 ? (
                skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-green-50 border border-green-100 text-green-700 rounded-full text-sm font-semibold"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No skills detected.
                </p>
              )}
            </div>

            <div className="mt-6 text-xs text-gray-400">
              {skills.length} skills identified
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <FaBullseye />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Potential Skills to Develop
                </h2>

                <p className="text-sm text-gray-500">
                  Skills suggested for further development.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {missingSkills.length > 0 ? (
                missingSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-orange-50 border border-orange-100 text-orange-700 rounded-full text-sm font-semibold"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No additional skills suggested.
                </p>
              )}
            </div>

            <div className="mt-6 text-xs text-gray-400">
              {missingSkills.length} potential skills identified
            </div>
          </div>

        </section>

        {/* Improvement Suggestions */}
        <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 mb-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
              <FaLightbulb />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Improvement Suggestions
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Recommended actions to strengthen your resume.
              </p>
            </div>
          </div>

          {suggestions.length > 0 ? (
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-yellow-50/70 border border-yellow-100 rounded-xl p-4"
                >
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>

                  <p className="text-gray-700 text-sm leading-7 pt-1">
                    {suggestion}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              No suggestions available.
            </p>
          )}
        </section>

        {/* Final Assessment */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#5427C8] to-[#8870F0] text-white rounded-3xl p-7 sm:p-9 shadow-lg shadow-purple-200 mb-7">
          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
              <FaGraduationCap />
            </div>

            <div>
              <p className="text-purple-100 text-xs font-bold tracking-widest">
                FINAL ASSESSMENT
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                {strength}
              </h2>

              <p className="text-purple-100 mt-3 leading-7 max-w-3xl">
                {usedFallback
                  ? "This is a basic rule-based score. Review the feedback above and manually verify your resume's formatting and content."
                  : score >= 85
                  ? "Your resume has a strong structure. Continue refining your achievements and project impact."
                  : score >= 70
                  ? "Your resume is looking strong, but some improvements could make it more effective."
                  : score >= 50
                  ? "Your resume has a good foundation. Focus on the improvement suggestions above."
                  : "Your resume needs more work. Review the feedback and strengthen its content."}
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pb-6">
          <p className="text-sm text-gray-400">
            InterviewAce AI · Resume Analysis Report
          </p>

          <button
            onClick={() => navigate("/resume")}
            className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Analyze Another Resume
            <FaArrowRight />
          </button>
        </div>

      </main>
    </div>
  );
}

export default ResumeResult;
