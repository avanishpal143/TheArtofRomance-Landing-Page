import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-gradient-to-r from-rose-50 via-pink-50 to-purple-50 shadow-lg shadow-rose-100/50 py-3' 
          : 'bg-gradient-to-r from-rose-100/80 via-pink-100/80 to-purple-100/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a 
          href="#"
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <img 
            src="/Logo.png" 
            alt="TheArtsOfRomance Logo" 
            className="h-10 md:h-12 w-auto object-contain"
          />
        </motion.a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <motion.a 
            href="#about" 
            className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors relative group"
            whileHover={{ y: -2 }}
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-purple-500 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a 
            href="#services" 
            className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors relative group"
            whileHover={{ y: -2 }}
          >
            Services
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-purple-500 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a 
            href="#destinations" 
            className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors relative group"
            whileHover={{ y: -2 }}
          >
            Destinations
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-purple-500 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a 
            href="#testimonials" 
            className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors relative group"
            whileHover={{ y: -2 }}
          >
            Testimonials
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-purple-500 group-hover:w-full transition-all duration-300" />
          </motion.a>
        </div>
        
        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(236, 72, 153, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block relative bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white px-6 py-2.5 rounded-full text-sm font-medium overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10">Start Planning</span>
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-rose-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t border-rose-100"
        >
          <div className="px-6 py-4 space-y-3">
            <a href="#about" className="block py-2 text-gray-700 hover:text-rose-600" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#services" className="block py-2 text-gray-700 hover:text-rose-600" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#destinations" className="block py-2 text-gray-700 hover:text-rose-600" onClick={() => setMobileMenuOpen(false)}>Destinations</a>
            <a href="#testimonials" className="block py-2 text-gray-700 hover:text-rose-600" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
            <a 
              href="#contact" 
              className="block w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white px-6 py-3 rounded-full text-center font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Start Planning
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
