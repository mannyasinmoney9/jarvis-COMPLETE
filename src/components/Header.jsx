import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Search, User, BookOpen, LayoutDashboard, XCircle } from 'lucide-react'
import { coursesData } from '../data/coursesData'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { path: '/', label: 'Home', icon: Zap },
    { path: '/courses', label: 'Courses', icon: BookOpen },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ]

  const isActive = (path) => location.pathname === path

  // FUNCTIONAL SEARCH - Real-time filtering
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([])
      return
    }

    const query = searchQuery.toLowerCase()
    const results = coursesData.filter(course => 
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.shortDescription.toLowerCase().includes(query) ||
      course.tags.some(tag => tag.toLowerCase().includes(query)) ||
      course.category.toLowerCase().includes(query) ||
      course.instructor.name.toLowerCase().includes(query)
    ).slice(0, 5) // Show top 5 results

    setSearchResults(results)
  }, [searchQuery])

  const handleSearchResultClick = (slug) => {
    navigate(`/course/${slug}`)
    setIsSearchOpen(false)
    setSearchQuery('')
    setSearchResults([])
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`)
      setIsSearchOpen(false)
      setSearchQuery('')
      setSearchResults([])
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-cyber-900/30 backdrop-blur-xl bg-void-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo with Jarvis Robot Icon */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-500 to-neon-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative w-10 h-10 bg-gradient-to-br from-cyber-600 to-neon-600 rounded-lg flex items-center justify-center">
                {/* Jarvis Robot Head SVG */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-void-950">
                  <path d="M12 2C10.34 2 9 3.34 9 5V6H7C5.9 6 5 6.9 5 8V18C5 19.1 5.9 20 7 20H17C18.1 20 19 19.1 19 18V8C19 6.9 18.1 6 17 6H15V5C15 3.34 13.66 2 12 2Z" fill="currentColor"/>
                  <circle cx="9" cy="11" r="1.5" fill="#0a0e1a"/>
                  <circle cx="15" cy="11" r="1.5" fill="#0a0e1a"/>
                  <path d="M10 14H14" stroke="#0a0e1a" strokeWidth="1.5" strokeLinecap="round"/>
                  <rect x="11" y="4" width="2" height="2" fill="#0a0e1a"/>
                </svg>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold font-mono tracking-tight">
                <span className="gradient-text">JARVIS</span>
              </h1>
              <p className="text-xs text-cyber-400 font-mono hidden sm:block">AI-Powered Learning</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive(item.path)
                      ? 'text-cyber-300'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-cyber-900/30 border border-cyber-700/50 rounded-lg"
                      transition={{ type: 'spring', duration: 0.5 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Functional Search Button */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-cyber-900/30 rounded-lg transition-colors relative"
            >
              <Search className="w-5 h-5 text-slate-300" />
              {searchResults.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyber-500 rounded-full text-xs flex items-center justify-center">
                  {searchResults.length}
                </span>
              )}
            </button>
            <Link to="/login" className="btn-secondary flex items-center gap-2">
              <User className="w-4 h-4" />
              Sign In
            </Link>
            <Link to="/courses" className="btn-primary">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-cyber-900/30 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Search Dropdown */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-void-950/95 backdrop-blur-xl border-b border-cyber-900/30 shadow-2xl"
          >
            <div className="max-w-4xl mx-auto px-4 py-6">
              {/* Search Input */}
              <form onSubmit={handleSearchSubmit} className="relative mb-4">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search courses, topics, instructors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 bg-void-900/50 border border-cyber-900/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyber-700/50 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setSearchResults([])
                    }}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                )}
              </form>

              {/* Search Results */}
              {searchResults.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-sm text-slate-400 mb-3">Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}</p>
                  {searchResults.map((course) => (
                    <button
                      key={course.id}
                      onClick={() => handleSearchResultClick(course.slug)}
                      className="w-full text-left p-4 rounded-lg bg-void-900/50 hover:bg-cyber-900/20 border border-cyber-900/20 hover:border-cyber-700/50 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{course.image}</span>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold group-hover:text-cyber-300 transition-colors truncate">
                            {course.title}
                          </h4>
                          <p className="text-sm text-slate-400 mt-1 line-clamp-1">{course.shortDescription}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                            <span className="px-2 py-1 rounded bg-cyber-900/30 text-cyber-400">{course.category}</span>
                            <span>{course.level}</span>
                            <span>⭐ {course.rating}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`)
                      setIsSearchOpen(false)
                      setSearchQuery('')
                    }}
                    className="w-full py-3 text-center text-cyber-400 hover:text-cyber-300 font-medium transition-colors"
                  >
                    View all results →
                  </button>
                </div>
              ) : searchQuery.trim() !== '' ? (
                <div className="text-center py-8">
                  <p className="text-slate-400 mb-2">No courses found for "{searchQuery}"</p>
                  <button
                    onClick={() => navigate('/courses')}
                    className="text-cyber-400 hover:text-cyber-300 transition-colors"
                  >
                    Browse all courses →
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-slate-400">Start typing to search courses...</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-cyber-900/30 bg-void-950/95 backdrop-blur-xl"
          >
            <div className="px-4 py-6 space-y-4 safe-bottom">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-void-900/50 border border-cyber-900/30 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyber-700/50 transition-colors"
                />
              </div>

              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive(item.path)
                        ? 'bg-cyber-900/30 border border-cyber-700/50 text-cyber-300'
                        : 'text-slate-300 hover:bg-cyber-900/20'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              })}
              <div className="pt-4 space-y-3">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-secondary w-full flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4" />
                  Sign In
                </Link>
                <Link
                  to="/courses"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary w-full block text-center"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
