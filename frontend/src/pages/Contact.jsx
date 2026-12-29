import { useState } from 'react'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import { Link } from 'react-router-dom'
import API from '../utils/api'
import toast from 'react-hot-toast'
import CTA from '../components/sections/CTA'

const CalendarIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
const MailIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
const PhoneIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/></svg>
const InstagramIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
const CheckIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
const HomeIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
const ChartIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
const ShieldIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>

const ways = [
  { icon: <CalendarIcon />, title: 'Book Online', desc: 'Schedule a consultation at a time that works for you.', cta: 'Book Now', href: 'https://meet.zoho.ca/preet/intro' },
  { icon: <PhoneIcon />, title: 'Call', desc: 'Prefer to speak directly? (873) 288-2055', cta: 'Call Now', href: 'tel:8732882055' },
  { icon: <MailIcon />, title: 'Email', desc: "Have a question? Send us an email and we'll respond as soon as possible.", cta: 'Send Email', href: 'mailto:financewithpreet@gmail.com' },
]

const infoCards = [
  { icon: <PhoneIcon />, title: 'Phone', value: '(873) 288-2055', sub: 'Mon–Sat, 9am–8pm EST' },
  { icon: <MailIcon />, title: 'Email', value: 'financewithpreet@gmail.com', sub: 'We reply within 24 hours' },
  { icon: <InstagramIcon />, title: 'Instagram', value: '@FinanceWithPreet', sub: 'DM us anytime' },
]

const consultations = [
  { icon: <HomeIcon />, title: 'Mortgage Consultation', desc: 'Discuss buying, refinancing, renewing, or exploring your mortgage options.', cta: 'Book Mortgage Consultation', href: 'https://meet.zoho.ca/preet/mortgage-consultation' },
  { icon: <ChartIcon />, title: 'Wealth Planning Consultation', desc: 'Talk about investing, retirement planning, education savings, and long-term financial goals.', cta: 'Book Wealth Planning Consultation', href: 'https://meet.zoho.ca/preet/investment-wealth-planning' },
  { icon: <ShieldIcon />, title: 'Financial Protection Review', desc: 'Review life insurance, critical illness, disability, or family protection needs.', cta: 'Book Protection Review', href: 'https://meet.zoho.ca/preet/financial-protection-review' },
]

