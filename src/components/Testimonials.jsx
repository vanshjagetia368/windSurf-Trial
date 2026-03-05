import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO at TechStart Inc.",
      company: "TechStart Inc.",
      avatar: "👩‍💼",
      rating: 5,
      testimonial: "John is an exceptional developer who delivered our e-commerce platform ahead of schedule and exceeded our expectations. His attention to detail, problem-solving skills, and commitment to quality are outstanding. He's now our go-to developer for all complex projects.",
      project: "E-Commerce Platform Development",
      date: "February 2024"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Product Manager",
      company: "Digital Solutions Ltd.",
      avatar: "👨‍💼",
      rating: 5,
      testimonial: "Working with John was a game-changer for our team. He not only built amazing features but also mentored our junior developers and improved our overall development process. His expertise in React and modern web technologies is truly impressive.",
      project: "Dashboard Redesign",
      date: "January 2024"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Founder",
      company: "Creative Agency",
      avatar: "👩‍🎨",
      rating: 5,
      testimonial: "John transformed our vision into a stunning, functional website that our clients love. He's professional, responsive, and has an incredible eye for design. The site he built increased our conversion rate by 40% in the first month.",
      project: "Portfolio Website",
      date: "December 2023"
    },
    {
      id: 4,
      name: "David Kim",
      position: "CTO",
      company: "FinTech Startup",
      avatar: "👨‍💻",
      rating: 5,
      testimonial: "John's technical skills and architectural knowledge helped us build a scalable, secure fintech application. He's thorough, reliable, and always goes above and beyond. Highly recommend for any complex development work.",
      project: "FinTech Application",
      date: "November 2023"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      position: "Marketing Director",
      company: "E-commerce Company",
      avatar: "👩‍💼",
      rating: 5,
      testimonial: "John helped us optimize our website performance and user experience. The results were immediate - page load times improved by 60%, and user engagement increased significantly. He's data-driven and results-oriented.",
      project: "Performance Optimization",
      date: "October 2023"
    }
  ]

  const StarRating = ({ rating }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <svg
          key={index}
          className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539 1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.696-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )

  const TestimonialCard = ({ testimonial, isActive }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-2xl shadow-soft-lg p-8 ${isActive ? 'ring-2 ring-primary ring-offset-4' : ''} transition-all duration-300`}
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
          {testimonial.avatar}
        </div>
        <div className="flex-1">
          <h4 className="text-xl font-bold text-gray-800 mb-1">{testimonial.name}</h4>
          <p className="text-primary font-medium mb-1">{testimonial.position}</p>
          <p className="text-sm text-gray-600">{testimonial.company}</p>
        </div>
      </div>

      <StarRating rating={testimonial.rating} />

      <blockquote className="mt-6 mb-6">
        <p className="text-gray-700 leading-relaxed italic">
          "{testimonial.testimonial}"
        </p>
      </blockquote>

      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>{testimonial.project}</span>
        </div>
        <span>{testimonial.date}</span>
      </div>
    </motion.div>
  )

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              Client Testimonials
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            What clients and colleagues say about working with me.
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Testimonial Display */}
            <div className="mb-12">
              <AnimatePresence mode="wait">
                <TestimonialCard 
                  key={testimonials[activeIndex].id} 
                  testimonial={testimonials[activeIndex]} 
                  isActive={true}
                />
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center shadow-soft-lg hover:shadow-soft-xl transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>

              <div className="flex gap-2 items-center">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex 
                        ? 'bg-gradient-to-r from-primary to-secondary w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center shadow-soft-lg hover:shadow-soft-xl transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
            {testimonials.map((testimonial, index) => (
              <motion.button
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIndex(index)}
                className={`bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all duration-300 text-left ${
                  index === activeIndex ? 'ring-2 ring-primary ring-offset-2' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 text-sm truncate">{testimonial.name}</h4>
                    <p className="text-xs text-gray-600 truncate">{testimonial.position}</p>
                  </div>
                </div>
                <StarRating rating={testimonial.rating} />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "50+", label: "Happy Clients" },
                { number: "100+", label: "Projects Completed" },
                { number: "5.0", label: "Average Rating" },
                { number: "3+", label: "Years Experience" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl font-bold text-gradient mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
