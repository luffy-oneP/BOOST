import React, { Suspense } from 'react'
import Hero from './components/Hero'
import Products from './components/Products'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import './index.css'

function App() {
  useSmoothScroll()

  return (
    <div className="w-full bg-boost-darker">
      <Suspense fallback={
        <div className="w-full h-screen flex items-center justify-center bg-boost-darker">
          <div className="text-center">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-boost-accent"></div>
            </div>
            <p className="mt-4 text-gray-400">Loading BOOST...</p>
          </div>
        </div>
      }>
        <Hero />
        <Products />
        <Features />
        <Testimonials />
        <Footer />
      </Suspense>
    </div>
  )
}

export default App
