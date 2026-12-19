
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
  FaArrowRight,
  FaRobot,
  FaSearch,
  FaLightbulb,
  FaShieldAlt,
  FaTimes,
  FaSpinner,
  FaCloudUploadAlt,
} from "react-icons/fa";

function ResumeAnalyzer() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysisMode, setAnalysisMode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setError("");
    setNotice("");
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

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload a resume first.");
      return;
    }

    try {
      setLoading(true);
      setAnalysisMode("general");
      setError("");
      setNotice("");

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

      if (response.data.usedFallback) {
        sessionStorage.setItem("resumeUsedFallback", "true");
      } else {
        sessionStorage.removeItem("resumeUsedFallback");
      }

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
      setNotice("");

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

      if (response.data.usedFallback) {
        sessionStorage.setItem("jobMatchUsedFallback", "true");
      } else {
        sessionStorage.removeItem("jobMatchUsedFallback");
      }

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

  const features = [
    {
      title: "ATS Score",
      description: "Understand how well your resume is structured for applicant tracking systems.",
      icon: FaChartLine,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Job Compatibility",
      description: "Compare your skills and experience against specific job requirements.",
      icon: FaSearch,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Improvement Tips",
      description: "Get actionable suggestions to strengthen your resume.",
      icon: FaLightbulb,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      <Sidebar />

      <main className="ml-64 min-h-screen px-6 py-8 lg:px-9">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-600">
            <FaFilePdf />
            Career Preparation Workspace
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Resume Analyzer
          </h1>

          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Analyze your resume, identify improvement areas, and discover how well you match your target job.
          </p>
        </div>

        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#401477] via-[#6427B5] to-[#5548C8] p-7 text-white shadow-xl shadow-purple-200/60 md:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-purple-100">
                <FaRobot />
                AI RESUME INTELLIGENCE
              </span>

              <h2 className="mt-5 text-2xl font-extrabold md:text-3xl">
                Make your resume stand out.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-purple-100 md:text-base">
                Get insights into your resume, identify missing skills,
                and prepare a stronger application for your next opportunity.
              </p>
            </div>

            <div className="flex h-36 w-36 shrink-0 items-center justify-center self-center rounded-full border border-white/20 bg-white/10 md:h-40 md:w-40">
              <FaFilePdf className="text-7xl text-white" />
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        </section>

        {/* Feature Cards */}
        <section className="mb-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon className="text-xl" />
                </div>

                <h3 className="mt-4 font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Main Workspace */}
        <section className="grid items-start gap-6 xl:grid-cols-5">

          {/* Upload Panel */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2 md:p-7">
            <div className="mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <FaCloudUploadAlt className="text-xl" />
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                Upload Your Resume
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Upload your latest resume to begin the analysis.
              </p>
            </div>

            <label
              className={`flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                file
                  ? "border-emerald-300 bg-emerald-50/50"
                  : "border-purple-200 bg-purple-50/40 hover:border-purple-400 hover:bg-purple-50"
              } ${loading ? "pointer-events-none opacity-60" : ""}`}
            >
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                disabled={loading}
                className="hidden"
              />

              {file ? (
                <>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-500">
                    <FaFilePdf className="text-3xl" />
                  </div>

                  <h3 className="mt-4 max-w-full break-all font-bold text-slate-800">
                    {file.name}
                  </h3>

                  <p className="mt-2 text-xs text-slate-500">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <FaCheckCircle />
                    Resume selected successfully
                  </span>

                  <span className="mt-3 text-xs font-semibold text-purple-600">
                    Click to change file
                  </span>
                </>
              ) : (
                <>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                    <FaFileUpload className="text-3xl" />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-800">
                    Drop your PDF here
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    or click to browse your files
                  </p>

                  <span className="mt-5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-purple-700 shadow-sm">
                    Browse Files
                  </span>
                </>
              )}
            </label>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <FaShieldAlt className="text-purple-500" />
                <span className="text-xs font-medium text-slate-600">
                  PDF format only
                </span>
              </div>

              <span className="text-xs font-semibold text-slate-500">
                Max 5 MB
              </span>
            </div>

            <div className="mt-6">
              <button
                onClick={handleAnalyze}
                disabled={!file || loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading && analysisMode === "general" ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Analyzing Resume...
                  </>
                ) : (
                  <>
                    <FaRobot />
                    Analyze My Resume
                    <FaArrowRight />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Job Matching Panel */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-3 md:p-7">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <FaBriefcase className="text-xl" />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Job Description Matching
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Compare your resume with a specific job description to understand your compatibility.
                </p>
              </div>
            </div>

            <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
              <p className="text-xs font-semibold leading-6 text-blue-800">
                Upload your resume first, then paste the job description below to get your matching analysis.
              </p>
            </div>

            <label className="mb-3 block text-sm font-bold text-slate-700">
              Paste Job Description
            </label>

            <textarea
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setError("");
                setNotice("");
              }}
              disabled={loading}
              rows={11}
              placeholder={`Paste the complete job description here...

Example:
We are looking for a Software Developer with experience in Java,
React, Node.js, MongoDB, REST APIs and problem-solving...`}
              className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 disabled:bg-slate-100"
            />

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Minimum 50 characters required
              </span>

              <span className={`text-xs font-semibold ${
                jobDescription.trim().length >= 50
                  ? "text-emerald-600"
                  : "text-slate-400"
              }`}>
                {jobDescription.length} characters
              </span>
            </div>

            <button
              onClick={handleJobMatch}
              disabled={!file || loading || jobDescription.trim().length < 50}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-100 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading && analysisMode === "matching" ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Matching Your Resume...
                </>
              ) : (
                <>
                  <FaChartLine />
                  Match With Job Description
                  <FaArrowRight />
                </>
              )}
            </button>
          </div>
        </section>

        {/* Error and Notice */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-700">
            <FaTimes className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {notice && (
          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm font-medium text-blue-700">
            {notice}
          </div>
        )}

        {loading && (
          <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-purple-50 p-5 text-sm font-medium text-purple-700">
            <FaSpinner className="animate-spin" />
            Processing your request. Please wait and don't refresh the page.
          </div>
        )}

        {/* Bottom Tip */}
        <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50/70 p-5">
          <div className="flex items-start gap-3">
            <FaLightbulb className="mt-1 text-xl text-purple-600" />

            <div>
              <h3 className="font-bold text-purple-900">
                Resume Improvement Tip
              </h3>

              <p className="mt-1 text-sm leading-6 text-purple-700">
                Use measurable achievements, relevant technical skills, and clear project descriptions to make your resume more effective.
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default ResumeAnalyzer;
