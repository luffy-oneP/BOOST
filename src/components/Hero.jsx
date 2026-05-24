import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Bottle3D from './Bottle3D'

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-boost-dark via-boost-darker to-boost-dark">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-boost-accent opacity-5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-boost-neon opacity-5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 flex items-center justify-between gap-12">
        {/* Left Content */}
        <motion.div
          className="flex-1 z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-4 inline-block">
            <span className="text-boost-accent font-display text-sm font-semibold tracking-widest uppercase">
              ⚡ Power Beyond Limits
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl xl:text-8xl font-display font-bold mb-6 leading-tight"
          >
            <span className="block">BOOST</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-boost-accent via-boost-neon to-boost-gold">
              Energy
            </span>
            <span className="block">Redefined</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl leading-relaxed"
          >
            Experience the ultimate fusion of cutting-edge technology and pure energy. BOOST delivers an electrifying blend of performance, flavor, and innovation that powers you through every moment.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex gap-4 flex-wrap"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-boost-accent to-boost-neon text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-boost-accent/50 transition-all duration-300 transform hover:scale-105 font-display">
              Get Started
            </button>
            <button className="px-8 py-4 border-2 border-boost-accent text-boost-accent font-semibold rounded-lg hover:bg-boost-accent/10 transition-all duration-300 font-display">
              Learn More
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-8 mt-16"
          >
            <div>
              <p className="text-3xl font-display font-bold text-boost-accent">300%</p>
              <p className="text-sm text-gray-400 mt-1">More Energy</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-boost-neon">10+</p>
              <p className="text-sm text-gray-400 mt-1">Unique Flavors</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-boost-gold">0</p>
              <p className="text-sm text-gray-400 mt-1">Sugar Content</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right - 3D Bottle */}
        <motion.div
          className="flex-1 h-screen flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            transform: `perspective(1200px) rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <Bottle3D rotation={true} controls={false} />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-400 tracking-widest uppercase">Scroll</p>
          <div className="w-6 h-10 border-2 border-boost-accent rounded-full flex justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-boost-accent rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
