import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../api/api";

import {
  FaFileUpload,
  FaFilePdf,
  FaCheckCircle,
  FaBriefcase,
  FaChartLine,
} from "react-icons/fa";

function ResumeAnalyzer() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysisMode, setAnalysisMode] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setError("");
    setFile(null);

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please upload a PDF file only.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  // General Resume Analysis
  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload a resume first.");
      return;
    }

    try {
      setLoading(true);
      setAnalysisMode("general");
      setError("");

      const formData = new FormData();
      formData.append("resume", file);

      const response = await API.post("/resume/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const analysis = response.data.analysis;
      const fileName = response.data.fileName;

      if (!analysis) {
        throw new Error("No analysis was returned by the server.");
      }

      await API.post("/resume/save", {
        fileName,
        analysis,
      });

      sessionStorage.setItem(
        "resumeAnalysis",
        JSON.stringify(analysis)
      );

      sessionStorage.setItem("resumeName", fileName);

      navigate("/resume-result");
    } catch (err) {
      console.error("Resume analysis error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Resume analysis failed. Please try again."
      );
    } finally {
      setLoading(false);
      setAnalysisMode("");
    }
  };

  // Resume and Job Description Matching
  const handleJobMatch = async () => {
    if (!file) {
      setError("Please upload a resume first.");
      return;
    }

    if (!jobDescription.trim() || jobDescription.trim().length < 50) {
      setError("Please enter a job description of at least 50 characters.");
      return;
    }

    try {
      setLoading(true);
      setAnalysisMode("matching");
      setError("");

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription.trim());

      const response = await API.post("/resume/match", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 100000,
      });

      const matchingResult = response.data.matchingResult;
      const fileName = response.data.fileName;

      if (!matchingResult) {
        throw new Error("No job matching result was returned by the server.");
      }

      sessionStorage.setItem(
        "jobMatchResult",
        JSON.stringify(matchingResult)
      );

      sessionStorage.setItem("jobMatchResumeName", fileName);

      navigate("/job-match-result");
    } catch (err) {
      console.error("Job matching error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Job matching failed. Please try again."
      );
    } finally {
      setLoading(false);
      setAnalysisMode("");
    }
  };

  return (
    <div className="bg-[#F8F7FC] min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8">

        {/* Header */}

        <h1 className="text-4xl font-bold mb-2">
          Resume Analyzer 📄
        </h1>

        <p className="text-gray-500 mb-8">
          Analyze your resume, improve your ATS score, and match your
          profile against job descriptions using AI.
        </p>

        {/* Upload Card */}

        <div className="bg-white rounded-3xl p-10 shadow max-w-4xl">

          <div className="border-2 border-dashed border-purple-300 rounded-3xl p-10 text-center">

            <FaFileUpload className="text-6xl text-purple-600 mx-auto mb-6" />

            <h2 className="text-2xl font-bold">
              Upload Your Resume
            </h2>

            <p className="text-gray-500 mt-3">
              Supported format: PDF (Maximum 5 MB)
            </p>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              disabled={loading}
              className="mt-8"
            />

            {/* Selected File */}

            {file && (
              <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-5 flex items-center gap-4">

                <FaFilePdf className="text-red-500 text-3xl" />

                <div className="text-left min-w-0">
                  <h3 className="font-semibold break-all">
                    {file.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>

                <FaCheckCircle className="ml-auto text-green-500 text-2xl shrink-0" />

              </div>
            )}

          </div>

          {/* Job Description */}

          <div className="mt-10">

            <div className="flex items-center gap-3 mb-3">
              <FaBriefcase className="text-purple-600 text-xl" />

              <h2 className="text-xl font-bold">
                Job Description Matching
              </h2>
            </div>

            <p className="text-gray-500 text-sm mb-4">
              Want to apply for a specific job? Paste its description
              below to check how well your resume matches the role.
            </p>

            <textarea
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setError("");
              }}
              disabled={loading}
              rows={7}
              placeholder="Paste the complete job description here...

Example:
We are looking for a Software Developer with experience in Java,
React, Node.js, MongoDB, REST APIs and problem-solving..."
              className="w-full border border-purple-200 rounded-2xl p-5 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 resize-y disabled:bg-gray-100"
            />

            <p className="text-right text-sm text-gray-400 mt-2">
              {jobDescription.length} characters (minimum 50)
            </p>

          </div>

          {/* Error Message */}

          {error && (
            <p className="mt-5 text-red-600 bg-red-50 p-3 rounded-xl">
              {error}
            </p>
          )}

          {/* Analysis Buttons */}

          <div className="grid md:grid-cols-2 gap-4 mt-8">

            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="bg-purple-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <FaFileUpload />

              {loading && analysisMode === "general"
                ? "Analyzing Resume..."
                : "Analyze My Resume"}
            </button>

            <button
              onClick={handleJobMatch}
              disabled={!file || loading || jobDescription.trim().length < 50}
              className="bg-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <FaChartLine />

              {loading && analysisMode === "matching"
                ? "Matching Resume..."
                : "Match With Job Description"}
            </button>

          </div>

          {loading && (
            <p className="text-sm text-gray-500 mt-5 text-center">
              Gemini AI is processing your request. Please wait and
              don't refresh the page.
            </p>
          )}

        </div>

        {/* Features */}

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg">
              ATS Score
            </h3>

            <p className="text-gray-500 mt-2">
              Check how ATS-friendly your resume is.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg">
              Job Compatibility
            </h3>

            <p className="text-gray-500 mt-2">
              Compare your skills and experience with job requirements.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg">
              Improvement Tips
            </h3>

            <p className="text-gray-500 mt-2">
              Get actionable suggestions to improve your resume.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ResumeAnalyzer;