import { Link } from 'react-router-dom'
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    Product: ['Courses', 'Pricing', 'Enterprise', 'AI Assistant'],
    Company: ['About', 'Blog', 'Careers', 'Press Kit'],
    Resources: ['Documentation', 'Tutorials', 'Community', 'Support'],
    Legal: ['Privacy', 'Terms', 'Security', 'Compliance']
  }

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' }
  ]

  return (
    <footer className="relative mt-20 border-t border-cyber-900/30 bg-void-950/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyber-600 to-neon-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-void-950" />
              </div>
              <h2 className="text-2xl font-bold font-mono gradient-text">JARVIS</h2>
            </div>
            <p className="text-slate-400 text-sm mb-6 max-w-xs">
              Master code. Build the future. AI-powered learning platform for developers.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-cyber-900/30 border border-cyber-800/30 flex items-center justify-center hover:bg-cyber-800/40 hover:border-cyber-700/50 transition-all group"
                  >
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-cyber-400 transition-colors" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      to="#"
                      className="text-sm text-slate-400 hover:text-cyber-400 transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-cyber-900/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © 2026 JARVIS. Built for developers who build the future.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link to="#" className="hover:text-cyber-400 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-cyber-400 transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-cyber-400 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-600/5 rounded-full blur-3xl pointer-events-none"></div>
    </footer>
  )
}
