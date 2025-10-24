import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, LogIn, Music } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Input from '../UI/Input'
import Button from '../UI/Button'
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut' // ✅ NEW: Keyboard shortcuts

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login, rememberMe, setRememberMe } = useAuth()
  const navigate = useNavigate()

  // ✅ NEW: Keyboard shortcuts implementation
  useKeyboardShortcut('Enter', () => {
    if (formData.email && formData.password) {
      console.log('⌨️ Keyboard shortcut: Enter - Submitting login form')
      handleSubmit(new Event('submit'))
    }
  })

  useKeyboardShortcut('r', () => {
    console.log('⌨️ Keyboard shortcut: Ctrl+R - Toggling Remember Me')
    setRememberMe(!rememberMe)
    toast.success(`Remember Me ${!rememberMe ? 'enabled' : 'disabled'}`)
  })

  useKeyboardShortcut('s', () => {
    console.log('⌨️ Keyboard shortcut: Ctrl+S - Focusing on email field')
    document.querySelector('input[name="email"]')?.focus()
    toast.success('Focused on email field')
  })

  /**
   * Validates login form inputs
   * @returns {boolean} True if form is valid
   */
  const validateForm = () => {
    const newErrors = {}
    if (!formData.email.trim()) newErrors.email = 'Email or Username is required'
    if (!formData.password) newErrors.password = 'Password is required'
    else if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /**
   * Handles form submission
   * @param {Event} e - Form event
   */
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setLoading(true)
    
    const result = await login({
      email: formData.email,
      password: formData.password
    })

    if (result.success) {
      toast.success('Welcome back to MelodyVerse! 🎵')
      navigate('/home')
    } else {
      toast.error(result.message)
    }
    setLoading(false)
  }

  /**
   * Handles input changes and clears related errors
   * @param {Event} e - Input event
   */
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  // ✅ NEW: Keyboard shortcut help display
  useEffect(() => {
    const handleHelpShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault()
        toast.success(
          `Keyboard Shortcuts: 
          Enter - Submit form
          Ctrl+R - Toggle Remember Me
          Ctrl+S - Focus email field
          Ctrl+/ - Show this help`,
          { duration: 6000 }
        )
      }
    }

    document.addEventListener('keydown', handleHelpShortcut)
    return () => document.removeEventListener('keydown', handleHelpShortcut)
  }, [])

  return (
    <>
      <style>{`
        body {
          margin: 0;
          background: #000;
          color: white;
          font-family: 'Poppins', sans-serif;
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

/* === More Stars Layers === */
.stars, .stars2, .stars3 {
  position: absolute;
  width: 300%;
  height: 300%;
  background-repeat: repeat;
  background-size: contain;
  animation: moveStars 180s linear infinite;
}

/* Main stars – bright and frequent */
.stars {
  background-image:
    radial-gradient(1.5px 1.5px at 30px 40px, #fff, transparent),
    radial-gradient(1px 1px at 80px 120px, #b19cd9, transparent),
    radial-gradient(2px 2px at 200px 300px, #d8b4fe, transparent),
    radial-gradient(1px 1px at 400px 600px, #a78bfa, transparent),
    radial-gradient(1.5px 1.5px at 700px 900px, #93c5fd, transparent),
    radial-gradient(1px 1px at 1000px 1300px, #fff, transparent);
  animation-duration: 160s;
}

/* Mid-depth stars – bluish glow */
.stars2 {
  background-image:
    radial-gradient(2px 2px at 100px 80px, #a78bfa, transparent),
    radial-gradient(1.5px 1.5px at 600px 300px, #7dd3fc, transparent),
    radial-gradient(1px 1px at 900px 1000px, #c084fc, transparent),
    radial-gradient(1px 1px at 1400px 600px, #bfdbfe, transparent);
  animation-duration: 240s;
}

/* Faint distant stars – soft parallax */
.stars3 {
  background-image:
    radial-gradient(1px 1px at 200px 150px, #7dd3fc, transparent),
    radial-gradient(1px 1px at 500px 700px, #c4b5fd, transparent),
    radial-gradient(0.8px 0.8px at 1000px 900px, #f0f9ff, transparent),
    radial-gradient(1.2px 1.2px at 1300px 400px, #a5b4fc, transparent);
  animation-duration: 300s;
}

/* Animation for gentle drift */
@keyframes moveStars {
  0% { transform: translateY(0) rotate(0deg); }
  100% { transform: translateY(-1000px) rotate(360deg); }
}

        .section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          z-index: 2;
          padding-top: 2rem;
        }

        .navbar {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          background: rgba(0, 0, 0, 0.6);
          padding: 1rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 5;
        }

        .navbar a {
          color: #fff;
          text-decoration: none;
          margin-left: 1.5rem;
          font-weight: 500;
          transition: 0.3s;
        }
        .navbar a:hover { color: #a855f7; }

        .neon-text {
          color: #b794f4;
          text-shadow: 0 0 20px #a855f7, 0 0 40px #7e22ce;
        }

        .login-card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(25px);
          padding: 3rem;
          border-radius: 25px;
          width: 420px;
          box-shadow: 0 0 50px rgba(168,85,247,0.25);
          text-align: center;
        }

     /* === Footer === */
.footer {
  text-align: center;
  padding: 3rem 1rem 4rem;
  color: white;
  font-weight: bold;
  font-size: 1.6rem;
  letter-spacing: 1px;
  animation: floatText 4s ease-in-out infinite alternate;
}
@keyframes floatText {
  0% { transform: translateY(0); opacity: 0.9; }
  100% { transform: translateY(-5px); opacity: 1; }
}

/* === Social Icons === */
ul {
  list-style: none;
  padding: 0;
}
.example-2 {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1.5rem;
  gap: 1.5rem;
}
.icon-content {
  position: relative;
}
.tooltip {
  position: absolute;
  top: -35px;
  left: 50%;
  transform: translateX(-50%);
  color: #fff;
  padding: 6px 10px;
  border-radius: 5px;
  opacity: 0;
  visibility: hidden;
  font-size: 14px;
  transition: all 0.3s ease;
}
.icon-content:hover .tooltip {
  opacity: 1;
  visibility: visible;
  top: -55px;
}
.icon-content a {
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #fff;
  color: #000;
  transition: all 0.3s ease-in-out;
  position: relative;
}
.icon-content a:hover {
  box-shadow: 0 0 25px rgba(255, 255, 255, 0.2);
  color: white;
}

/* ✅ Make SVGs visible */
.icon-content a svg {
  position: relative;
  z-index: 1;
  width: 26px;
  height: 26px;
  transition: fill 0.3s ease;
  fill: #000000; /* visible by default */
}
.icon-content a:hover svg {
  fill: #ffffff; /* turns white on hover */
}

/* === Fill Animation === */
.filled {
  position: absolute;
  top: auto;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0;
  transition: all 0.3s ease-in-out;
}
.icon-content a:hover .filled {
  height: 100%;
}

/* === Individual Platform Colors === */
.icon-content a[data-social="discord"] .filled,
.icon-content a[data-social="discord"] ~ .tooltip {
  background-color: #7289da;
}
.icon-content a[data-social="steam"] .filled,
.icon-content a[data-social="steam"] ~ .tooltip {
  background-color: #171d25;
}
.icon-content a[data-social="instagram"] .filled,
.icon-content a[data-social="instagram"] ~ .tooltip {
  background: linear-gradient(
    45deg,
    #405de6,
    #5b51db,
    #b33ab4,
    #c135b4,
    #e1306c,
    #fd1f1f
  );
}

/* ✅ NEW: Keyboard shortcut hint styles */
.shortcut-hint {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.1);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.75rem;
  color: #a855f7;
  border: 1px solid rgba(168,85,247,0.3);
}

.shortcut-help {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: rgba(0,0,0,0.8);
  color: white;
  padding: 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  border: 1px solid #a855f7;
  z-index: 1000;
}

      `}</style>

      {/* Background */}
      <div className="galaxy-bg">
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>

      {/* ✅ NEW: Keyboard help indicator */}
      <div className="shortcut-help">
        Press Ctrl+/ for keyboard shortcuts
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="text-3xl font-extrabold text-purple-400 neon-text">
          MelodyVerse<span className="text-white">.</span>
        </h1>
        <div>
          <Link to="/login">Sign In</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>

      {/* Login Section */}
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="login-card"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 1 }}
            className="w-24 h-24 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Music className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2 neon-text">MelodyVerse</h1>
          <p className="text-gray-300">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-5 mt-8">
            <div className="relative">
              <Input
                label="Email or Username"
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email or username"
                error={errors.email}
                required
              />
             
            </div>

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                error={errors.password}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between text-sm mt-2 mb-4 relative">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-purple-600"
                />
                <span className="text-gray-300">Remember Me</span>
               
              </label>

              <Link
                to="/forgot-password"
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors underline"
              >
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-6 flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 relative"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  <span>Sign In</span>
                </>
              )}
              
            </Button>
          </form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>Connect with Us</div>
        <ul className="example-2">
          <li className="icon-content">
            <a href="https://discord.com/" aria-label="Discord" data-social="discord">
              <div className="filled"></div>
               <svg viewBox="0 0 16 16" className="bi bi-discord" fill="currentColor" height={16} width={16} xmlns="http://www.w3.org/2000/svg">
              <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612" />
            </svg>
            </a>
            <div className="tooltip">Discord</div>
          </li>
          <li className="icon-content">
            <a href="https://store.steampowered.com/" aria-label="Steam" data-social="steam">
              <div className="filled"></div>
              <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" className="bi bi-steam" viewBox="0 0 16 16">
              <path d="M.329 10.333A8.01 8.01 0 0 0 7.99 16C12.414 16 16 12.418 16 8s-3.586-8-8.009-8A8.006 8.006 0 0 0 0 7.468l.003.006 4.304 1.769A2.2 2.2 0 0 1 5.62 8.88l1.96-2.844-.001-.04a3.046 3.046 0 0 1 3.042-3.043 3.046 3.046 0 0 1 3.042 3.043 3.047 3.047 0 0 1-3.111 3.044l-2.804 2a2.223 2.223 0 0 1-3.075 2.11 2.22 2.22 0 0 1-1.312-1.568L.33 10.333Z" />
              <path d="M4.868 12.683a1.715 1.715 0 0 0 1.318-3.165 1.7 1.7 0 0 0-1.263-.02l1.023.424a1.261 1.261 0 1 1-.97 2.33l-.99-.41a1.7 1.7 0 0 0 .882.84Zm3.726-6.687a2.03 2.03 0 0 0 2.027 2.029 2.03 2.03 0 0 0 2.027-2.029 2.03 2.03 0 0 0-2.027-2.027 2.03 2.03 0 0 0-2.027 2.027m2.03-1.527a1.524 1.524 0 1 1-.002 3.048 1.524 1.524 0 0 1 .002-3.048" />
            </svg>
            </a>
            <div className="tooltip">Steam</div>
          </li>
          <li className="icon-content">
            <a href="https://www.instagram.com/" aria-label="Instagram" data-social="instagram">
              <div className="filled"></div>
             <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" className="bi bi-instagram" viewBox="0 0 16 16" xmlSpace="preserve">
              <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" fill="currentColor" />
            </svg>
            </a>
            <div className="tooltip">Instagram</div>
          </li>
        </ul>
      </footer>
    </>
  )
}

export default Login