import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Star, Clock, BookOpen, Users, PlayCircle, CheckCircle2, 
  Award, Sparkles, ArrowRight, Download, Share2
} from 'lucide-react'
import { coursesData } from '../data/coursesData'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = coursesData.find(c => c.slug === slug)

  if (!course) {
    return (
      <div className="pt-32 pb-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Course Not Found</h1>
        <Link to="/courses" className="btn-primary">Browse All Courses</Link>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-slate-400 mb-8"
        >
          <Link to="/courses" className="hover:text-cyber-400 transition-colors">Courses</Link>
          <span>/</span>
          <span className="text-white">{course.title}</span>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyber-900/50 text-cyber-300 border border-cyber-700/30">
                  {course.level}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-neon-900/50 text-neon-300 border border-neon-700/30">
                  {course.category}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                {course.title}
              </h1>

              <p className="text-xl text-slate-300 mb-6">
                {course.description}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <span className="font-bold">{course.rating}</span>
                  <span className="text-slate-400">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-void-900/50 border border-cyber-900/30">
                <div className="text-4xl">{course.instructor.avatar}</div>
                <div>
                  <p className="text-sm text-slate-400">Created by</p>
                  <p className="font-bold text-lg">{course.instructor.name}</p>
                  <p className="text-sm text-slate-400">{course.instructor.title}</p>
                </div>
              </div>
            </motion.div>

            {/* What You'll Learn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-glow p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-neon-400" />
                What You'll Learn
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {course.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-neon-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Curriculum */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card-glow p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-cyber-400" />
                Course Curriculum
              </h2>
              <div className="space-y-3">
                {course.curriculum.map((section, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-void-900/50 border border-cyber-900/30 hover:border-cyber-700/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-cyber-900/50 border border-cyber-700/50 flex items-center justify-center text-sm font-bold text-cyber-400">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold">{section.title}</h3>
                          <p className="text-sm text-slate-400">{section.lessons} lessons</p>
                        </div>
                      </div>
                      <PlayCircle className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <h3 className="text-lg font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-sm bg-cyber-900/30 text-cyber-300 border border-cyber-700/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="sticky top-24"
            >
              {/* Price Card */}
              <div className="card-glow p-6 mb-6">
                <div className="text-center mb-6">
                  <span className="text-5xl">{course.image}</span>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold gradient-text">
                      ${course.discountedPrice}
                    </span>
                    <span className="text-xl text-slate-500 line-through">
                      ${course.price}
                    </span>
                  </div>
                  <div className="px-3 py-1 rounded-full text-sm bg-neon-900/30 text-neon-400 font-medium inline-block">
                    {Math.round((1 - course.discountedPrice / course.price) * 100)}% OFF - Limited Time
                  </div>
                </div>

                <button className="btn-primary w-full mb-3 text-lg flex items-center justify-center gap-2">
                  Enroll Now
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button className="btn-secondary w-full mb-6">
                  Add to Cart
                </button>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-neon-400" />
                    <span>Lifetime access</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-neon-400" />
                    <span>Certificate of completion</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-neon-400" />
                    <span>Download resources</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-neon-400" />
                    <span>AI assistant support</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 p-2 border border-cyber-700/50 rounded-lg hover:bg-cyber-900/30 transition-colors">
                    <Share2 className="w-5 h-5 mx-auto text-slate-400" />
                  </button>
                  <button className="flex-1 p-2 border border-cyber-700/50 rounded-lg hover:bg-cyber-900/30 transition-colors">
                    <Download className="w-5 h-5 mx-auto text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Course Includes */}
              <div className="card-glow p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-cyber-400" />
                  This course includes
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-slate-300">
                    <PlayCircle className="w-5 h-5 text-slate-400" />
                    <span>{course.duration} of video content</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <BookOpen className="w-5 h-5 text-slate-400" />
                    <span>{course.lessons} comprehensive lessons</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Users className="w-5 h-5 text-slate-400" />
                    <span>Community access</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Award className="w-5 h-5 text-slate-400" />
                    <span>Verified certificate</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
