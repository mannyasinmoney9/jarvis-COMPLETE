import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, Clock, Award, Target, PlayCircle, BookOpen,
  Star, Calendar, Flame, Trophy, ChevronRight
} from 'lucide-react'
import { userProgress, coursesData } from '../data/coursesData'

export default function Dashboard() {
  const enrolledCourses = coursesData.slice(0, 3) // Mock enrolled courses
  const continueLearning = enrolledCourses[0]

  const stats = [
    {
      label: 'Courses Enrolled',
      value: userProgress.coursesEnrolled,
      icon: BookOpen,
      color: 'from-cyber-600 to-cyber-500',
      change: '+2 this month'
    },
    {
      label: 'Courses Completed',
      value: userProgress.coursesCompleted,
      icon: Award,
      color: 'from-neon-600 to-neon-500',
      change: '+1 this week'
    },
    {
      label: 'Learning Hours',
      value: userProgress.totalHoursLearned,
      icon: Clock,
      color: 'from-purple-600 to-purple-500',
      change: '+12 this week'
    },
    {
      label: 'Current Streak',
      value: `${userProgress.currentStreak} days`,
      icon: Flame,
      color: 'from-orange-600 to-orange-500',
      change: 'Keep it up!'
    }
  ]

  const achievements = [
    { title: 'First Course', icon: '🎯', unlocked: true },
    { title: '7-Day Streak', icon: '🔥', unlocked: true },
    { title: 'Code Master', icon: '💻', unlocked: true },
    { title: '50 Hours', icon: '⏰', unlocked: false },
    { title: 'Team Player', icon: '🤝', unlocked: false },
    { title: 'AI Expert', icon: '🤖', unlocked: false },
  ]

  const upcomingDeadlines = [
    { course: 'Full-Stack JavaScript', task: 'Complete final project', dueIn: '2 days' },
    { course: 'Python Data Science', task: 'Submit quiz answers', dueIn: '5 days' },
  ]

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="gradient-text">Developer</span> 👋
          </h1>
          <p className="text-slate-400">Ready to continue your learning journey?</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="card-glow p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs text-neon-400 font-medium">{stat.change}</span>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            )
          })}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <PlayCircle className="w-6 h-6 text-cyber-400" />
                Continue Learning
              </h2>
              <div className="card-glow p-6 hover:scale-[1.02] transition-all">
                <div className="flex items-start gap-6">
                  <div className="text-5xl">{continueLearning.image}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 rounded text-xs bg-cyber-900/50 text-cyber-300 border border-cyber-700/30">
                        {continueLearning.level}
                      </span>
                      <span className="text-sm text-slate-400">65% complete</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{continueLearning.title}</h3>
                    <p className="text-sm text-slate-400 mb-4">
                      Next up: Building Authentication System
                    </p>
                    <div className="w-full bg-void-900 rounded-full h-2 mb-4">
                      <div className="bg-gradient-to-r from-cyber-600 to-neon-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <Link to={`/course/${continueLearning.slug}`} className="btn-primary inline-flex items-center gap-2">
                      Continue Course
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* My Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-cyber-400" />
                My Courses
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {enrolledCourses.map((course, index) => (
                  <Link
                    key={course.id}
                    to={`/course/${course.slug}`}
                    className="card-glow p-4 hover:scale-[1.02] transition-all"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-3xl">{course.image}</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold mb-1 truncate">{course.title}</h3>
                        <p className="text-xs text-slate-400">{course.instructor.name}</p>
                      </div>
                    </div>
                    <div className="w-full bg-void-900 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-cyber-600 to-neon-600 h-1.5 rounded-full" 
                        style={{ width: `${(index + 1) * 25}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{(index + 1) * 25}% complete</p>
                  </Link>
                ))}
              </div>
              <Link to="/courses" className="btn-secondary mt-4 inline-flex items-center gap-2">
                Browse More Courses
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Upcoming Deadlines */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-cyber-400" />
                Upcoming Deadlines
              </h2>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline, index) => (
                  <div key={index} className="card-glow p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">{deadline.task}</h3>
                      <p className="text-sm text-slate-400">{deadline.course}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs bg-neon-900/30 text-neon-400 font-medium">
                      {deadline.dueIn}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-cyber-400" />
                Achievements
              </h2>
              <div className="card-glow p-6">
                <div className="grid grid-cols-3 gap-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-xl text-center ${
                        achievement.unlocked
                          ? 'bg-gradient-to-br from-cyber-600/20 to-neon-600/20 border border-cyber-700/50'
                          : 'bg-void-900/30 opacity-50'
                      }`}
                    >
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <p className="text-xs font-medium">{achievement.title}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-cyber-900/30">
                  <p className="text-sm text-slate-400">
                    <span className="text-cyber-400 font-bold">{userProgress.skillPoints}</span> Skill Points
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-cyber-400" />
                Activity
              </h2>
              <div className="card-glow p-6">
                <div className="space-y-4">
                  {[
                    { action: 'Completed lesson', course: 'React Masterclass', time: '2 hours ago' },
                    { action: 'Earned badge', course: 'Code Master', time: '1 day ago' },
                    { action: 'Started course', course: 'Python ML', time: '3 days ago' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 pb-4 border-b border-cyber-900/30 last:border-0">
                      <div className="w-2 h-2 rounded-full bg-neon-400 mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-slate-400">{activity.course}</p>
                        <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
