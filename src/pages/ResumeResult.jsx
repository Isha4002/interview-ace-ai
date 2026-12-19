
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaCheckCircle,
  FaTimesCircle,
  FaLightbulb,
  FaChartLine,
  FaArrowLeft,
} from "react-icons/fa";

function ResumeResult() {
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);
  const [resumeName, setResumeName] = useState("resume.pdf");

  useEffect(() => {
    try {
      const savedAnalysis = sessionStorage.getItem("resumeAnalysis");
      const savedName = sessionStorage.getItem("resumeName");

      if (savedAnalysis) {
        setAnalysis(JSON.parse(savedAnalysis));
      }

      if (savedName) {
        setResumeName(savedName);
      }
    } catch (error) {
      console.error("Unable to load resume analysis:", error);
    }
  }, []);

  if (!analysis) {
    return (
      <div className="bg-[#F8F7FC] min-h-screen">
        <Sidebar />

        <div className="ml-64 p-8">
          <div className="bg-white rounded-3xl p-10 shadow text-center">
            <h2 className="text-2xl font-bold">
              No Resume Analysis Found
            </h2>

            <p className="text-gray-500 mt-3">
              Please upload your resume and analyze it first.
            </p>

            <button
              onClick={() => navigate("/resume")}
              className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-xl"
            >
              Go to Resume Analyzer
            </button>
          </div>
        </div>
      </div>
    );
  }

  const score = analysis.atsScore || 0;

  const scoreColor =
    score >= 80
      ? "from-green-500 to-emerald-600"
      : score >= 60
      ? "from-yellow-500 to-orange-500"
      : "from-red-500 to-rose-600";

  const strength =
    score >= 85
      ? "Excellent Resume"
      : score >= 70
      ? "Strong Resume"
      : score >= 50
      ? "Good Resume"
      : "Needs Improvement";

  const strengths = analysis.strengths || [];
  const weaknesses = analysis.weaknesses || [];
  const skills = analysis.skills || [];
  const missingSkills = analysis.missingSkills || [];
  const suggestions = analysis.suggestions || [];
  const sections = analysis.sectionAnalysis || {};

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">

        {/* Header */}

        <div className="flex items-center gap-4 mb-8">

          <button
            onClick={() => navigate("/resume")}
            className="p-3 bg-white rounded-xl shadow hover:bg-purple-50"
          >
            <FaArrowLeft />
          </button>

          <div>
            <h1 className="text-4xl font-bold mb-2">
              Resume Analysis Result 📄
            </h1>

            <p className="text-gray-500">
              AI-powered resume evaluation and improvement suggestions.
            </p>
          </div>

        </div>

        {/* Score and Summary */}

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl shadow p-8">

            <h2 className="text-2xl font-bold mb-6">
              Overall Resume Score
            </h2>

            <div className="flex flex-col items-center">

              <div
                className={`w-40 h-40 rounded-full bg-gradient-to-r ${scoreColor} text-white flex items-center justify-center text-5xl font-bold shadow-lg`}
              >
                {score}
              </div>

              <p className="text-gray-500 mt-4">
                ATS Compatibility Score
              </p>

              <div className="mt-6 text-center">
                <p className="text-gray-500">
                  Uploaded Resume
                </p>

                <p className="font-semibold break-all">
                  {resumeName}
                </p>
              </div>

            </div>

          </div>

          <div className="bg-white rounded-3xl shadow p-8">

            <h2 className="text-2xl font-bold mb-6">
              Resume Summary
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              {analysis.summary || "No summary available."}
            </p>

            <h3 className="font-bold text-lg mb-3">
              Strengths
            </h3>

            <div className="space-y-3">

              {strengths.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}

              {strengths.length === 0 && (
                <p className="text-gray-500">
                  No strengths identified.
                </p>
              )}

            </div>

            <h3 className="font-bold text-lg mt-6 mb-3">
              Weaknesses
            </h3>

            <div className="space-y-3">

              {weaknesses.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <FaTimesCircle className="text-red-500 mt-1 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}

              {weaknesses.length === 0 && (
                <p className="text-gray-500">
                  No major weaknesses identified.
                </p>
              )}

            </div>

          </div>

        </div>

        {/* Section Analysis */}

        <div className="bg-white rounded-3xl shadow p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Resume Section Analysis
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {Object.entries(sections).map(([section, feedback]) => (
              <div
                key={section}
                className="bg-purple-50 p-5 rounded-2xl"
              >
                <h3 className="font-bold capitalize text-purple-700 mb-2">
                  {section}
                </h3>

                <p className="text-gray-600">
                  {feedback}
                </p>
              </div>
            ))}

          </div>

        </div>

        {/* Skills */}

        <div className="bg-white rounded-3xl shadow p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Skills Detected
          </h2>

          <div className="flex flex-wrap gap-3">

            {skills.length > 0 ? (
              skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-gray-500">
                No skills detected.
              </p>
            )}

          </div>

        </div>

        {/* Recommended Skills */}

        <div className="bg-white rounded-3xl shadow p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Potential Skills to Develop
          </h2>

          <div className="flex flex-wrap gap-3">

            {missingSkills.length > 0 ? (
              missingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-red-100 text-red-600 rounded-full"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-gray-500">
                No additional skills suggested.
              </p>
            )}

          </div>

        </div>

        {/* Suggestions */}

        <div className="bg-white rounded-3xl shadow p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Improvement Suggestions
          </h2>

          <div className="space-y-4">

            {suggestions.map((suggestion, index) => (
              <div key={index} className="flex gap-3">
                <FaLightbulb className="text-yellow-500 mt-1 shrink-0" />
                <p>{suggestion}</p>
              </div>
            ))}

            {suggestions.length === 0 && (
              <p className="text-gray-500">
                No suggestions available.
              </p>
            )}

          </div>

        </div>

        {/* Strength Level */}

        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-3xl p-8 mt-8 shadow-lg">

          <div className="flex items-center gap-4">

            <FaChartLine className="text-4xl shrink-0" />

            <div>
              <h2 className="text-2xl font-bold">
                {strength}
              </h2>

              <p className="mt-2">
                {score >= 85
                  ? "Your resume has a strong structure. Continue refining your achievements and project impact."
                  : score >= 70
                  ? "Your resume is looking strong, but some improvements could make it more effective."
                  : score >= 50
                  ? "Your resume has a good foundation. Focus on the improvement suggestions above."
                  : "Your resume needs more work. Review the feedback and strengthen its content."}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ResumeResult;
