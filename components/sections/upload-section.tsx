"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, FileText, ImageIcon, Loader } from "lucide-react"

interface UploadSectionProps {
  activeTab: "text" | "image"
  setActiveTab: (tab: "text" | "image") => void
  onAnalysis: (input: string | File, type: "text" | "image") => Promise<void>
  isAnalyzing: boolean
}

export default function UploadSection({ activeTab, setActiveTab, onAnalysis, isAnalyzing }: UploadSectionProps) {
  const [textInput, setTextInput] = useState("")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const handleDragDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const handleAnalyzeText = async () => {
    if (textInput.trim()) {
      await onAnalysis(textInput, "text")
    }
  }

  const handleAnalyzeImage = async () => {
    if (uploadedFile) {
      await onAnalysis(uploadedFile, "image")
    }
  }

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Verify Content Now</span>
          </h2>
          <p className="text-gray-400 text-lg">Paste your text or upload an image for instant analysis</p>
        </div>

        {/* Tab selector */}
        <div className="flex gap-2 mb-8 p-1 glass rounded-lg border border-blue-500/30">
          <button
            onClick={() => setActiveTab("text")}
            className={`flex-1 py-3 rounded-md font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === "text"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FileText className="w-4 h-4" />
            Text Analysis
          </button>
          <button
            onClick={() => setActiveTab("image")}
            className={`flex-1 py-3 rounded-md font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === "image"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            Image Analysis
          </button>
        </div>

        {/* Text Input */}
        {activeTab === "text" && (
          <div className="glass rounded-xl p-8 border border-blue-500/30 mb-8">
            <label className="block text-sm font-semibold text-gray-300 mb-4">
              Paste your text, article, or message
            </label>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter the text you want to verify... (minimum 50 characters for best results)"
              className="w-full h-48 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
            />
            <div className="text-right text-sm text-gray-400 mt-2">{textInput.length} characters</div>

            <button
              onClick={handleAnalyzeText}
              disabled={!textInput.trim() || isAnalyzing}
              className="w-full mt-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Analyze with ML + ChatGPT
                </>
              )}
            </button>
          </div>
        )}

        {/* Image Upload */}
        {activeTab === "image" && (
          <div
            onDragDrop={handleDragDrop}
            onDragOver={(e) => e.preventDefault()}
            className="glass rounded-xl p-8 border-2 border-dashed border-blue-500/30 hover:border-blue-500/60 transition-all duration-300 mb-8 cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {uploadedFile ? uploadedFile.name : "Upload an Image"}
              </h3>
              <p className="text-gray-400 mb-4">Drag and drop or click to browse (JPG, PNG, WebP)</p>
              <button className="px-6 py-2 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                Select File
              </button>
            </div>

            {uploadedFile && (
              <div className="mt-6">
                <img
                  src={URL.createObjectURL(uploadedFile) || "/placeholder.svg"}
                  alt="Preview"
                  className="w-full max-h-64 rounded-lg object-cover"
                />
              </div>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation()
                handleAnalyzeImage()
              }}
              disabled={!uploadedFile || isAnalyzing}
              className="w-full mt-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Analyze with ML + ChatGPT
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
