import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Github, Chrome, Sparkles } from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 -left-48 w-96 h-96 bg-cyber-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-neon-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-md w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-900/30 border border-cyber-700/50 mb-6">
            <Sparkles className="w-4 h-4 text-neon-400" />
            <span className="text-sm font-medium text-cyber-300">Join 50,000+ Developers</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-2">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-slate-400">
            {isSignUp 
              ? 'Start your learning journey today' 
              : 'Continue your learning journey'
            }
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-glow p-8"
        >
          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <button className="w-full py-3 px-4 rounded-xl border border-cyber-700/50 hover:bg-cyber-900/30 transition-all flex items-center justify-center gap-3 group">
              <Chrome className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              <span>Continue with Google</span>
            </button>
            <button className="w-full py-3 px-4 rounded-xl border border-cyber-700/50 hover:bg-cyber-900/30 transition-all flex items-center justify-center gap-3 group">
              <Github className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              <span>Continue with GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyber-900/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-void-900 text-slate-400">Or continue with email</span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-cyber-700" />
                  <span className="text-slate-400">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-cyber-400 hover:text-cyber-300 transition-colors">
                  Forgot password?
                </Link>
              </div>
            )}

            <button type="submit" className="btn-primary w-full text-lg py-3">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          {/* Toggle Form */}
          <div className="mt-6 text-center text-sm">
            <span className="text-slate-400">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            </span>
            {' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-cyber-400 hover:text-cyber-300 font-medium transition-colors"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </div>

          {isSignUp && (
            <p className="mt-4 text-xs text-center text-slate-500">
              By signing up, you agree to our{' '}
              <Link to="/terms" className="text-cyber-400 hover:underline">Terms of Service</Link>
              {' '}and{' '}
              <Link to="/privacy" className="text-cyber-400 hover:underline">Privacy Policy</Link>
            </p>
          )}
        </motion.div>

        {/* Quick Access */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-center"
        >
          <Link to="/" className="text-sm text-slate-400 hover:text-cyber-400 transition-colors">
            ← Back to home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
