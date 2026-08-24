import { useState, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Layout from '../components/common/Layout'
import CTA from '../components/sections/CTA'

const CATEGORIES = ['Home Financing', 'Wealth Planning', 'Financial Protection', 'General']

const faqs = [
  { cat: 'Home Financing', q: 'How much down payment do I need?', a: 'For many owner-occupied homes, the minimum starts at 5%, with higher requirements applying to portions of the purchase price above certain thresholds. Rules can change, so confirm your specific situation at time of purchase.' },
  { cat: 'Home Financing', q: 'Should I refinance or renew my mortgage?', a: 'A renewal generally involves entering a new term when your existing one ends. Refinancing changes the mortgage structure and may involve increasing the amount borrowed.' },
  { cat: 'Home Financing', q: 'What documents do I need for a mortgage application?', a: 'Identification, proof of income, Notice of Assessment, bank statements, existing debt information, and your purchase agreement once accepted. Self-employed applicants may need additional documentation.' },
  { cat: 'Wealth Planning', q: 'What\'s the difference between a TFSA and RRSP?', a: 'An RRSP gives you a tax deduction today and you pay tax on withdrawal in retirement. A TFSA gives no deduction today, but growth and withdrawals are 100% tax-free. Most families benefit from using both strategically.' },
  { cat: 'Wealth Planning', q: 'What is an RESP and how does the government grant work?', a: 'A Registered Education Savings Plan (RESP) is a tax-sheltered account for your child\'s education. The government matches 20% of your contributions through the CESG, up to $500 per year.' },
  { cat: 'Wealth Planning', q: 'Do I need to have a lot of money to start investing?', a: 'Not at all. Many clients start with modest budgets. Whether you can save $50 or $5,000 a month, we have strategies that work for your situation and grow with you.' },
  { cat: 'Financial Protection', q: 'How much life insurance should I have?', a: 'A common guideline is 10–12x your annual income, but the right amount depends on your debts, number of dependents, lifestyle, and goals. We do a thorough needs analysis to find the right coverage.' },
  { cat: 'Financial Protection', q: 'Can I work with you if I already have coverage elsewhere?', a: 'Yes. We offer free policy reviews to ensure your existing coverage is adequate and competitively priced.' },
  { cat: 'General', q: 'Is the initial consultation really free?', a: 'Absolutely. Your first consultation is completely free with no obligation. We believe in earning your trust first before discussing any financial products or services.' },
  { cat: 'General', q: 'Do you serve clients across all of Canada?', a: 'Yes! We serve clients across all provinces and territories, mostly through virtual consultations via video call, phone, or Zoom.' },
  { cat: 'General', q: 'How do you get paid?', a: 'For insurance products, we are compensated by the insurance company through commissions — no out-of-pocket cost to you. For investment planning, we are always transparent about any fees upfront.' },
  { cat: 'General', q: 'Do you offer services in Punjabi?', a: 'Yes! We are fully bilingual and can serve you in both English and Punjabi.' },
]

function FAQItem({ faq, index, open, onToggle }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open ? 'border-gold-500/40 bg-navy-800/80' : 'border-navy-700/40 bg-navy-800/40 hover:border-navy-600/60'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
      >
        <span className={`font-medium pr-4 text-[15px] transition-colors ${open ? 'text-gold-300' : 'text-gray-200'}`}>
          {faq.q}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
          open ? 'bg-gold-500 text-navy-900 rotate-45' : 'bg-navy-700 text-gray-400'
        }`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-navy-700/40 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const initial = (searchParams.get('category') || '').split(',').filter(Boolean)
  const [active, setActive] = useState(initial)

  const toggle = (cat) => {
    const next = active.includes(cat) ? active.filter(c => c !== cat) : [...active, cat]
    setActive(next)
    setSearchParams(next.length ? { category: next.join(',') } : {})
  }

  const filtered = active.length ? faqs.filter(f => active.includes(f.cat)) : faqs

  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 max-w-7xl mx-auto px-4 text-center"
        >
          <span className="gold-label">FAQ</span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            Frequently Asked <span className="text-gold-400">Questions</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Get answers to the most common questions Canadian families ask about financial planning.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => toggle(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                  active.includes(cat) ? 'bg-gold-500 border-gold-500 text-navy-900' : 'border-white/20 text-gray-300 hover:border-gold-500/50'
                }`}>
                {cat}
              </button>
            ))}
            {active.length > 0 && (
              <button onClick={() => { setActive([]); setSearchParams({}) }} className="px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white">
                Clear filters
              </button>
            )}
          </div>
        </motion.div>
      </section>

      <section className="py-24 bg-navy-900">
        <div className="max-w-2xl mx-auto px-4">
          {filtered.length === 0 ? (
            <p className="text-center text-gray-400">No questions found for the selected categories.</p>
          ) : (
            <div className="space-y-3">
              {filtered.map((faq, i) => (
                <FAQItem
                  key={faq.q}
                  faq={faq}
                  index={i}
                  open={open === faq.q}
                  onToggle={() => setOpen(open === faq.q ? null : faq.q)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA />
    </Layout>
  )
}
