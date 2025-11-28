"use client"

import { useState } from "react"
import HeroSection from "@/components/sections/hero-section"
import FeaturesSection from "@/components/sections/features-section"
import UploadSection from "@/components/sections/upload-section"
import ResultsSection from "@/components/sections/results-section"
import TechnologySection from "@/components/sections/technology-section"
import Footer from "@/components/sections/footer"

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [activeTab, setActiveTab] = useState<"text" | "image">("text")

  const handleAnalysis = async (input: string | File, type: "text" | "image") => {
    setIsAnalyzing(true)
    try {
      // Mock API call - replace with actual backend integration
      await new Promise((resolve) => setTimeout(resolve, 2500))

      const mockResult = {
        status: Math.random() > 0.5 ? "real" : "fake",
        confidence_real: Math.random() * 0.5 + 0.5,
        confidence_fake: Math.random() * 0.5,
        ml_prediction: Math.random() > 0.5 ? "Real News" : "Fake News",
        chatgpt_text_explanation:
          "The text demonstrates credible sourcing patterns with established linguistic markers of factual reporting. Cross-referenced claims align with known information patterns.",
        chatgpt_image_explanation:
          "Image metadata and composition analysis shows authenticity indicators. No signs of manipulation or synthetic generation detected.",
        detected_keywords: ["credible", "verified", "authentic", "legitimate"],
        source_credibility: "High",
        sentiment: "Neutral",
        writing_pattern_score: 0.87,
      }

      setAnalysisResult(mockResult)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-purple-950 to-slate-950" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-cyan-600/20 to-blue-600/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <HeroSection />
      <FeaturesSection />
      <UploadSection
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onAnalysis={handleAnalysis}
        isAnalyzing={isAnalyzing}
      />
      {analysisResult && <ResultsSection result={analysisResult} />}
      <TechnologySection />
      <Footer />
    </div>
  )
}
