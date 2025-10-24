import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ 
  children, 
  className = '',
  animation = true,
  ...props 
}) => {
  const cardContent = (
    <div 
      className={`glass-effect rounded-2xl p-8 shadow-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  )

  if (animation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {cardContent}
      </motion.div>
    )
  }

  return cardContent
}

export default Card