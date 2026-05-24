import React from 'react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: '⚡',
    title: 'Instant Energy',
    description: 'Get maximum energy boost in seconds with our advanced formula',
    stats: '300% more energy than competitors',
  },
  {
    icon: '🧠',
    title: 'Mental Clarity',
    description: 'Enhanced focus and concentration for peak performance',
    stats: '99% user approval',
  },
  {
    icon: '💪',
    title: 'Physical Endurance',
    description: 'Push your limits with sustained performance power',
    stats: 'Last 12 hours',
  },
  {
    icon: '🌿',
    title: '100% Natural',
    description: 'Made from premium natural ingredients without compromise',
    stats: 'Zero artificial additives',
  },
  {
    icon: '🎯',
    title: 'Precision Formula',
    description: 'Scientifically engineered for optimal nutrient absorption',
    stats: '5+ years in development',
  },
  {
    icon: '🚀',
    title: 'Next-Gen Technology',
    description: 'Cutting-edge extraction and preservation methods',
    stats: 'Patent-pending formula',
  },
]

export const Features = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-boost-dark via-boost-darker to-boost-dark">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-boost-accent opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-boost-neon opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-boost-accent font-display text-sm font-semibold tracking-widest uppercase mb-4">
            💡 Why Choose BOOST
          </span>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-boost-accent to-boost-neon">Excellence</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Every aspect of BOOST is meticulously crafted to deliver unparalleled energy and performance
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative bg-gradient-to-br from-gray-900 to-boost-darker rounded-xl p-8 border border-gray-700 hover:border-boost-accent/50 transition-all duration-300"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-boost-accent/0 to-boost-neon/0 group-hover:from-boost-accent/10 group-hover:to-boost-neon/10 rounded-xl transition-all duration-300"></div>

              <div className="relative">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-display font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{feature.description}</p>
                
                <div className="pt-4 border-t border-gray-700">
                  <p className="text-sm text-boost-accent font-semibold">{feature.stats}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          className="mt-20 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-boost-accent/20 to-boost-neon/20 border border-boost-accent/30 rounded-2xl p-12 md:p-16 text-center backdrop-blur-sm">
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready to Transform Your Energy?
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Join millions of users who've switched to BOOST and experienced the difference
            </p>
            <button className="px-10 py-4 bg-gradient-to-r from-boost-accent to-boost-neon text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-boost-accent/50 transition-all duration-300 transform hover:scale-105 font-display">
              Order Your BOOST Today
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
