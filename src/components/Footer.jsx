import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white py-12 overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand with Logo */}
          <div className="md:col-span-2">
            <a href="#" className="inline-block mb-3">
              <img 
                src="/Logo.png" 
                alt="TheArtsOfRomance Logo" 
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Creating unforgettable destination weddings across the globe. Based in Toronto, serving couples worldwide.
            </p>
            <div className="flex gap-3">
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.1, y: -3 }}
                className="w-9 h-9 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-rose-500/50 transition-all"
              >
                <span className="text-xs font-bold">IG</span>
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.1, y: -3 }}
                className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                <span className="text-xs font-bold">FB</span>
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.1, y: -3 }}
                className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/50 transition-all"
              >
                <span className="text-xs font-bold">PI</span>
              </motion.a>
            </div>
          </div>

          {/* Quick Links & Contact - Side by Side on Mobile */}
          <div className="md:col-span-2 grid grid-cols-2 gap-6">
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-3 text-rose-400 flex items-center gap-1 text-sm">
                <span className="material-icons text-base">auto_awesome</span> Quick Links
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <motion.a 
                    href="#about" 
                    className="text-gray-300 hover:text-rose-400 transition-colors inline-block text-sm"
                    whileHover={{ x: 3 }}
                  >
                    → About
                  </motion.a>
                </li>
                <li>
                  <motion.a 
                    href="#services" 
                    className="text-gray-300 hover:text-rose-400 transition-colors inline-block text-sm"
                    whileHover={{ x: 3 }}
                  >
                    → Services
                  </motion.a>
                </li>
                <li>
                  <motion.a 
                    href="#destinations" 
                    className="text-gray-300 hover:text-rose-400 transition-colors inline-block text-sm"
                    whileHover={{ x: 3 }}
                  >
                    → Destinations
                  </motion.a>
                </li>
                <li>
                  <motion.a 
                    href="#testimonials" 
                    className="text-gray-300 hover:text-rose-400 transition-colors inline-block text-sm"
                    whileHover={{ x: 3 }}
                  >
                    → Testimonials
                  </motion.a>
                </li>
                <li>
                  <motion.a 
                    href="#contact" 
                    className="text-gray-300 hover:text-rose-400 transition-colors inline-block text-sm"
                    whileHover={{ x: 3 }}
                  >
                    → Contact
                  </motion.a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-3 text-purple-400 flex items-center gap-1 text-sm">
                <span className="material-icons text-base">location_on</span> Contact
              </h4>
              <ul className="space-y-1.5 text-gray-300 text-xs">
                <li>181 Sterling Road</li>
                <li>Toronto, ON</li>
                <li>Canada</li>
                <li className="pt-2">
                  <motion.a 
                    href="mailto:hello@theartsofromance.com" 
                    className="hover:text-rose-400 transition-colors inline-flex items-center gap-1 text-xs"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="material-icons text-sm">mail</span>
                    <span className="break-all">hello@theartsofromance.com</span>
                  </motion.a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Compact */}
        <div className="pt-6 border-t border-gray-700/50 text-center">
          <p className="text-gray-400 text-xs flex items-center justify-center gap-1">
            © 2026 TheArtsOfRomance. Made with <span className="material-icons text-rose-400" style={{ fontSize: '14px' }}>favorite</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
