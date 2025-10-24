import React from 'react'
import { motion } from 'framer-motion'
import { Music, Headphones, Mic2, Star } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/UI/Card'

const Home = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: <Music className="w-8 h-8" />,
      title: 'Unlimited Music',
      description: 'Access millions of songs from artists worldwide'
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'High Quality',
      description: 'Listen to your favorite tracks in crystal clear quality'
    },
    {
      icon: <Mic2 className="w-8 h-8" />,
      title: 'Live Podcasts',
      description: 'Discover amazing podcasts and live sessions'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Personalized',
      description: 'Get recommendations based on your taste'
    }
  ]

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

        .card-hover {
          transition: all 0.3s ease;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 0 25px rgba(168,85,247,0.4);
          border-color: rgba(168,85,247,0.3);
        }
      `}</style>

      <div className="stars"></div>
      <div className="twinkle" style={{ top: '20%', left: '10%' }}></div>
      <div className="twinkle" style={{ top: '50%', left: '70%' }}></div>
      <div className="twinkle" style={{ top: '80%', left: '40%' }}></div>

      <div className="min-h-screen p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* Hero Section */}
          <Card className="text-center mb-8 glass-effect">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="w-24 h-24 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 neon-glow"
            >
              <Music className="w-12 h-12 text-white" />
            </motion.div>
            <motion.h1 
              className="text-4xl font-bold text-white mb-4 neon-text"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              Welcome to MelodyVerse, {user?.username}!
            </motion.h1>
            <p className="text-gray-300 text-lg mb-6">
              Your ultimate music streaming experience begins now
            </p>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{ delay: 0.5 }}
            />
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="text-center card-hover h-full glass-effect">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <Card className="glass-effect">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-purple-400 mb-2 neon-text">50M+</div>
                <div className="text-gray-300">Songs</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-purple-400 mb-2 neon-text">10M+</div>
                <div className="text-gray-300">Users</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-purple-400 mb-2 neon-text">24/7</div>
                <div className="text-gray-300">Streaming</div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </>
  )
}

export default Home