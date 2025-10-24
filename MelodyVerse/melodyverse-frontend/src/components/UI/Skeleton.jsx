import React from 'react'
import { motion } from 'framer-motion'

export const Skeleton = ({ className = '' }) => (
  <div className={`bg-gray-700 animate-pulse rounded ${className}`} />
)

export const CardSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="glass-effect rounded-2xl p-8 w-96"
  >
    <Skeleton className="w-20 h-20 rounded-full mx-auto mb-4" />
    <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
    <Skeleton className="h-4 w-1/2 mx-auto mb-6" />
    <Skeleton className="h-12 w-full mb-4" />
    <Skeleton className="h-12 w-full mb-4" />
    <Skeleton className="h-10 w-1/2 mx-auto" />
  </motion.div>
)