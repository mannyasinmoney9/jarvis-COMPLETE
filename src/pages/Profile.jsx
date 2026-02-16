import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, Mail, MapPin, Calendar, Settings, Bell, Shield,
  Edit2, Camera, Save, Award, BookOpen, TrendingUp
} from 'lucide-react'
import { userProgress } from '../data/coursesData'

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const achievements = [
    { title: 'First Course', description: 'Enrolled in your first course', icon: '🎯', date: 'Jan 15, 2026' },
    { title: '7-Day Streak', description: 'Learned for 7 days straight', icon: '🔥', date: 'Feb 1, 2026' },
    { title: 'Code Master', description: 'Completed 50 coding exercises', icon: '💻', date: 'Feb 10, 2026' },
  ]

  const stats = [
    { label: 'Courses Completed', value: userProgress.coursesCompleted, icon: BookOpen },
    { label: 'Total Hours', value: userProgress.totalHoursLearned, icon: TrendingUp },
    { label: 'Certificates', value: userProgress.certificates, icon: Award },
    { label: 'Skill Points', value: userProgress.skillPoints, icon: TrendingUp },
  ]

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="card-glow p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-cyber-600 to-neon-600 flex items-center justify-center text-5xl">
                  👨‍💻
                </div>
                <button className="absolute bottom-0 right-0 p-2 rounded-lg bg-cyber-900 border border-cyber-700/50 hover:bg-cyber-800 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">Alex Developer</h1>
                <p className="text-slate-400 mb-4">Full-Stack Developer | JavaScript Enthusiast</p>
                <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>alex@example.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined Jan 2026</span>
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="btn-secondary flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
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

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-cyber-900/50 text-cyber-300 border border-cyber-700/50'
                      : 'bg-void-900/30 text-slate-400 hover:bg-void-900/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="card-glow p-8">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Alex Developer"
                      disabled={!isEditing}
                      className="w-full px-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="alex@example.com"
                      disabled={!isEditing}
                      className="w-full px-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input
                      type="text"
                      defaultValue="San Francisco, CA"
                      disabled={!isEditing}
                      className="w-full px-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Website</label>
                    <input
                      type="url"
                      placeholder="https://yourwebsite.com"
                      disabled={!isEditing}
                      className="w-full px-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea
                    rows={4}
                    defaultValue="Passionate full-stack developer with a love for JavaScript and modern web technologies."
                    disabled={!isEditing}
                    className="w-full px-4 py-3 rounded-xl bg-void-900/50 border border-cyber-900/30 focus:border-cyber-700/50 focus:outline-none transition-colors disabled:opacity-50 resize-none"
                  />
                </div>

                {isEditing && (
                  <div className="flex gap-3">
                    <button className="btn-primary flex items-center gap-2">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                    <button 
                      onClick={() => setIsEditing(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Your Achievements</h2>
                
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-cyber-600/10 to-neon-600/10 border border-cyber-700/30">
                      <div className="text-5xl mb-4">{achievement.icon}</div>
                      <h3 className="font-bold mb-2">{achievement.title}</h3>
                      <p className="text-sm text-slate-400 mb-2">{achievement.description}</p>
                      <p className="text-xs text-slate-500">{achievement.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Bell className="w-6 h-6 text-cyber-400" />
                    Notifications
                  </h2>
                  <div className="space-y-4">
                    {[
                      { label: 'Email notifications', description: 'Receive course updates via email' },
                      { label: 'Push notifications', description: 'Get notifications on your device' },
                      { label: 'Course reminders', description: 'Remind me to complete my courses' },
                    ].map((item, index) => (
                      <label key={index} className="flex items-center justify-between p-4 rounded-lg bg-void-900/50 border border-cyber-900/30 cursor-pointer hover:border-cyber-700/50 transition-colors">
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-slate-400">{item.description}</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5 rounded border-cyber-700" defaultChecked />
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-cyber-400" />
                    Privacy & Security
                  </h2>
                  <div className="space-y-4">
                    <button className="w-full p-4 rounded-lg bg-void-900/50 border border-cyber-900/30 hover:border-cyber-700/50 transition-colors text-left">
                      <p className="font-medium">Change Password</p>
                      <p className="text-sm text-slate-400">Update your password regularly</p>
                    </button>
                    <button className="w-full p-4 rounded-lg bg-void-900/50 border border-cyber-900/30 hover:border-cyber-700/50 transition-colors text-left">
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-sm text-slate-400">Add an extra layer of security</p>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
