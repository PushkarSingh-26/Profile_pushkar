import { Github, Linkedin, Mail, Phone, Code } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-slate-700 bg-slate-900/50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Personal Info */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Pushkar Singh</h3>
            <p className="text-gray-300 mb-4">
              AWS Engineer with UI/UX Designer passionate about building cloud-native solutions and creating seamless
              user experiences.
            </p>
            <div className="flex items-center text-gray-300 text-sm">
              <Phone className="h-4 w-4 mr-2" />
              <span>+91 7303028147</span>
            </div>
            <div className="flex items-center text-gray-300 text-sm mt-2">
              <Mail className="h-4 w-4 mr-2" />
              <span>pushkar7singh7@gmail.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#education" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Education
                </a>
              </li>
              <li>
                <a href="#experience" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#achievements" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Achievements
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 hover:text-blue-400 transition-colors p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-blue-400 transition-colors p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-blue-400 transition-colors p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
                aria-label="LeetCode"
              >
                <Code className="h-5 w-5" />
              </a>
              <a
                href="mailto:pushkar7singh7@gmail.com"
                className="text-gray-300 hover:text-blue-400 transition-colors p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Currently pursuing Master's at SRM IST, KTR
              <br />
              Available for internships and collaborations
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} Pushkar Singh. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Built with Next.js & Tailwind CSS</span>
              <span>•</span>
              <span>Designed with ❤️</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
