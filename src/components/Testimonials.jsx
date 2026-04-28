import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const TestimonialCard = ({ stars, text, name, location }) => {
  return (
    <motion.div
      className="min-w-[350px] max-w-[350px] bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl p-6 border-l-4 border-rose-500 shadow-lg flex-shrink-0"
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="text-yellow-500 text-lg mb-3">{stars}</div>
      <p className="font-serif text-base italic text-gray-700 leading-relaxed mb-4">
        "{text}"
      </p>
      <div>
        <div className="font-semibold text-gray-900 text-sm">{name}</div>
        <div className="text-xs text-gray-600">{location}</div>
      </div>
    </motion.div>
  )
}

const Testimonials = () => {
  const ref = useRef(null)
  const scrollRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      stars: '★★★★★',
      text: 'We wanted a wedding in Tuscany but had no idea where to start. The team handled every single piece of it. We showed up, got married, and spent the entire day actually present. It was the most beautiful experience of our lives.',
      name: 'Anastasia & David W.',
      location: 'Toronto, ON, Married in Tuscany, Italy'
    },
    {
      stars: '★★★★★',
      text: 'We had 140 guests flying in from four different countries. The coordination alone could have been a full-time job. Instead, we handed it over entirely and received a seamless, flawless weekend.',
      name: 'Priya & Rahul M.',
      location: 'Mississauga, ON, Married in Santorini, Greece'
    },
    {
      stars: '★★★★★',
      text: 'What I appreciated most was having one person who knew everything, every detail, every vendor, every timeline. No confusion, no miscommunication. Always ten steps ahead.',
      name: 'Celeste B.',
      location: 'Vancouver, BC, Married in Dubrovnik, Croatia'
    },
    {
      stars: '★★★★★',
      text: 'As a same-sex couple planning a wedding in Europe, we had concerns about navigating the legal and cultural landscape abroad. The team made us feel completely supported throughout.',
      name: 'Marcus & Julien F.',
      location: 'Toronto, ON, Married in Lisbon, Portugal'
    },
    {
      stars: '★★★★★',
      text: 'The design they created for our Bali wedding was beyond anything we had imagined. When a sudden rainstorm hit, they pivoted the entire setup in two hours without missing a beat.',
      name: 'Nadia & Kevin O.',
      location: 'Calgary, AB, Married in Bali, Indonesia'
    }
  ]

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 370
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            What Couples Say
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium mb-6 text-gray-900">
            Stories from the Couples{' '}
            <span className="italic text-rose-600">We have Served</span>
          </h2>
        </motion.div>

        {/* Scrollable Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-xl rounded-full p-3 hover:bg-rose-50 transition-colors hover:scale-110 active:scale-95"
          >
            <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Testimonials Scroll */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-xl rounded-full p-3 hover:bg-rose-50 transition-colors hover:scale-110 active:scale-95"
          >
            <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}

export default Testimonials
