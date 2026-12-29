import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Layout from '../components/common/Layout'

const steps = [
  { heading: 'About You', field: 'about', options: ['Under 30', '30–45', '46–60', '60+'], question: 'What’s your age range?' },
  { heading: 'Your Family Situation', field: 'family', options: ['Single', 'Married / partnered', 'Parents with young children', 'Parents with adult children'], question: 'Which best describes your family situation?' },
  { heading: 'Your Responsibilities', field: 'responsibilities', options: ['Mortgage or other debt', 'Dependents relying on my income', 'Both', 'Neither, at this time'], question: 'What financial responsibilities do you currently carry?' },
  { heading: 'Your Goals', field: 'goals', options: ['Protecting my family', 'Protecting my income', 'Health & dental coverage', 'Not sure yet'], question: 'What’s most important to you right now?' },
]

export default function ProtectionAssessment() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)

  const select = (value) => {
    setAnswers({ ...answers, [steps[step].field]: value })
    if (step < steps.length - 1) setStep(step + 1)
    else setDone(true)
  }

  return (
    <Layout>
      <section className="relative bg-navy-950 text-white pt-40 pb-24 min-h-[70vh] flex items-center">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold-500/6 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 w-full">
          {!done ? (
            <>
              <div className="text-center mb-10">
                <span className="gold-label">Protection Needs Assessment</span>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">Let’s Understand Your Situation</h1>
                <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-4" />
                <p className="text-gray-400 text-sm">Step {step + 1} of {steps.length}</p>
                <div className="w-full h-1.5 bg-white/10 rounded-full mt-4 overflow-hidden">
                  <div className="h-full bg-gold-500 transition-all duration-300" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={step}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl p-8">
                  <span className="text-gold-600 font-semibold text-xs uppercase tracking-widest">{steps[step].heading}</span>
                  <h2 className="font-serif text-xl font-bold text-navy-900 mt-2 mb-6">{steps[step].question}</h2>
                  <div className="space-y-3">
                    {steps[step].options.map(opt => (
                      <button key={opt} onClick={() => select(opt)}
                        className="w-full text-left px-5 py-4 rounded-xl border border-gray-200 hover:border-gold-500 hover:bg-gold-500/5 transition-all duration-200 text-navy-800 font-medium">
                        {opt}
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button onClick={() => setStep(step - 1)} className="text-gray-400 text-sm mt-6 hover:text-navy-700">← Back</button>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-10 text-center">
              <div className="w-14 h-14 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 mx-auto mb-6 text-2xl">✓</div>
              <h2 className="font-serif text-2xl font-bold text-navy-900 mb-3">Thanks — We Have What We Need</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Based on your answers, we're ready to have a personalized conversation about your protection needs. Let's book a free review to go through the details.
              </p>
              <a href="https://meet.zoho.ca/preet/financial-protection-review" target="_blank" rel="noreferrer" className="btn-primary inline-block">Book a Protection Review</a>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  )
}
