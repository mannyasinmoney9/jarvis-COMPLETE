// Authentication Service
// This handles all authentication-related API calls

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Email configuration
const ADMIN_EMAIL = 'manniboh@gmail.com'

export const authService = {
  // Register new user
  async register(userData) {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...userData,
          notifyAdmin: true,
          adminEmail: ADMIN_EMAIL
        }),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        // Store token
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        // Show success message
        console.log('✅ Registration successful!')
        console.log(`📧 Verification email sent to ${userData.email}`)
        console.log(`📧 Notification sent to admin: ${ADMIN_EMAIL}`)
        
        return { success: true, data }
      } else {
        throw new Error(data.message || 'Registration failed')
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: error.message }
    }
  },

  // Login user
  async login(email, password) {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        console.log('✅ Login successful!')
        return { success: true, data }
      } else {
        throw new Error(data.message || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: error.message }
    }
  },

  // Verify email
  async verifyEmail(token) {
    try {
      const response = await fetch(`${API_URL}/auth/verify-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      })
      
      const data = await response.json()
      return { success: response.ok, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Request password reset
  async forgotPassword(email) {
    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        console.log('📧 Password reset email sent!')
      }
      
      return { success: response.ok, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Reset password
  async resetPassword(token, newPassword) {
    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, password: newPassword }),
      })
      
      const data = await response.json()
      return { success: response.ok, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Logout
  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    console.log('✅ Logged out successfully')
  },

  // Get current user
  getCurrentUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token')
  },

  // Get token
  getToken() {
    return localStorage.getItem('token')
  },

  // Mock registration (until backend is set up)
  async mockRegister(userData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          avatar: '👨‍💻',
          verified: false
        }
        
        const mockToken = 'mock_jwt_token_' + Date.now()
        
        localStorage.setItem('token', mockToken)
        localStorage.setItem('user', JSON.stringify(mockUser))
        
        console.log('✅ Mock Registration Successful!')
        console.log(`📧 In production, verification email would be sent to: ${userData.email}`)
        console.log(`📧 Admin notification would be sent to: ${ADMIN_EMAIL}`)
        console.log('User data:', mockUser)
        
        resolve({ 
          success: true, 
          data: { 
            user: mockUser, 
            token: mockToken,
            message: 'Registration successful! Check your email for verification.' 
          } 
        })
      }, 1000)
    })
  },

  // Mock login (until backend is set up)
  async mockLogin(email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 123,
          name: 'Alex Developer',
          email: email,
          avatar: '👨‍💻',
          verified: true
        }
        
        const mockToken = 'mock_jwt_token_' + Date.now()
        
        localStorage.setItem('token', mockToken)
        localStorage.setItem('user', JSON.stringify(mockUser))
        
        console.log('✅ Mock Login Successful!')
        console.log('User data:', mockUser)
        
        resolve({ 
          success: true, 
          data: { 
            user: mockUser, 
            token: mockToken 
          } 
        })
      }, 800)
    })
  }
}

// Email template for admin notification
export const getAdminNotificationTemplate = (userData) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; background: #0a0e1a; color: #ffffff; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #1a1f2e; border: 2px solid #22c8ef; border-radius: 12px; padding: 30px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 32px; font-weight: bold; color: #22c8ef; }
        .content { background: #0f1319; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">🤖 JARVIS Platform</div>
          <p>New User Registration</p>
        </div>
        <div class="content">
          <h2>New Student Enrolled!</h2>
          <p><strong>Name:</strong> ${userData.name}</p>
          <p><strong>Email:</strong> ${userData.email}</p>
          <p><strong>Registration Date:</strong> ${new Date().toLocaleString()}</p>
        </div>
        <div class="footer">
          <p>This is an automated notification from JARVIS Learning Platform</p>
        </div>
      </div>
    </body>
    </html>
  `
}
