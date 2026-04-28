import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const StatCard = ({ number, label, delay }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (isInView) {
      const target = parseInt(number)
      const duration = 2000
      const steps = 60
      const increment = target / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          setCount(target)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [isInView, number])

  const gradients = [
    'from-rose-400 via-pink-400 to-purple-400',
    'from-purple-400 via-pink-400 to-rose-400',
    'from-pink-400 via-rose-400 to-orange-400',
    'from-rose-500 via-purple-400 to-pink-500',
  ]

  const gradient = gradients[Math.floor(delay * 10) % gradients.length]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        boxShadow: "0 20px 40px rgba(236, 72, 153, 0.3)"
      }}
      className={`relative bg-gradient-to-br ${gradient} rounded-2xl p-8 text-center border border-white/50 shadow-xl overflow-hidden group cursor-pointer`}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Sparkle Effect */}
      <motion.div
        className="absolute top-2 right-2"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <span className="material-icons text-white text-2xl">auto_awesome</span>
      </motion.div>

      <div className="relative z-10">
        <div className="font-serif text-7xl font-bold mb-3 text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] [text-shadow:_2px_2px_8px_rgb(0_0_0_/_60%)]">
          {count}{number.includes('+') ? '+' : ''}
          {number.includes('%') ? '%' : ''}
        </div>
        <div className="text-base text-white font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">{label}</div>
      </div>

      {/* Shine Effect on Hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  )
}

const Stats = () => {
  const stats = [
    { number: '200+', label: 'Weddings planned worldwide' },
    { number: '30+', label: 'Countries we have worked in' },
    { number: '100%', label: 'All-inclusive service model' },
    { number: '15+', label: 'Years of industry experience' },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              number={stat.number}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
