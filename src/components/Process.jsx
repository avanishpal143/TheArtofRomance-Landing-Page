import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ProcessStep = ({ number, title, description, delay, index }) => {
  const colors = [
    { gradient: 'from-rose-100 to-pink-100', border: 'border-rose-300', text: 'text-rose-600', icon: 'track_changes' },
    { gradient: 'from-purple-100 to-pink-100', border: 'border-purple-300', text: 'text-purple-600', icon: 'assignment' },
    { gradient: 'from-pink-100 to-rose-100', border: 'border-pink-300', text: 'text-pink-600', icon: 'celebration' },
  ]

  const color = colors[index]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.05,
        y: -10,
        boxShadow: "0 20px 40px rgba(236, 72, 153, 0.2)"
      }}
      className={`relative bg-gradient-to-br ${color.gradient} border-2 ${color.border} rounded-2xl p-8 transition-all overflow-hidden group cursor-pointer`}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/30 rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Icon */}
      <motion.div
        className="mb-4"
        whileHover={{ scale: 1.2, rotate: 10 }}
      >
        <span className={`material-icons text-5xl ${color.text}`}>
          {color.icon}
        </span>
      </motion.div>

      <div className={`font-serif text-6xl italic ${color.text} mb-4 relative z-10`}>
        {number}
      </div>
      <h3 className="text-xl font-semibold mb-4 text-gray-900 relative z-10 group-hover:text-rose-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-700 leading-relaxed relative z-10">{description}</p>

      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  )
}

const Process = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const steps = [
    {
      number: 'I.',
      title: 'Discovery Consultation',
      description: 'We begin with a deep conversation about your vision, priorities, guest list, and budget. No templates, every plan starts from scratch, built around you.'
    },
    {
      number: 'II.',
      title: 'Proposal & Planning',
      description: 'We present a full wedding proposal with venues, vendors, timeline, and cost breakdown. Once you approve, we take over all coordination and communication.'
    },
    {
      number: 'III.',
      title: 'Execution & Celebration',
      description: 'You arrive at your destination to a wedding that is exactly as you imagined it, and often better. We manage every moving part so you can simply enjoy the day.'
    }
  ]

  return (
    <section id="process" className="py-20 bg-gradient-to-b from-white to-rose-50/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            Process
          </span>
          <h2 className="font-serif text-5xl lg:text-6xl font-medium mb-6 text-gray-900">
            How We Bring Your{' '}
            <span className="italic text-rose-600">Vision to Life</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              number={step.number}
              title={step.title}
              description={step.description}
              delay={index * 0.15}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
