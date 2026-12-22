import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import CTA from '../components/sections/CTA'

const BOOK_URL = 'https://meet.zoho.ca/preet/intro'
const META_TITLE = 'Learning Centre | Mortgage, Investment & Insurance Resources'
const META_DESC = 'Explore financial education resources from Finance With Preet. Learn about mortgages, investments, insurance and financial planning through helpful articles, guides and calculators.'

const HomeIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
const ChartIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
const ShieldIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const CheckIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
const PhoneIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/></svg>
const WhatsAppIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/></svg>

const resources = [
  {
    icon: <HomeIcon />, title: 'Home Financing',
    desc: "Understand mortgages, home buying and financing options before making one of life's biggest financial commitments.",
    topics: ['First-Time Home Buying', 'Mortgage Pre-Approval', 'Mortgage Renewals', 'Mortgage Refinancing', 'Home Equity Lines of Credit', 'Mortgage Qualification', 'Investment Property Mortgages', 'Understanding Mortgage Rates'],
    cta: 'Explore Home Financing Resources', to: '/learning-centre/home-financing-resources',
  },
  {
    icon: <ChartIcon />, title: 'Wealth Planning',
    desc: 'Learn how to save, invest and plan for your financial future.',
    topics: ['Tax-Free Savings Account (TFSA)', 'Registered Retirement Savings Plan (RRSP)', 'First Home Savings Account (FHSA)', 'Registered Education Savings Plan (RESP)', 'Investment Fundamentals', 'ETF Investing', 'Retirement Planning', 'Long-Term Wealth Building'],
    cta: 'Explore Investment Learning Centre', to: '/learning-centre/wealth-planning-resources',
  },
  {
    icon: <ShieldIcon />, title: 'Financial Protection',
    desc: 'Understand how insurance can help protect your income, family and financial future.',
    topics: ['Life Insurance', 'Critical Illness Insurance', 'Disability Insurance', "Children's Insurance", 'Health & Dental Insurance', 'Visitors to Canada & Super Visa Insurance', 'Understanding Insurance Coverage', 'Insurance Planning for Families'],
    cta: 'Explore Insurance Resources', to: '/learning-centre/financial-protection-resources',
  },
]

const articleTopics = [
  'Mortgage and home financing updates.',
  'Savings and investment strategies.',
  'Insurance and financial protection.',
  'Personal finance fundamentals.',
  'Financial planning for families.',
  'Canadian financial programs and resources.',
]

const faqQuestions = [
  'How much mortgage can I afford?',
  'What is the difference between a fixed and variable mortgage?',
  'Should I choose a TFSA or RRSP?',
  'How does an RESP work?',
  'What is the difference between term and permanent life insurance?',
  'How much life insurance coverage do I need?',
  'What is critical illness insurance?',
  'How does mortgage refinancing work?',
]

const stages = [
  { n: '01', title: 'Starting Out', desc: 'Learn the fundamentals of budgeting, saving, credit and financial planning.' },
  { n: '02', title: 'Buying Your First Home', desc: 'Understand mortgage qualification, down payments, financing options and the home-buying process.' },
  { n: '03', title: 'Growing Your Family', desc: 'Explore education savings, family protection and strategies for managing household finances.' },
  { n: '04', title: 'Building Wealth', desc: 'Learn about registered accounts, investments, diversification and long-term financial planning.' },
  { n: '05', title: 'Preparing for Retirement', desc: 'Understand retirement savings, income planning and strategies for your next chapter.' },
]

const services = [
  { icon: <HomeIcon />, title: 'Home Financing', desc: 'Understand your mortgage options and get guidance throughout your home financing journey.', cta: 'Explore Home Financing', to: '/home-financing' },
  { icon: <ChartIcon />, title: 'Wealth Planning', desc: 'Build a strategy for saving, investing and preparing for your financial future.', cta: 'Explore Wealth Planning', to: '/wealth-planning' },
  { icon: <ShieldIcon />, title: 'Financial Protection', desc: 'Explore insurance solutions designed to help protect your family, income and financial security.', cta: 'Explore Financial Protection', to: '/financial-protection' },
]

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-30px' }, transition: { duration: 0.5, delay: i * 0.1 },
})

