import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const WhyUsItem = ({ title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="flex gap-4 pb-8 border-b border-gray-200 last:border-b-0"
    >
      <div className="flex-shrink-0 mt-1">
        <div className="w-2 h-2 rounded-full bg-rose-500" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

const WhyUs = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const reasons = [
    {
      title: 'Truly all inclusive, one contract, no surprises',
      description: 'Every service, vendor, and coordination task is covered under a single, transparent agreement. No hidden costs, no scope creep, no last-minute add-ons.'
    },
    {
      title: 'A dedicated planner from day one to the last dance',
      description: 'You work with one person throughout the entire process, someone who knows your vision, your family, and your priorities inside out.'
    },
    {
      title: 'Vetted international vendor network across 30+ countries',
      description: 'We do not work with whoever is available. Every photographer, caterer, and florist in our network has been personally vetted to meet our standards.'
    },
    {
      title: 'Cultural fluency and multilingual coordination',
      description: 'International weddings often involve families from different cultures and vendors who speak different languages. We bridge every gap fluently.'
    },
    {
      title: 'Toronto-based with a global footprint',
      description: 'Local enough to meet in person, global enough to plan your wedding anywhere. Our team works across time zones so nothing ever slips through.'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-rose-50/30 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-serif text-5xl lg:text-6xl font-medium mb-6 text-gray-900">
            What Makes Our{' '}
            <span className="italic text-rose-600">Approach Different</span>
          </h2>
        </motion.div>

        <div className="space-y-8">
          {reasons.map((reason, index) => (
            <WhyUsItem
              key={index}
              title={reason.title}
              description={reason.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs
