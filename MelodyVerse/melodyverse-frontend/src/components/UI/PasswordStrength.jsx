import React from 'react'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

const PasswordStrength = ({ password }) => {
  const getStrength = (pass) => {
    let score = 0
    if (pass.length >= 8) score++
    if (/[A-Z]/.test(pass)) score++
    if (/[a-z]/.test(pass)) score++
    if (/[0-9]/.test(pass)) score++
    if (/[^A-Za-z0-9]/.test(pass)) score++
    return Math.min(score, 4)
  }

  const strength = getStrength(password)
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500']
  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong']
  const width = ['w-1/4', 'w-2/4', 'w-3/4', 'w-full']

  // Password requirements checklist
  const requirements = [
    { id: 1, text: 'At least 8 characters', met: password.length >= 8 },
    { id: 2, text: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { id: 3, text: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { id: 4, text: 'Contains number', met: /[0-9]/.test(password) },
    { id: 5, text: 'Contains special character', met: /[^A-Za-z0-9]/.test(password) },
  ]

  return (
    <div className="mt-2">
      {/* Strength Bar */}
      <div className="flex space-x-1 mb-3">
        {[0, 1, 2, 3].map((index) => (
          <motion.div
            key={index}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`h-2 flex-1 rounded-full transition-all duration-300 ${
              index < strength ? colors[strength - 1] : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
      
      {/* Strength Label */}
      <p className={`text-sm font-medium mb-3 ${
        strength === 0 ? 'text-gray-400' :
        strength === 1 ? 'text-red-400' :
        strength === 2 ? 'text-orange-400' :
        strength === 3 ? 'text-yellow-400' : 'text-green-400'
      }`}>
        Password strength: {password ? labels[strength] : 'Enter password'}
      </p>

      {/* Requirements Checklist */}
      {password && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-2"
        >
          {requirements.map((req) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: req.id * 0.1 }}
              className="flex items-center space-x-2 text-sm"
            >
              {req.met ? (
                <Check size={16} className="text-green-400 flex-shrink-0" />
              ) : (
                <X size={16} className="text-red-400 flex-shrink-0" />
              )}
              <span className={req.met ? 'text-green-400' : 'text-gray-400'}>
                {req.text}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}

export default PasswordStrength