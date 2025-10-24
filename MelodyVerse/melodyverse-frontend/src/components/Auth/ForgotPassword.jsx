import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Music } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Input from "../UI/Input";
import Button from "../UI/Button";
import Card from "../UI/Card";

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validateEmail = () => {
    if (!email.trim()) {
      setError('Email is required')
      return false
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email is invalid')
      return false
    }
    setError('')
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateEmail()) return
    setLoading(true)

    // simulate sending reset link
    setTimeout(() => {
      toast.success(`Password reset link sent to ${email}!`)
      setSubmitted(true)
      setLoading(false)
    }, 2000)
  }

  // 🌌 Background stars + animation
  return (
    <>
      <style>{`
        body {
          margin: 0;
          background: #000;
          font-family: 'Poppins', sans-serif;
          color: white;
          overflow-x: hidden;
        }

        /* === Galaxy Background === */
        .galaxy-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at bottom, #0a001a, #000);
          overflow: hidden;
          z-index: 0;
        }

        .stars, .stars2, .stars3 {
          position: absolute;
          width: 300%;
          height: 300%;
          background-repeat: repeat;
          background-size: contain;
          animation: moveStars 180s linear infinite;
        }
        .stars {
          background-image:
            radial-gradient(1.5px 1.5px at 30px 40px, #fff, transparent),
            radial-gradient(1px 1px at 80px 120px, #b19cd9, transparent),
            radial-gradient(2px 2px at 200px 300px, #d8b4fe, transparent),
            radial-gradient(1px 1px at 400px 600px, #a78bfa, transparent);
          animation-duration: 160s;
        }
        .stars2 {
          background-image:
            radial-gradient(2px 2px at 100px 80px, #a78bfa, transparent),
            radial-gradient(1.5px 1.5px at 600px 300px, #7dd3fc, transparent),
            radial-gradient(1px 1px at 900px 1000px, #c084fc, transparent);
          animation-duration: 240s;
        }
        .stars3 {
          background-image:
            radial-gradient(1px 1px at 200px 150px, #7dd3fc, transparent),
            radial-gradient(1px 1px at 500px 700px, #c4b5fd, transparent),
            radial-gradient(0.8px 0.8px at 1000px 900px, #f0f9ff, transparent);
          animation-duration: 300s;
        }
        @keyframes moveStars {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-1000px) rotate(360deg); }
        }

        /* === Neon Glow Effects === */
        .neon-text {
          text-shadow: 0 0 10px #a855f7, 0 0 20px #7e22ce, 0 0 40px #4f46e5;
        }
        .neon-glow {
          box-shadow: 0 0 20px #a855f7, 0 0 40px #7e22ce;
        }

        /* === Input Field Animation === */
        input[type="email"] {
          transition: all 0.3s ease-in-out;
          border: 2px solid #4b5563;
          background: rgba(255,255,255,0.1);
          color: white;
        }
        input[type="email"]:hover,
        input[type="email"]:focus {
          border-color: #a855f7;
          box-shadow: 0 0 12px #a855f7;
          outline: none;
        }

        /* === Button Loading Spinner === */
        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid #fff;
          border-top: 3px solid transparent;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-right: 10px;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* 🌠 Moving Galaxy Background */}
      <div className="galaxy-bg">
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>

      {/* ✨ Forgot Password Card */}
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <Card className="w-full max-w-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.8 }}
              className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow"
            >
              <Music className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-2 neon-text">MelodyVerse</h1>
            <p className="text-gray-400">Reset your password</p>
          </motion.div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                error={error}
                required
              />

              <Button
                type="submit"
                disabled={loading}
                className="w-full mt-4 flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300"
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Sending...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </Button>

              <Link
                to="/login"
                className="flex items-center justify-center mt-4 text-purple-400 hover:text-purple-300 font-medium transition-all"
              >
                <span>← Back to Login</span>
              </Link>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Check Your Email</h2>
              <p className="text-gray-300 mb-4">
                We've sent a password reset link to:
                <br />
                <strong className="text-purple-400">{email}</strong>
              </p>
              <p className="text-gray-400 text-sm mb-6">
                The link will expire in 1 hour. Check your spam folder if you don’t see it.
              </p>
              <Link to="/login">
                <Button className="w-full">Return to Login</Button>
              </Link>
            </motion.div>
          )}
        </Card>
      </div>
    </>
  )
}

export default ForgotPassword
