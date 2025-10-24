import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import { useTheme } from './contexts/ThemeContext'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import Navbar from './components/Layout/Navbar'
import ErrorBoundary from './components/UI/ErrorBoundary'
import { CardSkeleton } from './components/UI/Skeleton'

function App() {
  const { user, loading } = useAuth()
  const { isDark } = useTheme()

  if (loading) {
    return (
      <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-dark-300 to-dark-200' : 'bg-gradient-to-br from-gray-100 to-blue-50'} flex items-center justify-center p-4`}>
        <CardSkeleton />
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <div className={`min-h-screen transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-dark-300 to-dark-200 text-white' 
          : 'bg-gradient-to-br from-gray-50 to-blue-100 text-gray-900'
      }`}>
        {user && <Navbar />}
        <Routes>
          <Route 
            path="/" 
            element={user ? <Home /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/home" 
            element={user ? <Home /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/login" 
            element={!user ? <LoginPage /> : <Navigate to="/home" />} 
          />
          <Route 
            path="/signup" 
            element={!user ? <SignupPage /> : <Navigate to="/home" />} 
          />
          <Route 
            path="/forgot-password" 
            element={!user ? <ForgotPasswordPage /> : <Navigate to="/home" />} 
          />
        </Routes>
      </div>
    </ErrorBoundary>
  )
}

export default App