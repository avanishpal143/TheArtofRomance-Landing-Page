import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import emailjs from 'emailjs-com'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all fields')
      return
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('Please enter a valid email address')
      return
    }

    setLoading(true)
    setStatus('')

    try {
      // EmailJS configuration
      const serviceID = 'service_sxb8brd'
      const templateID = 'template_lanwhtg'
      const publicKey = 'TH-AFSShLDkI1nK_j'

      // Send email using EmailJS
      const response = await emailjs.send(
        serviceID,
        templateID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'iryna@theartsofromance.com', // Your Hostinger email
        },
        publicKey
      )

      if (response.status === 200) {
        setStatus('Thank you! We will be in touch soon.')
        setFormData({ name: '', email: '', message: '' })
      }
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('Failed to send message. Please try again or email us directly at iryna@theartsofromance.com')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-5xl lg:text-6xl font-medium mb-6 text-gray-900">
            Let's Start Planning{' '}
            <span className="italic text-rose-600">Your Wedding.</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every extraordinary wedding begins with a single conversation. Tell us about your vision, the destination you've always dreamed of, the feeling you want to create, the details that matter most to you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none transition-colors"
                  placeholder="John & Jane"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Tell Us About Your Dream Wedding
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none transition-colors resize-none"
                  placeholder="Share your vision, preferred destination, guest count, and any questions you have..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02, boxShadow: "0 15px 35px rgba(236, 72, 153, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl text-base font-medium shadow-lg overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? 'Sending...' : (
                    <>
                      Book a Free Consultation 
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </>
                  )}
                </span>
              </motion.button>

              {status && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-center text-sm ${
                    status.includes('Thank') || status.includes('success')
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {status}
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 rounded-2xl p-8 border-2 border-rose-200 overflow-hidden"
          >
            {/* Animated Background */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-300/30 to-purple-300/30 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 20, 0],
                y: [0, 20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <h3 className="font-serif text-3xl font-medium mb-6 text-gray-900 relative z-10">
              Contact Information
            </h3>

            <div className="space-y-6 relative z-10">
              <motion.div whileHover={{ x: 5 }}>
                <div className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-2 flex items-center gap-2">
                  <span className="material-icons text-base">email</span> Email
                </div>
                <a href="mailto:hello@theartsofromance.com" className="text-gray-700 hover:text-rose-600 transition-colors">
                  hello@theartsofromance.com
                </a>
              </motion.div>

              <motion.div whileHover={{ x: 5 }}>
                <div className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-2 flex items-center gap-2">
                  <span className="material-icons text-base">location_on</span> Address
                </div>
                <p className="text-gray-700">
                  181 Sterling Road<br />
                  Toronto, ON, M6R 2B2<br />
                  Canada
                </p>
              </motion.div>

              <motion.div whileHover={{ x: 5 }}>
                <div className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-2 flex items-center gap-2">
                  <span className="material-icons text-base">public</span> Service Area
                </div>
                <p className="text-gray-700">
                  Canada-based · Weddings worldwide
                </p>
              </motion.div>

              <div className="pt-6 border-t border-rose-200">
                <motion.p 
                  className="text-sm text-gray-600 leading-relaxed italic flex items-start gap-2"
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <span className="material-icons text-rose-500 text-lg">favorite</span>
                  <span>"We are here to turn your wedding dreams into reality, no matter where in the world you envision saying I do."</span>
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
