"use client"

import { ArrowRight, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(96,165,250,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.1)_1px,transparent_1px)] bg-[50px_50px]" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className={`inline-block mb-6 px-4 py-2 rounded-full glass border border-cyan-500/30 transform transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="flex items-center gap-2 text-sm font-medium">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              AI-Powered Verification
            </span>
          </div>
        </div>

        {/* Main headline */}
        <h1
          className={`text-5xl md:text-7xl font-bold mb-6 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <span className="gradient-text">Detect Fake News</span>
          <br />
          <span className="text-white">&</span>
          <br />
          <span className="gradient-text">Messages Instantly</span>
        </h1>

        {/* Subheading */}
        <p
          className={`text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto transform transition-all duration-1000 delay-200 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          AI-powered machine learning + ChatGPT analysis for real-time verification of text, news, posts, and images
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <button className="px-8 py-4 rounded-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2 group">
            Start Verification
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 rounded-lg font-semibold glass border border-blue-500/50 text-white hover:bg-blue-500/10 transition-all duration-300">
            Learn More
          </button>
        </div>

        {/* AI Scanning illustration */}
        <div
          className={`relative h-64 md:h-80 transform transition-all duration-1000 delay-500 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Animated scanning circles */}
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 animate-pulse" />
              <div className="absolute inset-4 rounded-full border-2 border-purple-500/30 animate-pulse delay-500" />
              <div className="absolute inset-8 rounded-full border-2 border-cyan-500/30 animate-pulse delay-700" />

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Scanning lines */}
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent animate-[slide-down_3s_ease-in-out_infinite]" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-3 gap-4 mt-16 transform transition-all duration-1000 delay-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="glass rounded-lg p-4 border border-blue-500/20">
            <div className="text-2xl font-bold gradient-text">99.8%</div>
            <div className="text-sm text-gray-400">Accuracy Rate</div>
          </div>
          <div className="glass rounded-lg p-4 border border-purple-500/20">
            <div className="text-2xl font-bold gradient-text">2.5s</div>
            <div className="text-sm text-gray-400">Avg Analysis</div>
          </div>
          <div className="glass rounded-lg p-4 border border-cyan-500/20">
            <div className="text-2xl font-bold gradient-text">10M+</div>
            <div className="text-sm text-gray-400">Verified Items</div>
          </div>
        </div>
      </div>
    </section>
  )
}
