"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";

type Analysis = {
  ats_score: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
};

function ResultCard({
  title,
  items,
  color,
}: {
  title: string;
  items: string[];
  color: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
      <h4 className={`mb-4 text-xl font-bold ${color}`}>{title}</h4>
      <ul className="space-y-3">
        {items?.map((item, index) => (
          <li key={index} className="text-sm leading-6 text-white/75">
            <span className="mr-2 text-white/40">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      setFileName(files[0].name);
      setSelectedFile(files[0]);
      setAnalysis(null);
    }
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;

      if (files && files.length > 0) {
        setFileName(files[0].name);
        setSelectedFile(files[0]);
        setAnalysis(null);
      }
    },
    [],
  );

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please upload a resume first");
      return;
    }

    setIsAnalyzing(true);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (error) {
      console.error(error);
      alert("Analysis failed");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="upload" className="relative py-32 px-4">
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Upload Your{" "}
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Resume
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Drop your PDF resume and let our AI analyze it in seconds
          </p>
        </motion.div>

        <label
          htmlFor="resume-upload"
          onDragEnter={handleDragIn}
          onDragLeave={handleDragOut}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className="relative block cursor-pointer group max-w-3xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-12">
            <div className="relative flex flex-col items-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full blur-2xl opacity-50" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border border-white/10">
                  <svg
                    className="h-10 w-10 text-neon-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
              </div>

              {fileName ? (
                <div className="text-center">
                  <p className="text-lg font-semibold text-white mb-2">
                    {fileName}
                  </p>
                  <p className="text-sm text-neon-cyan">Ready to analyze!</p>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setFileName(null);
                      setSelectedFile(null);
                      setAnalysis(null);
                    }}
                    className="mt-4 text-sm text-white/50 hover:text-white underline"
                  >
                    Choose different file
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-lg font-semibold text-white mb-2">
                    {isDragging
                      ? "Drop your resume here"
                      : "Drag & drop your resume"}
                  </p>
                  <p className="text-sm text-white/50 mb-4">
                    or click to browse
                  </p>
                  <span className="text-xs text-white/40">
                    PDF files only • Max 10MB
                  </span>
                </div>
              )}
            </div>
          </div>

          <input
            id="resume-upload"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>

        {fileName && (
          <div className="mt-6 text-center">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-500 disabled:opacity-50"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
            </button>
          </div>
        )}

        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 space-y-6"
          >
            <div className="rounded-3xl border border-cyan-400/30 bg-white/10 p-8 text-center backdrop-blur-xl">
              <p className="text-white/50 text-sm mb-2">AI Resume Analysis</p>
              <h3 className="text-4xl font-black text-white">Resume Report</h3>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-xl">
              <h4 className="text-xl font-bold text-neon-cyan mb-3">
                ATS Score
              </h4>
              <p className="text-6xl font-black text-white">
                {analysis.ats_score}
                <span className="text-2xl text-white/50">/100</span>
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <ResultCard
                title="Strengths"
                items={analysis.strengths}
                color="text-cyan-300"
              />
              <ResultCard
                title="Weaknesses"
                items={analysis.weaknesses}
                color="text-purple-300"
              />
              <ResultCard
                title="Improvements"
                items={analysis.improvements}
                color="text-blue-300"
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