function SectionHeader({ label, title, children }) {
  return (
    <motion.div {...fadeUp()} className="text-center mb-14">
      {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">{title}</h2>
      <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
      <div className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed space-y-2">{children}</div>
    </motion.div>
  )
}

export default function LearningCentre() {
  useEffect(() => {
    const prev = document.title
    document.title = META_TITLE
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content')
    if (meta) meta.setAttribute('content', META_DESC)
    return () => {
      document.title = prev
      if (meta && prevDesc != null) meta.setAttribute('content', prevDesc)
    }
  }, [])

  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600&q=80" alt=""
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="gold-label">Learning Centre</span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            Financial Knowledge <span className="text-gold-400">Starts Here</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-200 text-lg mb-4">Making informed financial decisions starts with understanding your options.</p>
          <p className="text-gray-300 text-lg mb-4">
            Whether you are planning to buy your first home, building your investments, protecting your family or preparing for retirement, having the right information can help you make better financial decisions.
          </p>
          <p className="text-gray-300 text-lg mb-6">
            Welcome to the Finance With Preet Learning Centre – your resource for practical financial education, helpful guides and tools designed to make personal finance easier to understand.
          </p>
          <p className="font-serif text-xl text-gold-400 font-semibold mb-10">Learn. Plan. Grow.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#resources" className="btn-primary">Explore Financial Resources</a>
            <a href={BOOK_URL} target="_blank" rel="noreferrer" className="btn-outline">Book a Consultation</a>
          </div>
        </motion.div>
      </section>

      {/* 1. Explore Our Financial Learning Resources */}
      <section id="resources" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Learning Resources" title="Explore Our Financial Learning Resources">
            <p>Everyone's financial journey is different.</p>
            <p>Explore educational resources covering the three key areas of personal finance.</p>
          </SectionHeader>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <motion.div key={r.title} {...fadeUp(i)}
                className="flex flex-col bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-8 transition-all duration-300">
                <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5">{r.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">{r.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{r.desc}</p>
                <p className="text-xs font-semibold text-navy-800 uppercase tracking-wide mb-3">Explore topics such as:</p>
                <ul className="space-y-2 mb-7 flex-1">
                  {r.topics.map(t => (
                    <li key={t} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="w-5 h-5 mt-0.5 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0"><CheckIcon /></span>
                      {t}
                    </li>
                  ))}
                </ul>
                <Link to={r.to} className="btn-primary text-center text-sm">{r.cta}</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Articles & Insights */}
      <section className="py-24 bg-[#F8F5F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div {...fadeUp()}>
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Articles & Insights</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-5">Articles & Insights</h2>
            <div className="w-12 h-0.5 bg-gold-500 mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Stay informed with practical articles and financial insights designed to help you understand important financial topics.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From buying your first home to planning for retirement, explore information that can help you navigate different financial decisions.
            </p>
            <p className="font-serif text-lg font-semibold text-navy-900 mb-8">Simple explanations. Practical information. Better-informed decisions.</p>
            <Link to="/learning-centre/articles" className="btn-primary inline-block">Explore All Articles</Link>
          </motion.div>
          <motion.div {...fadeUp(1)} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <p className="font-semibold text-navy-900 mb-5">Our articles cover:</p>
            <ul className="space-y-3">
              {articleTopics.map(t => (
                <li key={t} className="flex items-start gap-3 text-gray-700">
                  <span className="w-6 h-6 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0"><CheckIcon /></span>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. Frequently Asked Financial Questions */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="FAQs" title="Frequently Asked Financial Questions">
            <p>Financial decisions often come with questions.</p>
            <p>Our FAQ resources are designed to provide clear explanations of common topics related to mortgages, investments and insurance.</p>
          </SectionHeader>
          <p className="text-center font-semibold text-navy-900 mb-6">Explore questions such as:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {faqQuestions.map((q, i) => (
              <motion.div key={q} {...fadeUp(i % 2)}
                className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-5 py-4">
                <span className="w-8 h-8 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 font-bold text-sm flex-shrink-0">?</span>
                <span className="text-navy-900 text-sm font-medium">{q}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-gray-600 mb-6">Find straightforward explanations to help you better understand your financial options.</p>
            <Link to="/faq" className="btn-primary inline-block">Explore Financial FAQs</Link>
          </div>
        </div>
      </section>

      {/* 4. Financial Education for Every Stage of Life */}
      <section className="py-24 bg-navy-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Every Stage of Life</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">Financial Education for Every Stage of Life</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">Your financial priorities change as you move through different stages of life.</p>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">The Learning Centre is designed to support you along the way.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {stages.map((s, i) => (
              <motion.div key={s.title} {...fadeUp(i)}
                className="bg-white/5 border border-white/10 hover:border-gold-500/40 rounded-2xl p-6 transition-colors">
                <span className="font-serif text-3xl font-bold text-gold-400 block mb-3">{s.n}</span>
                <h3 className="font-serif text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-300 mt-12 max-w-2xl mx-auto">
            Wherever you are in your financial journey, building knowledge can help you make more informed decisions.
          </p>
        </div>
      </section>

      {/* 5. Continue Your Financial Journey */}
      <section className="py-24 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Our Services" title="Continue Your Financial Journey">
            <p>Explore the services offered by Finance With Preet.</p>
          </SectionHeader>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.title} {...fadeUp(i)}
                className="flex flex-col bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-8 transition-all duration-300">
                <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5">{s.icon}</div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{s.desc}</p>
                <Link to={s.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm">{s.cta} <ArrowRight /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Need Guidance Beyond the Resources? */}
      <CTA
        label="Need Guidance?"
        heading={<>Need Guidance Beyond<br /><span className="text-gold-400">the Resources?</span></>}
        text={<>
          Financial education is an important first step, but every financial situation is different. The right mortgage, investment or insurance strategy depends on your goals, financial circumstances and personal priorities.
          <br /><br />
          If you need help understanding your options, Finance With Preet can help you explore available solutions and make informed decisions.
          <br /><br />
          <span className="font-serif text-gold-400 font-semibold">Securing Your Today. Building Your Tomorrow.</span>
        </>}
      >
        <a href={BOOK_URL} target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 btn-primary text-base px-8 py-4">Book a Consultation</a>
        <a href="tel:8732882055"
          className="inline-flex items-center justify-center gap-3 border-2 border-gold-500 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base backdrop-blur-sm shadow-gold">
          <PhoneIcon /> (873) 288-2055</a>
        <a href="https://wa.me/18732882055" target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base">
          <WhatsAppIcon /> WhatsApp</a>
      </CTA>
    </Layout>
  )
}
