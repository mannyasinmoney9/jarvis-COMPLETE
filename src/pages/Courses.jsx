import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Filter, Star, Clock, BookOpen, TrendingUp } from 'lucide-react'
import { coursesData, categories } from '../data/coursesData'

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

  const filteredCourses = coursesData.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesLevel && matchesSearch
  })

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Explore <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Choose from {coursesData.length}+ courses taught by industry experts
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-void-900/50 border border-cyber-900/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyber-700/50 transition-colors"
            />
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-3 mb-4 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === 'All'
                  ? 'bg-cyber-900/50 text-cyber-300 border border-cyber-700/50'
                  : 'bg-void-900/30 text-slate-400 hover:bg-void-900/50'
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                  selectedCategory === category.name
                    ? 'bg-cyber-900/50 text-cyber-300 border border-cyber-700/50'
                    : 'bg-void-900/30 text-slate-400 hover:bg-void-900/50'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Level Filter */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <span className="text-sm text-slate-400 flex-shrink-0">Level:</span>
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedLevel === level
                    ? 'bg-neon-900/50 text-neon-300 border border-neon-700/50'
                    : 'bg-void-900/30 text-slate-400 hover:bg-void-900/50'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 text-slate-400"
        >
          Showing {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <Link to={`/course/${course.slug}`}>
                <div className="card-glow p-6 h-full hover:scale-105 transition-all duration-300 group">
                  {/* Course Header */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{course.image}</span>
                    <div className="flex flex-col gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyber-900/50 text-cyber-300 border border-cyber-700/30">
                        {course.level}
                      </span>
                      {course.featured && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-neon-900/50 text-neon-300 border border-neon-700/30 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Popular
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Category */}
                  <div className="text-xs text-cyber-400 mb-2">{course.category}</div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-2 group-hover:text-cyber-300 transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                    {course.shortDescription}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {course.lessons} lessons
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                    <span className="ml-2 text-sm text-slate-400">({course.rating})</span>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center gap-3 pt-4 border-t border-cyber-900/30">
                    <div className="text-2xl">{course.instructor.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{course.instructor.name}</p>
                      <p className="text-xs text-slate-500">{course.students.toLocaleString()} students</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-2xl font-bold gradient-text">
                      ${course.discountedPrice}
                    </span>
                    <span className="text-sm text-slate-500 line-through">
                      ${course.price}
                    </span>
                    <span className="ml-auto px-2 py-1 rounded text-xs bg-neon-900/30 text-neon-400 font-medium">
                      {Math.round((1 - course.discountedPrice / course.price) * 100)}% OFF
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">No courses found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your filters or search query</p>
            <button
              onClick={() => {
                setSelectedCategory('All')
                setSelectedLevel('All')
                setSearchQuery('')
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
