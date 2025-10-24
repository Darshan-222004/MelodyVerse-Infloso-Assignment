import React from 'react'
import { motion } from 'framer-motion'
import { LogOut, Music } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../UI/Button'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass-effect border-b border-gray-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center neon-glow"
            >
              <Music className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-xl font-bold text-white neon-text">MelodyVerse</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-gray-300">Welcome, {user?.username || user?.email}!</span>
            <Button
              variant="ghost"
              onClick={logout}
              className="flex items-center space-x-2"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar