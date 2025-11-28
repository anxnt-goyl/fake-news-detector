import { Shield, Brain, Eye, Lock } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Real-Time ML Detection",
    description: "Advanced machine learning models analyze content patterns and linguistic markers",
    color: "from-blue-600 to-cyan-500",
  },
  {
    icon: Eye,
    title: "High Accuracy Prediction",
    description: "AI-powered classification achieving 99.8% accuracy in fake/real detection",
    color: "from-purple-600 to-blue-500",
  },
  {
    icon: Shield,
    title: "ChatGPT Integration",
    description: "Dual verification with GPT-4 vision for images and text analysis",
    color: "from-cyan-600 to-blue-500",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "Military-grade encryption with zero data retention policy",
    color: "from-purple-600 to-pink-500",
  },
]

export default function FeaturesSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive tools powered by cutting-edge AI technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative glass rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
              >
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-3 mb-4 flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
