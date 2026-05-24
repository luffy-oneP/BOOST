import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    author: 'Alex Chen',
    role: 'Professional Athlete',
    content: 'BOOST transformed my training regimen. The sustained energy and mental clarity are unmatched.',
    rating: 5,
    image: '👨‍💼',
  },
  {
    id: 2,
    author: 'Sarah Martinez',
    role: 'Software Engineer',
    content: 'Finally, an energy drink that doesn\'t give me jitters. Perfect for long coding sessions.',
    rating: 5,
    image: '👩‍💻',
  },
  {
    id: 3,
    author: 'Jordan Williams',
    role: 'Fitness Coach',
    content: 'My clients love it. Natural ingredients and real results. This is the future of energy drinks.',
    rating: 5,
    image: '💪',
  },
  {
    id: 4,
    author: 'Emma Rodriguez',
    role: 'Student',
    content: 'Zero sugar, all power. I can study for hours without the crash. Absolutely incredible.',
    rating: 5,
    image: '🎓',
  },
]

export const Testimonials = () => {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-boost-darker via-boost-dark to-boost-darker">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-boost-neon opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-boost-accent opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-boost-accent font-display text-sm font-semibold tracking-widest uppercase mb-4">
            ⭐ Success Stories
          </span>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-boost-accent to-boost-neon">Thousands</span>
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-gray-900 to-boost-darker border border-gray-700 rounded-2xl p-12 md:p-16"
            >
              {/* Content */}
              <div className="flex flex-col md:flex-row items-center gap-12">
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-8xl"
                >
                  {testimonials[current].image}
                </motion.div>

                {/* Text */}
                <div className="flex-1">
                  {/* Rating */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex gap-1 mb-6"
                  >
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <span key={i} className="text-2xl text-boost-gold">⭐</span>
                    ))}
                  </motion.div>

                  {/* Quote */}
                  <motion.blockquote
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-2xl md:text-3xl font-display font-bold mb-8 leading-relaxed"
                  >
                    "{testimonials[current].content}"
                  </motion.blockquote>

                  {/* Author */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="text-lg font-semibold">{testimonials[current].author}</p>
                    <p className="text-gray-400">{testimonials[current].role}</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="p-3 bg-boost-accent/20 border border-boost-accent rounded-full hover:bg-boost-accent/30 transition-all duration-300"
            >
              <svg className="w-6 h-6 text-boost-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  animate={{
                    width: idx === current ? 32 : 8,
                    backgroundColor: idx === current ? '#00d9ff' : 'rgba(0, 217, 255, 0.2)',
                  }}
                  className="h-2 rounded-full transition-all duration-300"
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="p-3 bg-boost-accent/20 border border-boost-accent rounded-full hover:bg-boost-accent/30 transition-all duration-300"
            >
              <svg className="w-6 h-6 text-boost-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
