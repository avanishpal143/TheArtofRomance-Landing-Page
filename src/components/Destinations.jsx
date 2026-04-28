import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const Destinations = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const destinations = [
    'Italy', 'Greece', 'France', 'Spain', 'Maldives', 'Bali',
    'Mexico', 'Jamaica', 'Portugal', 'Croatia', 'India', 'UAE',
    'Turkey', 'UK', 'Switzerland', 'Austria', 'Thailand', 'Morocco',
    'Iceland', 'Scotland', '+ 10 more'
  ]

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            Destinations
          </span>
          <h2 className="font-serif text-5xl lg:text-6xl font-medium mb-6 text-gray-900">
            Wherever You Want to Say{' '}
            <span className="italic text-rose-600">"I Do."</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We have planned weddings across six continents. Our most popular destinations include:
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {destinations.map((destination, index) => {
            const gradients = [
              'from-rose-400 to-pink-500',
              'from-purple-400 to-pink-500',
              'from-pink-400 to-rose-500',
              'from-rose-500 to-purple-500',
              'from-purple-500 to-rose-500',
              'from-pink-500 to-orange-500',
            ]
            const gradient = gradients[index % gradients.length]

            return (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                whileHover={{ 
                  scale: 1.15, 
                  y: -5,
                  boxShadow: "0 10px 25px rgba(236, 72, 153, 0.3)"
                }}
                className={`px-5 py-2.5 bg-gradient-to-r ${gradient} text-white rounded-full text-sm font-medium shadow-lg hover:shadow-xl transition-all cursor-pointer relative overflow-hidden group`}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10">{destination}</span>
              </motion.span>
            )
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-gray-600 italic"
        >
          Don't see your dream destination? Reach out, if we haven't planned a wedding there, we'll build the network to make it happen.
        </motion.p>
      </div>
    </section>
  )
}

export default Destinations
