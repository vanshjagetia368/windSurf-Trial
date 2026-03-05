import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Blog from './components/Blog'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import { useScrollReveal } from './hooks/useScrollReveal'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const revealedElements = useScrollReveal()

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Add scroll-reveal class to elements that should have the effect
    const elements = document.querySelectorAll('.scroll-reveal')
    elements.forEach((el) => {
      if (revealedElements.has(el)) {
        el.classList.add('revealed')
      }
    })
  }, [revealedElements])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen font-inter">
      <AnimatePresence mode="wait">
        <motion.div
          key="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Blog />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
