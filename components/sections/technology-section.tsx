import { Database, Brain, Zap, CheckCircle, Code, ArrowRight } from "lucide-react"

const techSteps = [
  {
    number: "01",
    title: "Preprocessing",
    description: "Text normalization, tokenization, and feature extraction from raw input",
    icon: Code,
  },
  {
    number: "02",
    title: "ML Prediction",
    description: "Advanced models analyze patterns using Naive Bayes, LSTM, and Transformers",
    icon: Brain,
  },
  {
    number: "03",
    title: "ChatGPT Analysis",
    description: "GPT-4 performs semantic analysis and cross-reference verification",
    icon: Zap,
  },
  {
    number: "04",
    title: "Confidence Scoring",
    description: "Ensemble methods combine predictions for final reliability score",
    icon: CheckCircle,
  },
]

export default function TechnologySection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Technology & Pipeline</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Advanced AI-powered verification process combining ML and ChatGPT
          </p>
        </div>

        {/* Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass rounded-lg p-6 border border-blue-500/20">
            <Database className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">ML Models</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• Naive Bayes</li>
              <li>• LSTM Networks</li>
              <li>• Transformer Models</li>
            </ul>
          </div>

          <div className="glass rounded-lg p-6 border border-purple-500/20">
            <Brain className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">ChatGPT</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• GPT-4 Vision</li>
              <li>• Text Analysis</li>
              <li>• Image Recognition</li>
            </ul>
          </div>

          <div className="glass rounded-lg p-6 border border-cyan-500/20">
            <Zap className="w-8 h-8 text-cyan-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Processing</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• Real-time analysis</li>
              <li>• 2.5s avg response</li>
              <li>• Batch processing</li>
            </ul>
          </div>

          <div className="glass rounded-lg p-6 border border-pink-500/20">
            <CheckCircle className="w-8 h-8 text-pink-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Confidence</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• Ensemble voting</li>
              <li>• 99.8% accuracy</li>
              <li>• Multi-factor validation</li>
            </ul>
          </div>
        </div>

        {/* Pipeline Visualization */}
        <div className="glass rounded-2xl p-8 border border-blue-500/30 overflow-x-auto">
          <div className="flex items-center justify-between min-w-max md:min-w-full">
            {techSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full glass border-2 border-blue-500/50 flex items-center justify-center mb-4 flex-shrink-0">
                      <Icon className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400 font-semibold">{step.number}</p>
                      <h4 className="text-sm font-semibold text-white">{step.title}</h4>
                    </div>
                  </div>
                  {index < techSteps.length - 1 && (
                    <ArrowRight className="w-6 h-6 text-blue-500/50 mx-4 flex-shrink-0" />
                  )}
                </div>
              )
            })}
          </div>

          {/* Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {techSteps.map((step, index) => (
              <div key={index} className="p-4 rounded-lg bg-slate-900/50 border border-slate-700">
                <p className="text-sm text-gray-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
