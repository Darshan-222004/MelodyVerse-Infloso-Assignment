import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, UserPlus, Music, Upload, X } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Input from '../UI/Input'
import Button from '../UI/Button'
import Card from '../UI/Card'
import PasswordStrength from '../UI/PasswordStrength'

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    profilePicture: null
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register } = useAuth()
  const navigate = useNavigate()

  const passwordRequirements = [
    { id: 1, text: 'At least 8 characters', met: formData.password.length >= 8 },
    { id: 2, text: 'Contains uppercase letter', met: /[A-Z]/.test(formData.password) },
    { id: 3, text: 'Contains lowercase letter', met: /[a-z]/.test(formData.password) },
    { id: 4, text: 'Contains number', met: /[0-9]/.test(formData.password) },
    { id: 5, text: 'Contains special character', met: /[^A-Za-z0-9]/.test(formData.password) },
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) newErrors.username = 'Username is required'
    else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters'
    else if (formData.username.length > 20) newErrors.username = 'Username must be less than 20 characters'

    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'

    if (!formData.password) newErrors.password = 'Password is required'
    else if (!passwordRequirements.every(req => req.met)) newErrors.password = 'Password does not meet all requirements'

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password'
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'

    if (!agreeToTerms) newErrors.terms = 'You must agree to the terms and conditions'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    const result = await register({
      username: formData.username,
      email: formData.email,
      password: formData.password
    })

    if (result.success) {
      toast.success('Account created! Please check your email for verification. 📧')
      navigate('/login')
    } else toast.error(result.message)
    setLoading(false)
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormData(prev => ({ ...prev, [name]: files ? files[0] : value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) return toast.error('File size must be less than 5MB')
      if (!file.type.startsWith('image/')) return toast.error('Please select an image file')
      setFormData(prev => ({ ...prev, profilePicture: file }))
      toast.success('Profile picture selected! 🖼️')
    }
  }

  return (
    <>
      {/* 🌌 Galaxy Background with Floating Stars */}
      <style>{`
        body {
          background: radial-gradient(ellipse at bottom, #0a0a2e 0%, #000 100%);
          overflow-x: hidden;
          font-family: 'Poppins', sans-serif;
        }

        .stars {
          position: fixed;
          width: 100%;
          height: 100%;
          background: transparent url('https://www.transparenttextures.com/patterns/stardust.png') repeat;
          animation: moveStars 100s linear infinite;
          z-index: 0;
          opacity: 0.7;
        }

        @keyframes moveStars {
          from { background-position: 0 0; }
          to { background-position: 10000px 10000px; }
        }

        .twinkle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 6px 3px rgba(147,51,234,0.6);
          animation: twinkle 2s infinite ease-in-out alternate;
        }

        @keyframes twinkle {
          0% { opacity: 0.3; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1.2); }
        }

        .neon-glow {
          box-shadow: 0 0 20px rgba(168,85,247,0.5), 0 0 40px rgba(79,70,229,0.6);
        }

        .neon-text {
          text-shadow: 0 0 15px #a855f7, 0 0 35px #7e22ce, 0 0 55px #4f46e5;
        }
      `}</style>

      <div className="stars"></div>
      <div className="twinkle" style={{ top: '20%', left: '10%' }}></div>
      <div className="twinkle" style={{ top: '50%', left: '70%' }}></div>
      <div className="twinkle" style={{ top: '80%', left: '40%' }}></div>

      {/* Original Signup Card + Full Form */}
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <Card className="w-full max-w-md">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-center mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow"
            >
              <Music className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-2 neon-text">MelodyVerse</h1>
            <p className="text-gray-400">Create your account</p>
          </motion.div>

          {/* 🔥 Your full existing form remains below */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Username" type="text" name="username" value={formData.username}
              onChange={handleChange} placeholder="Choose a username (3-20 characters)"
              error={errors.username} required maxLength={20} />

            <Input label="Email" type="email" name="email" value={formData.email}
              onChange={handleChange} placeholder="Enter your email"
              error={errors.email} required />

            <div className="relative">
              <Input label="Password" type={showPassword ? 'text' : 'password'} name="password"
                value={formData.password} onChange={handleChange}
                placeholder="Create a strong password" error={errors.password} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {formData.password && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <PasswordStrength password={formData.password} />
              </motion.div>
            )}

            <div className="relative">
              <Input label="Confirm Password" type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword" value={formData.confirmPassword} onChange={handleChange}
                placeholder="Confirm your password" error={errors.confirmPassword} required />
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Profile Picture (Optional)
              </label>
              <div className="flex items-center space-x-4">
                {formData.profilePicture && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-500">
                    <img src={URL.createObjectURL(formData.profilePicture)}
                      alt="Profile preview" className="w-full h-full object-cover" />
                  </motion.div>
                )}
                <label className="flex-1 cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  <div className="input-field flex items-center justify-center space-x-2 hover:border-purple-500 transition-colors cursor-pointer">
                    <Upload size={18} />
                    <span>{formData.profilePicture ? 'Change Image' : 'Upload Image'}</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="mb-4">
              <label className="flex items-start space-x-3 text-sm text-gray-300 cursor-pointer group">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center w-5 h-5 mt-0.5">
                  <input type="checkbox" checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-600 bg-dark-100 text-purple-600 focus:ring-purple-500 focus:ring-2" />
                </motion.div>
                <span className="group-hover:text-gray-200 transition-colors">
                  I agree to the{' '}
                  <button type="button" className="text-purple-400 hover:text-purple-300 underline"
                    onClick={() => toast.success('Terms modal opens!')}>Terms</button>
                  {' '}and{' '}
                  <button type="button" className="text-purple-400 hover:text-purple-300 underline"
                    onClick={() => toast.success('Privacy modal opens!')}>Privacy</button>
                </span>
              </label>
              {errors.terms && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-red-400 text-sm mt-2 flex items-center space-x-1">
                  <X size={16} />
                  <span>{errors.terms}</span>
                </motion.p>
              )}
            </div>

            <Button type="submit" disabled={loading || !agreeToTerms}
              className="w-full mt-2 flex items-center justify-center space-x-2">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  <span>Create Account</span>
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link to="/login"
                className="text-purple-400 hover:text-purple-300 font-semibold transition-colors underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </>
  )
}

export default Signup
