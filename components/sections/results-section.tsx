"use client"

import { CheckCircle, AlertCircle, AlertTriangle, TrendingUp, Zap } from "lucide-react"
import { useState } from "react"

interface ResultProps {
  result: {
    status: "real" | "fake"
    confidence_real: number
    confidence_fake: number
    ml_prediction: string
    chatgpt_text_explanation: string
    chatgpt_image_explanation: string
    detected_keywords: string[]
    source_credibility: string
    sentiment: string
    writing_pattern_score: number
  }
}

export default function ResultsSection({ result }: ResultProps) {
  const [expandedDetail, setExpandedDetail] = useState<string | null>(null)

  const isReal = result.status === "real"
  const mainScore = isReal ? result.confidence_real : result.confidence_fake
  const mainScorePercent = Math.round(mainScore * 100)

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Analysis Results</h2>
        </div>

        {/* Main Result Card */}
        <div className={`glass rounded-2xl p-8 border-2 mb-8 ${isReal ? "border-green-500/50" : "border-red-500/50"}`}>
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="flex items-center gap-4 mb-6 md:mb-0">
              {isReal ? (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center">
                  <AlertCircle className="w-10 h-10 text-white" />
                </div>
              )}
              <div>
                <p className="text-gray-400 text-sm">Status</p>
                <h3 className={`text-4xl font-bold ${isReal ? "text-green-400" : "text-red-400"}`}>
                  {isReal ? "REAL" : "FAKE"}
                </h3>
              </div>
            </div>

            {/* Score Circle */}
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-700"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={`${(mainScore / 1) * 314} 314`}
                  className={`${isReal ? "text-green-500" : "text-red-500"}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className={`text-3xl font-bold ${isReal ? "text-green-400" : "text-red-400"}`}>
                  {mainScorePercent}%
                </span>
                <span className="text-xs text-gray-400">{isReal ? "Authentic" : "Fake"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* ML Prediction */}
          <div
            className="glass rounded-xl p-6 border border-blue-500/30 cursor-pointer hover:border-blue-500/60 transition-all duration-300"
            onClick={() => setExpandedDetail(expandedDetail === "ml" ? null : "ml")}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-400" />
                ML Prediction
              </h4>
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform ${expandedDetail === "ml" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            <p className="text-blue-300 font-semibold">{result.ml_prediction}</p>
            {expandedDetail === "ml" && (
              <p className="text-gray-400 text-sm mt-4">
                Using advanced machine learning models (LSTM, Transformer) to analyze linguistic patterns and content
                authenticity.
              </p>
            )}
          </div>

          {/* ChatGPT Text Analysis */}
          <div
            className="glass rounded-xl p-6 border border-purple-500/30 cursor-pointer hover:border-purple-500/60 transition-all duration-300"
            onClick={() => setExpandedDetail(expandedDetail === "gpt" ? null : "gpt")}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                ChatGPT Analysis
              </h4>
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform ${expandedDetail === "gpt" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            <p className="text-purple-300 text-sm">{result.chatgpt_text_explanation}</p>
          </div>

          {/* Source Credibility */}
          <div className="glass rounded-xl p-6 border border-cyan-500/30">
            <h4 className="text-lg font-semibold text-white mb-4">Source Credibility</h4>
            <div className="flex items-center justify-between">
              <span className="text-cyan-300 font-semibold">{result.source_credibility}</span>
              <div className="w-24 h-2 rounded-full bg-slate-700 overflow-hidden">
                <div
                  className={`h-full ${result.source_credibility === "High" ? "w-4/5 bg-green-500" : result.source_credibility === "Medium" ? "w-3/5 bg-yellow-500" : "w-2/5 bg-red-500"}`}
                />
              </div>
            </div>
          </div>

          {/* Writing Pattern */}
          <div className="glass rounded-xl p-6 border border-blue-500/30">
            <h4 className="text-lg font-semibold text-white mb-4">Writing Pattern Score</h4>
            <div className="flex items-center justify-between">
              <span className="text-blue-300 font-semibold">{Math.round(result.writing_pattern_score * 100)}%</span>
              <div className="w-24 h-2 rounded-full bg-slate-700 overflow-hidden">
                <div className="h-full w-4/5 bg-blue-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Detected Keywords */}
        <div className="glass rounded-xl p-6 border border-purple-500/30 mb-8">
          <h4 className="text-lg font-semibold text-white mb-4">Detected Keywords</h4>
          <div className="flex flex-wrap gap-3">
            {result.detected_keywords.map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-full text-sm bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/20 text-purple-300"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="glass rounded-xl p-6 border border-cyan-500/30">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Sentiment Analysis</h4>
              <span className="text-cyan-300 font-semibold">{result.sentiment}</span>
            </div>
            <AlertTriangle className="w-8 h-8 text-cyan-400" />
          </div>
        </div>
      </div>
    </section>
  )
}
