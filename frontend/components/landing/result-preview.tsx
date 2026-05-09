"use client"

import { motion } from "framer-motion"

const strengths = [
  "Strong technical skills section",
  "Clear and concise work experience",
  "Quantified achievements with metrics",
  "Professional formatting and layout",
]

const weaknesses = [
  "Missing LinkedIn profile link",
  "No portfolio or GitHub link",
  "Skills section could be more detailed",
]

const improvements = [
  "Add more industry-specific keywords",
  "Include a professional summary",
  "Highlight leadership experiences",
  "Add relevant certifications",
]

export function ResultPreview() {
  return (
    <section id="about" className="relative py-32 px-4">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-4 py-2 mb-6">
            <span className="text-sm font-medium text-neon-cyan">Demo</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            See{" "}
            <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple bg-clip-text text-transparent">
              Results
            </span>{" "}
            in Action
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Here&apos;s a sample analysis showing what insights you&apos;ll receive
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Main result card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-1 backdrop-blur-xl">
            {/* Animated border */}
            <motion.div
              animate={{
                background: [
                  "linear-gradient(0deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                  "linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                  "linear-gradient(180deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                  "linear-gradient(270deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                  "linear-gradient(360deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-3xl opacity-30"
            />
            
            <div className="relative rounded-[calc(1.5rem-4px)] bg-[#0a0a1a]/90 p-8 md:p-10">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 pb-8 border-b border-white/10">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Resume Analysis Report</h3>
                  <p className="text-white/50">Generated for: john_doe_resume.pdf</p>
                </div>
                
                {/* ATS Score */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <svg className="h-24 w-24 -rotate-90 transform">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-white/10"
                      />
                      <motion.circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        strokeWidth="8"
                        strokeLinecap="round"
                        className="text-neon-cyan"
                        initial={{ strokeDasharray: "0 251.2" }}
                        whileInView={{ strokeDasharray: "213.5 251.2" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        stroke="url(#scoreGradient)"
                      />
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="50%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="text-2xl font-bold text-white"
                      >
                        85%
                      </motion.span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-white/50">ATS Score</p>
                    <p className="text-lg font-semibold text-neon-cyan">Excellent</p>
                  </div>
                </div>
              </div>

              {/* Analysis Grid */}
              <div className="grid gap-8 md:grid-cols-3">
                {/* Strengths */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/20">
                      <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-green-400">Strengths</h4>
                  </div>
                  <ul className="space-y-3">
                    {strengths.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-start gap-2 text-sm text-white/70"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-400 flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Weaknesses */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="rounded-2xl border border-orange-500/20 bg-orange-500/5 p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/20">
                      <svg className="h-5 w-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-orange-400">Weaknesses</h4>
                  </div>
                  <ul className="space-y-3">
                    {weaknesses.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-2 text-sm text-white/70"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Improvements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="rounded-2xl border border-neon-blue/20 bg-neon-blue/5 p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-blue/20">
                      <svg className="h-5 w-5 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-neon-blue">Improvements</h4>
                  </div>
                  <ul className="space-y-3">
                    {improvements.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-start gap-2 text-sm text-white/70"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-neon-blue flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
