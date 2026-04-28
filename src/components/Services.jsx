import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ServiceCard = ({ title, description, delay, index }) => {
  const colors = [
    { gradient: 'from-rose-50 via-pink-50 to-purple-50', border: 'border-rose-200', accent: 'from-rose-500 to-pink-500', icon: 'local_florist' },
    { gradient: 'from-purple-50 via-pink-50 to-rose-50', border: 'border-purple-200', accent: 'from-purple-500 to-rose-500', icon: 'castle' },
    { gradient: 'from-pink-50 via-rose-50 to-orange-50', border: 'border-pink-200', accent: 'from-pink-500 to-orange-500', icon: 'flight' },
    { gradient: 'from-rose-50 via-purple-50 to-pink-50', border: 'border-rose-200', accent: 'from-rose-500 to-purple-500', icon: 'palette' },
    { gradient: 'from-purple-50 via-rose-50 to-pink-50', border: 'border-purple-200', accent: 'from-purple-500 to-pink-500', icon: 'description' },
    { gradient: 'from-pink-50 via-purple-50 to-rose-50', border: 'border-pink-200', accent: 'from-pink-500 to-rose-500', icon: 'favorite' },
  ]

  const color = colors[index % colors.length]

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
      className={`relative bg-gradient-to-br ${color.gradient} border-2 ${color.border} rounded-2xl p-8 transition-all duration-300 overflow-hidden group cursor-pointer`}
    >
      {/* Animated Background Circle */}
      <motion.div
        className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${color.accent} rounded-full opacity-10`}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Icon */}
      <motion.div
        className="mb-4"
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{ duration: 0.3 }}
      >
        <span className={`material-icons text-5xl bg-gradient-to-r ${color.accent} bg-clip-text text-transparent`}>
          {color.icon}
        </span>
      </motion.div>

      <div className={`h-1 w-16 bg-gradient-to-r ${color.accent} rounded-full mb-6`} />
      
      <h3 className="text-xl font-semibold mb-4 text-gray-900 group-hover:text-rose-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>

      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  )
}

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      title: 'Full Destination Wedding Planning',
      description: 'End to end management of your international wedding. Venue sourcing, vendor coordination, legal paperwork, and day of execution. We handle the complexity so you do not have to.'
    },
    {
      title: 'Venue Scouting & Booking',
      description: 'Access to an exclusive network of vetted venues across 30+ countries from intimate villas to grand palaces. We negotiate, book, and manage the relationship on your behalf.'
    },
    {
      title: 'Guest Travel & Accommodation',
      description: 'Coordinating flights, hotels, transfers, and group bookings for your guests. We manage the logistics so your loved ones arrive relaxed and on time.'
    },
    {
      title: 'Design & Styling',
      description: 'From florals and tablescapes to lighting and decor architecture we create an aesthetic that reflects you, executed flawlessly on the day.'
    },
    {
      title: 'Legal & Documentation Support',
      description: 'International weddings come with legal requirements that vary by country. We guide you through every document, certification, and local requirement to ensure your marriage is fully recognised.'
    },
    {
      title: 'Day of Coordination',
      description: 'A dedicated on site coordinator manages every moment of your wedding day from vendor arrivals to the final toast so you and your family can be fully present.'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-rose-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            Services
          </span>
          <h2 className="font-serif text-5xl lg:text-6xl font-medium mb-6 text-gray-900">
            Everything Included.{' '}
            <span className="italic text-rose-600">Nothing Overlooked.</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our all-inclusive model means there are no hidden surprises, no vendor confusion, and no last-minute scrambles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              delay={index * 0.1}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