const faqs = [
  { q: 'Is the first consultation free?', a: 'Yes. Your initial consultation is an opportunity to discuss your goals, ask questions, and explore potential solutions with no obligation.' },
  { q: 'Do you offer virtual meetings?', a: 'Yes. We offer virtual consultations, making it easy to connect from anywhere.' },
  { q: 'How long does a consultation take?', a: 'Most consultations are between 30 and 60 minutes, depending on your needs.' },
  { q: 'What should I bring to my appointment?', a: "We'll let you know in advance if any documents are helpful. For most first meetings, simply bringing your questions and goals is enough." },
  { q: 'Which services do you provide?', a: 'We help clients with Home Financing, Wealth Planning, and Financial Protection.' },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-200 py-5">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left">
        <span className="font-semibold text-navy-900">{q}</span>
        <span className={`text-gold-600 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </span>
      </button>
      {open && <p className="text-gray-600 text-sm leading-relaxed mt-3 pr-8">{a}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    preferredContact: 'Email', serviceInterested: 'Not Sure Yet', message: '', consent: false,
  })
  const [loading, setLoading] = useState(false)
  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.consent) {
      toast.error('Please agree to be contacted before submitting.')
      return
    }
    setLoading(true)
    try {
      await API.post('/leads', {
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        phone: form.phone,
        subject: form.serviceInterested,
        message: form.message,
        preferredContact: form.preferredContact,
        serviceInterested: form.serviceInterested,
      })
      toast.success("Message sent! We'll get back to you within one business day.")
      setForm({ firstName: '', lastName: '', email: '', phone: '', preferredContact: 'Email', serviceInterested: 'Not Sure Yet', message: '', consent: false })
    } catch {
      toast.error('Error sending message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      {/* Section 1 — Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=80" alt=""
            className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-navy-950/60" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            Let's Start the <span className="text-gold-400">Conversation</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Whether you're buying a home, planning your financial future, or protecting what matters most, we're here to answer your questions and help you take the next step with confidence.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a href="https://meet.zoho.ca/preet/intro" target="_blank" rel="noreferrer" className="btn-primary">Book a Consultation</a>
            <a href="#message-form" className="btn-outline">Send a Message</a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {['Personalized Advice', 'Flexible Appointment Times', 'Virtual & In-Person Meetings', 'No Obligation Initial Consultation'].map(t => (
              <div key={t} className="flex items-center gap-2 text-gray-200 text-sm">
                <span className="w-5 h-5 bg-gold-500/15 border border-gold-500/30 rounded-full flex items-center justify-center text-gold-400"><CheckIcon /></span>
                {t}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Section 2 — Ways to Connect */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900">Choose the Way That's Most Convenient for You</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ways.map((w, i) => (
              <motion.div key={w.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col text-center bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-8 transition-all duration-300">
                <div className="w-14 h-14 mx-auto bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5">{w.icon}</div>
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">{w.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{w.desc}</p>
                <a href={w.href} target={w.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                  className="text-gold-600 font-semibold text-sm hover:text-gold-700">{w.cta} →</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Contact Form + Business Info */}
      <section id="message-form" className="py-24 bg-[#F8F5F0] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[35%_1fr] gap-10">

            {/* Left — info card */}
            <div>
              <div className="bg-navy-950 rounded-2xl p-6 space-y-4 mb-6">
                {infoCards.map(c => (
                  <div key={c.title} className="flex items-start gap-3 bg-navy-800/60 border border-navy-600/40 rounded-xl p-4">
                    <div className="w-10 h-10 bg-gold-500/15 border border-gold-500/25 rounded-lg flex items-center justify-center text-gold-400 flex-shrink-0">{c.icon}</div>
                    <div>
                      <p className="text-gray-500 text-xs">{c.title}</p>
                      <p className="text-white font-semibold text-sm">{c.value}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{c.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <p className="font-semibold text-navy-900 text-sm mb-3">Languages Spoken</p>
                <div className="space-y-2">
                  {['English', 'Hindi', 'Punjabi'].map(l => (
                    <p key={l} className="text-gray-600 text-sm">{l}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-gray-200 rounded-2xl p-8"
            >
              <h2 className="font-serif text-2xl font-bold text-navy-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-600 text-sm mb-7">
                Not sure where to start? Complete the form below and we'll get back to you within one business day.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">First Name *</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} required className="input-light" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Last Name *</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} required className="input-light" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required className="input-light" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="input-light" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Preferred Contact Method</label>
                    <select name="preferredContact" value={form.preferredContact} onChange={handleChange} className="input-light">
                      <option>Phone</option>
                      <option>Email</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Service Interested In</label>
                    <select name="serviceInterested" value={form.serviceInterested} onChange={handleChange} className="input-light">
                      <option>Home Financing</option>
                      <option>Wealth Planning</option>
                      <option>Financial Protection</option>
                      <option>Not Sure Yet</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={5} className="input-light" />
                </div>
                <label className="flex items-start gap-3 text-sm text-gray-600">
                  <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} className="mt-1" />
                  I consent to being contacted by Finance With Preet regarding my inquiry.
                </label>
                <button type="submit" disabled={loading} className="w-full btn-primary py-4 disabled:opacity-60">
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4 — Book a Consultation */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-3">Looking for Personalized Advice?</h2>
            <p className="text-gray-600">Choose the consultation that best fits your needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {consultations.map((c, i) => (
              <motion.div key={c.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-7 transition-all duration-300">
                <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5">{c.icon}</div>
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">{c.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{c.desc}</p>
                <a href={c.href} target="_blank" rel="noreferrer" className="btn-primary text-center text-sm">{c.cta}</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — FAQ */}
      <section className="py-24 bg-[#F8F5F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 text-center mb-10">Before You Reach Out</h2>
          <div>
            {faqs.map(f => <FaqItem key={f.q} q={f.q} a={f.a} />)}
          </div>
          <div className="text-center mt-10">
            <Link to="/learning-centre" className="text-gold-600 font-semibold hover:text-gold-700">Explore the Learning Centre →</Link>
          </div>
        </div>
      </section>

      {/* Section 6 — Final CTA */}
      <CTA
        label="Start the Conversation"
        heading={<>Your Financial Journey Starts<br /><span className="text-gold-400">With a Conversation</span></>}
        text="No matter where you are in life—buying your first home, growing your wealth, or protecting your family's future—we're here to help you make informed financial decisions with confidence."
      >
        <a href="https://meet.zoho.ca/preet/intro" target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 btn-primary text-base px-8 py-4">Book a Consultation</a>
        <Link to="/"
          className="inline-flex items-center justify-center gap-3 border-2 border-gold-500 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base backdrop-blur-sm shadow-gold">Return to Home</Link>
      </CTA>
    </Layout>
  )
}
