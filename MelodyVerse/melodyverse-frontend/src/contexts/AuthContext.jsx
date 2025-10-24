import React, { createContext, useState, useContext, useEffect } from 'react'
import { loginUser, registerUser, getCurrentUser } from '../utils/api'

const AuthContext = createContext()

/**
 * Custom hook to use auth context
 * @returns {Object} Auth context values
 */
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

/**
 * Authentication provider component
 * Manages user authentication state and provides auth methods
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [rememberMe, setRememberMe] = useState(() => {
    // ✅ FIXED: Initialize from localStorage to persist across page reloads
    return localStorage.getItem('rememberMe') === 'true'
  })

  useEffect(() => {
    /**
     * Check for existing authentication token on app start
     * Uses localStorage for "Remember Me" and sessionStorage for temporary sessions
     */
    const checkExistingAuth = async () => {
      try {
        // ✅ FIXED: Proper token storage selection based on rememberMe
        const token = rememberMe 
          ? localStorage.getItem('token') 
          : sessionStorage.getItem('token')
        
        if (token) {
          const response = await getCurrentUser()
          setUser(response.data)
          console.log('✅ Auto-login successful for:', response.data.email)
        }
      } catch (error) {
        console.log('❌ Auto-login failed, clearing tokens:', error.message)
        // Clear invalid tokens
        localStorage.removeItem('token')
        sessionStorage.removeItem('token')
        localStorage.removeItem('rememberMe')
      } finally {
        setLoading(false)
      }
    }

    checkExistingAuth()
  }, [rememberMe])

  /**
   * Login user with credentials
   * @param {Object} credentials - User credentials
   * @returns {Object} Login result
   */
  const login = async (credentials) => {
    try {
      console.log('🔄 AuthContext login called with:', credentials)
      console.log('🔄 Remember me setting:', rememberMe)
      
      const response = await loginUser(credentials)
      console.log('✅ AuthContext login successful:', response.data)
      
      const { token, user } = response.data

      // ✅ FIXED: Real Remember Me implementation
      if (rememberMe) {
        // Persistent storage - survives browser restarts
        localStorage.setItem('token', token)
        localStorage.setItem('rememberMe', 'true')
        console.log('💾 Token saved to localStorage (persistent)')
      } else {
        // Temporary storage - cleared when browser closes
        sessionStorage.setItem('token', token)
        localStorage.setItem('rememberMe', 'false')
        console.log('💾 Token saved to sessionStorage (temporary)')
      }

      setUser(user)
      return { success: true }
    } catch (error) {
      console.log('❌ AuthContext login failed:', {
        error: error,
        response: error.response?.data,
        status: error.response?.status,
        message: error.message
      })
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  /**
   * Register new user
   * @param {Object} userData - User registration data
   * @returns {Object} Registration result
   */
  const register = async (userData) => {
    try {
      console.log('🔄 AuthContext register called with:', userData)
      const response = await registerUser(userData)
      console.log('✅ AuthContext register successful:', response.data)
      return { success: true, data: response.data }
    } catch (error) {
      console.log('❌ AuthContext register failed:', error.response?.data)
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  /**
   * Logout user and clear all stored data
   */
  const logout = () => {
    console.log('🚪 Logging out user')
    setUser(null)
    // ✅ FIXED: Clear both storage types on logout
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')
    localStorage.removeItem('rememberMe')
    console.log('🧹 All authentication data cleared')
  }

  /**
   * Update remember me preference
   * @param {boolean} value - Remember me setting
   */
  const updateRememberMe = (value) => {
    setRememberMe(value)
    localStorage.setItem('rememberMe', value.toString())
    console.log('📝 Remember Me updated to:', value)
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    rememberMe,
    setRememberMe: updateRememberMe, // ✅ FIXED: Use enhanced setter
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}