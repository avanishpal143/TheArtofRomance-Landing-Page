import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const FAQItem = ({ question, answer, isOpen, onClick, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="border-b border-gray-200 last:border-b-0"
    >
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-rose-600 transition-colors"
      >
        <span className="text-lg font-semibold text-gray-900 pr-8">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-2xl text-rose-500 flex-shrink-0"
        >
          +
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-gray-600 leading-relaxed">{answer}</p>
      </motion.div>
    </motion.div>
  )
}

const FAQ = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What exactly does "all-inclusive" mean for your packages?',
      answer: 'It means every service involved in planning and executing your wedding is covered under one agreement: venue booking, vendor coordination, guest logistics, legal documentation, design, and day of management. You will always know exactly what is included and what you are paying before signing anything.'
    },
    {
      question: 'How far in advance should we start planning a destination wedding?',
      answer: 'We recommend beginning at least 12 to 18 months before your intended wedding date for international destinations. This gives us time to secure the best venues, manage guest travel logistics, and handle any legal requirements. That said, we have also executed destination weddings in 6 months for couples with flexibility.'
    },
    {
      question: 'Will our marriage be legally recognised in Canada after a destination wedding?',
      answer: 'In most cases, yes, provided the marriage was legally performed in the destination country. We handle all documentation and guide you through the process of having your marriage recognised when you return. The legal requirements vary by country, which is exactly why having experienced international planners matters.'
    },
    {
      question: 'Do you work with couples from outside Toronto?',
      answer: 'Absolutely. While we are based in Toronto, the majority of our couples are from across Canada, and many are from the US, UK, and Europe. Our entire planning process works remotely through video calls, digital tools, and our international on the ground network.'
    },
    {
      question: 'What is your pricing structure?',
      answer: 'Our all inclusive packages are priced based on the scope of the wedding: guest count, destination, services required, and timeline. We provide a fully transparent cost breakdown during your initial consultation. There are no hidden fees or surprise charges.'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-rose-50/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-rose-600 mb-4 block">
            FAQs
          </span>
          <h2 className="font-serif text-5xl lg:text-6xl font-medium mb-6 text-gray-900">
            Questions Couples{' '}
            <span className="italic text-rose-600">Ask Before Booking</span>
          </h2>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
