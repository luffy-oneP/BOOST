import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Bottle3D from './Bottle3D'

const flavors = [
  {
    id: 1,
    name: 'Cyan Surge',
    color: '#00d9ff',
    accent: 'from-boost-accent to-blue-600',
    description: 'Crisp, electric taste with cooling sensation',
    benefits: ['Electrolytes', 'B-Vitamins', 'Zero Sugar'],
  },
  {
    id: 2,
    name: 'Magenta Rush',
    color: '#ff00ff',
    accent: 'from-boost-neon to-pink-600',
    description: 'Bold, intense flavor that powers performance',
    benefits: ['Energy Boost', 'Amino Acids', 'Caffeine'],
  },
  {
    id: 3,
    name: 'Golden Elite',
    color: '#ffd700',
    accent: 'from-boost-gold to-yellow-600',
    description: 'Premium taste with maximum performance',
    benefits: ['Premium Formula', 'Taurine', 'Ginseng'],
  },
]

export const Products = () => {
  const [activeProduct, setActiveProduct] = useState(0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className="relative py-32 px-6 bg-gradient-to-b from-boost-darker via-boost-dark to-boost-darker">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-20 w-80 h-80 bg-boost-neon opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-boost-accent opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            variants={itemVariants}
            className="inline-block text-boost-accent font-display text-sm font-semibold tracking-widest uppercase mb-4"
          >
            🎯 Flavor Selection
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-6xl font-display font-bold mb-6"
          >
            Unleash Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-boost-accent to-boost-neon">Flavor</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Choose from our electrifying range of premium energy drinks, each crafted for peak performance
          </motion.p>
        </motion.div>

        {/* Products Grid and Featured */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Featured Product - Left */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={`bg-gradient-to-br ${flavors[activeProduct].accent} p-px rounded-2xl`}>
              <div className="bg-boost-darker rounded-2xl p-12 flex flex-col md:flex-row items-center gap-12">
                {/* Bottle Display */}
                <div className="flex-1 h-96">
                  <Bottle3D rotation={true} controls={false} />
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <motion.h3
                    key={activeProduct}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-display font-bold mb-4"
                  >
                    {flavors[activeProduct].name}
                  </motion.h3>

                  <motion.p
                    key={`desc-${activeProduct}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-lg text-gray-400 mb-8"
                  >
                    {flavors[activeProduct].description}
                  </motion.p>

                  <div className="mb-8">
                    <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">Key Benefits</p>
                    <div className="flex flex-wrap gap-3">
                      {flavors[activeProduct].benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="px-4 py-2 bg-boost-accent/10 border border-boost-accent rounded-lg text-sm font-semibold text-boost-accent"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="px-8 py-4 bg-gradient-to-r from-boost-accent to-boost-neon text-black font-bold rounded-lg hover:shadow-lg hover:shadow-boost-accent/50 transition-all duration-300 font-display">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Flavor Selection - Right */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {flavors.map((flavor, idx) => (
              <motion.button
                key={flavor.id}
                onClick={() => setActiveProduct(idx)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-6 rounded-xl transition-all duration-300 text-left ${
                  activeProduct === idx
                    ? `bg-gradient-to-r ${flavor.accent} border-2 border-transparent`
                    : 'bg-boost-dark border-2 border-gray-700 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full border-2"
                    style={{ borderColor: flavor.color }}
                  ></div>
                  <div>
                    <p className="font-bold font-display">{flavor.name}</p>
                    <p className="text-sm text-gray-400 mt-1">{flavor.description.slice(0, 20)}...</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 py-16 border-t border-gray-700"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { label: 'Global Consumers', value: '2M+' },
            { label: 'Daily Users', value: '500K' },
            { label: 'Flavors Available', value: '10+' },
            { label: 'Countries', value: '50+' },
          ].map((stat) => (
            <motion.div key={stat.label} variants={itemVariants} className="text-center">
              <p className="text-4xl font-display font-bold text-boost-accent mb-2">{stat.value}</p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Products
