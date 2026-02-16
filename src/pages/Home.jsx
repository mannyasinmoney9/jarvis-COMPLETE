import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, Sparkles, Code2, Brain, Zap, Trophy, Users, 
  Star, TrendingUp, BookOpen, Target, Rocket, CheckCircle2
} from 'lucide-react'
import { coursesData, categories } from '../data/coursesData'

export default function Home() {
  const featuredCourses = coursesData.filter(c => c.featured)

  const stats = [
    { label: 'Active Students', value: '50,000+', icon: Users },
    { label: 'Courses Available', value: '500+', icon: BookOpen },
    { label: 'Success Rate', value: '94%', icon: Target },
    { label: 'Job Placements', value: '12,000+', icon: Rocket }
  ]

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Get personalized recommendations and instant help from our advanced AI assistant'
    },
    {
      icon: Code2,
      title: 'Live Code Editor',
      description: 'Practice coding directly in your browser with real-time feedback'
    },
    {
      icon: Trophy,
      title: 'Earn Certificates',
      description: 'Gain industry-recognized credentials to showcase your achievements'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with 50,000+ developers and get help from peers and mentors'
    }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated background elements */}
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

        <div className="relative max-w-7xl mx-auto text-center z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-900/30 border border-cyber-700/50 mb-8"
          >
            <Sparkles className="w-4 h-4 text-neon-400" />
            <span className="text-sm font-medium text-cyber-300">Powered by Advanced AI</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="block mb-2">Master Code.</span>
            <span className="block gradient-text">Build the Future.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-12"
          >
            Level up your development skills with AI-powered courses, real-world projects, 
            and a community of 50,000+ developers. Start learning today—completely free.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/courses" className="btn-primary text-lg px-8 py-4 flex items-center gap-2">
              Start Learning Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/courses" className="btn-secondary text-lg px-8 py-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Explore Courses
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="card-glow p-6 text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-cyber-400" />
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              )
            })}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-cyber-700 rounded-full p-1">
            <div className="w-1 h-2 bg-cyber-400 rounded-full mx-auto"></div>
          </div>
        </motion.div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-900/30 border border-neon-700/50 mb-4"
            >
              <TrendingUp className="w-4 h-4 text-neon-400" />
              <span className="text-sm font-medium text-neon-300">Most Popular</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-bold mb-4"
            >
              Featured <span className="gradient-text">Courses</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-slate-400 max-w-2xl mx-auto"
            >
              Hand-picked courses to accelerate your journey from beginner to professional developer
            </motion.p>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/course/${course.slug}`}>
                  <div className="card-glow p-6 h-full hover:scale-105 transition-all duration-300 group">
                    {/* Course Header */}
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{course.image}</span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyber-900/50 text-cyber-300 border border-cyber-700/30">
                        {course.level}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 group-hover:text-cyber-300 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-4">
                      {course.shortDescription}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
                      <span>{course.duration}</span>
                      <span>•</span>
                      <span>{course.lessons} lessons</span>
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
                        <p className="text-xs text-slate-500">{course.instructor.students.toLocaleString()} students</p>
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
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link to="/courses" className="btn-secondary text-lg px-8 py-3 inline-flex items-center gap-2">
              View All Courses
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold text-center mb-12"
          >
            Why Choose <span className="gradient-text">JARVIS?</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-glow p-6 text-center"
                >
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-cyber-600/20 to-neon-600/20 mb-4">
                    <Icon className="w-8 h-8 text-cyber-400" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold text-center mb-12"
          >
            Explore <span className="gradient-text">Categories</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/courses?category=${category.name}`}
                  className="card-glow p-6 text-center hover:scale-105 transition-all duration-300 block"
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-bold mb-1">{category.name}</h3>
                  <p className="text-sm text-slate-400">{category.count} courses</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative card-glow p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-600/10 to-neon-600/10"></div>
            
            <div className="relative z-10">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
              >
                Ready to <span className="gradient-text">Level Up</span>?
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto"
              >
                Join 50,000+ developers who are already building their future with JARVIS. 
                Start learning today—completely free.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link to="/courses" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
                  Start Learning Now
                  <Rocket className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
