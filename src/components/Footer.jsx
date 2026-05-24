import React, { useState } from 'react'
import { motion } from 'framer-motion'

export const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
      setEmail('')
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <footer className="relative bg-boost-darker border-t border-gray-700">
      {/* Newsletter Section */}
      <motion.div
        className="px-6 py-20 bg-gradient-to-r from-boost-accent/10 to-boost-neon/10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Stay Energized
          </h3>
          <p className="text-gray-400 mb-8">Subscribe to our newsletter for exclusive deals and energy tips</p>

          <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 bg-boost-dark border border-gray-600 rounded-lg focus:border-boost-accent focus:outline-none transition-all duration-300 text-white placeholder-gray-500"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-boost-accent to-boost-neon text-black font-bold rounded-lg hover:shadow-lg hover:shadow-boost-accent/50 transition-all duration-300"
            >
              {subscribed ? '✓ Subscribed' : 'Subscribe'}
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Main Footer */}
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Brand */}
            <motion.div variants={itemVariants}>
              <h4 className="text-3xl font-display font-bold mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-boost-accent to-boost-neon">
                  BOOST
                </span>
              </h4>
              <p className="text-gray-400 mb-6">
                Energy redefined. Powered by innovation and passion.
              </p>
              <div className="flex gap-4">
                {['🐦', '📷', '🎵', '💼'].map((icon, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="text-2xl hover:text-boost-accent transition-colors duration-300"
                  >
                    {icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Products */}
            <motion.div variants={itemVariants}>
              <h5 className="font-display font-bold text-lg mb-6">Products</h5>
              <ul className="space-y-3">
                {['Cyan Surge', 'Magenta Rush', 'Golden Elite', 'All Flavors'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-boost-accent transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div variants={itemVariants}>
              <h5 className="font-display font-bold text-lg mb-6">Support</h5>
              <ul className="space-y-3">
                {['Contact Us', 'FAQ', 'Shipping', 'Returns'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-boost-accent transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Legal */}
            <motion.div variants={itemVariants}>
              <h5 className="font-display font-bold text-lg mb-6">Legal</h5>
              <ul className="space-y-3">
                {['Privacy Policy', 'Terms of Service', 'Cookies', 'Disclaimer'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-boost-accent transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Bottom */}
          <motion.div
            className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="text-gray-500 text-sm">
              © 2026 BOOST Energy. All rights reserved. Powered by innovation.
            </p>
            <div className="flex gap-6">
              <select className="bg-boost-dark border border-gray-600 rounded px-4 py-2 text-sm text-gray-300 focus:outline-none focus:border-boost-accent transition-colors duration-300">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
