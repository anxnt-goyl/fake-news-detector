import { Github, Twitter, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-blue-500/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-2">TruthGuard</h3>
            <p className="text-gray-400">AI-powered verification for a more trustworthy digital world</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-500/20 pt-8 mb-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="#"
              className="w-10 h-10 rounded-full glass border border-blue-500/30 flex items-center justify-center hover:border-blue-500/60 transition-all"
            >
              <Github className="w-5 h-5 text-blue-400" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full glass border border-purple-500/30 flex items-center justify-center hover:border-purple-500/60 transition-all"
            >
              <Twitter className="w-5 h-5 text-purple-400" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full glass border border-cyan-500/30 flex items-center justify-center hover:border-cyan-500/60 transition-all"
            >
              <Linkedin className="w-5 h-5 text-cyan-400" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full glass border border-pink-500/30 flex items-center justify-center hover:border-pink-500/60 transition-all"
            >
              <Mail className="w-5 h-5 text-pink-400" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-2">&copy; 2025 TruthGuard. All rights reserved.</p>
            <p className="text-gray-600 text-xs">Built using Machine Learning, ChatGPT, and Modern Web Technologies</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
