import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import CTA from '../components/sections/CTA'

const SUB_LINKS = {
  'FHSA': '/wealth-planning/fhsa',
  'TFSA': '/wealth-planning/tfsa',
  'First Home Buying Strategy': '/wealth-planning/first-home-buying-strategy',
  'RESP': '/wealth-planning/resp',
  'Education Planning': '/wealth-planning/education-planning',
  "Children's Insurance": '/financial-protection/children-insurance',
  'Non-Registered Investments': '/wealth-planning/non-registered-investments',
  'Investment Planning': '/wealth-planning/investment-planning',
  'RRSP': '/wealth-planning/rrsp',
  'Retirement Planning': '/wealth-planning/retirement-planning',
}

const BOOK_URL = 'https://meet.zoho.ca/preet/investment-wealth-planning'

const HomeIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
const GradCapIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
const SproutIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22V12"/><path d="M12 12C12 6 7 6 5 4c0 6 3 8 7 8z"/><path d="M12 12c0-6 5-6 7-8 0 6-3 8-7 8z"/></svg>
const BeachIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="10" r="4"/><path d="M2 22c3-4 7-6 10-6s7 2 10 6"/></svg>
const PhoneIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/></svg>
const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const CheckIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
const BookIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>

const pillars = [
  { icon: <HomeIcon />, title: 'Buy Your Dream Home', desc: 'Build savings that support future homeownership or other major life goals.' },
  { icon: <GradCapIcon />, title: 'Invest in Education', desc: "Plan for your children's future with education savings strategies." },
  { icon: <SproutIcon />, title: 'Grow Your Wealth', desc: 'Create a diversified investment strategy aligned with your long-term objectives.' },
  { icon: <BeachIcon />, title: 'Prepare for Retirement', desc: "Build confidence knowing you're working toward financial independence." },
]

const solutions = [
  {
    icon: <HomeIcon />, title: 'First Home Savings',
    desc: 'Build a tax-efficient savings strategy to help you prepare for purchasing your first home.',
    best: 'First-time home buyers',
    to: '/wealth-planning/first-home-savings',
    leadsTo: ['FHSA', 'TFSA', 'First Home Buying Strategy'],
  },
  {
    icon: <GradCapIcon />, title: 'Education Planning',
    desc: "Create an education savings plan that helps prepare for your child's future while making the most of available government incentives.",
    best: 'Parents and grandparents',
    to: '/wealth-planning/education-planning',
    leadsTo: ['RESP', 'Education Planning', "Children's Insurance"],
  },
  {
    icon: <SproutIcon />, title: 'Wealth Building',
    desc: 'Develop a diversified investment strategy designed to help grow your wealth over the long term.',
    best: 'Individuals building long-term savings',
    to: '/wealth-planning/wealth-building',
    leadsTo: ['TFSA', 'Non-Registered Investments', 'Investment Planning'],
  },
  {
    icon: <BeachIcon />, title: 'Retirement Planning',
    desc: 'Create a retirement strategy that helps you build confidence for the years ahead.',
    best: 'Professionals and business owners',
    to: '/wealth-planning/retirement-planning',
    leadsTo: ['RRSP', 'TFSA', 'Retirement Planning'],
  },
]

const insights = [
  { title: 'TFSA vs RRSP', to: '/wealth-planning/tfsa' },
  { title: 'RESP Guide', to: '/wealth-planning/resp' },
  { title: 'Retirement Planning Basics', to: '/wealth-planning/retirement-planning' },
]

const stories = [
  {
    category: 'First-Time Home Buyer', title: 'First Home Dreams',
    text: 'Buying a first home was an important milestone, but saving for a down payment felt overwhelming. Together, we explored tax-efficient savings strategies and built a plan that aligned with both short-term and long-term financial goals. Rather than focusing on a single account, we developed a savings strategy that balanced flexibility, growth, and future opportunities.',
    focus: ['First Home Savings', 'Long-Term Planning'],
    cta: 'Learn About First Home Savings', to: '/wealth-planning/first-home-savings',
  },
  {
    category: 'Growing Family', title: "Investing in a Child's Future",
    text: 'With a new addition to the family, education became one of the biggest priorities. We helped create a structured education savings plan designed to take advantage of available government incentives while building toward future education expenses. Small, consistent contributions became part of a long-term strategy focused on preparing for tomorrow.',
    focus: ['Education Planning', 'RESP Strategy'],
    cta: 'Explore Education Planning', to: '/wealth-planning/education-planning',
  },
  {
    category: 'Long-Term Planning', title: 'Building Toward Retirement',
    text: "Retirement planning isn't about making dramatic financial decisions overnight—it's about creating consistent habits over time. Working together, we developed an investment strategy that reflected personal goals, time horizon, and comfort with investment risk while staying focused on long-term financial confidence.",
    focus: ['Retirement Planning', 'Investment Strategy'],
    cta: 'Learn About Retirement Planning', to: '/wealth-planning/retirement-planning',
  },
]

export default function WealthPlanning() {
  return (
    <Layout>
      {/* Section 1 — Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1600&q=80" alt="Family looking toward the future together"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <span className="gold-label">Wealth Planning</span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            Build Wealth <span className="text-gold-400">With Confidence</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Whether you're saving for retirement, your child's education, your first home, or long-term financial independence, we're here to help you create an investment strategy that supports your goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={BOOK_URL} target="_blank" rel="noreferrer" className="btn-primary">Book a Wealth Planning Consultation</a>
            <a href="#investment-solutions" className="btn-outline">Explore Investment Solutions</a>
          </div>
        </motion.div>
      </section>

      {/* Section 2 — Why Wealth Planning Matters */}
      <section className="py-28 bg-[#F8F5F0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Why Wealth Planning Matters</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">Every Financial Goal Starts With a Plan</h2>
              <div className="w-12 h-0.5 bg-gold-500 mb-6" />
              <p className="text-gray-600 leading-relaxed text-[15px]">
                Building wealth isn't about chasing the highest returns — it's about creating a strategy that helps you reach the milestones that matter most. Whether you're investing for tomorrow or decades from now, a clear plan can help turn your goals into reality.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((p, i) => (
                <motion.div key={p.title}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-600 mb-4 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                    {p.icon}
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{p.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Investment Solutions */}
      <section id="investment-solutions" className="py-28 bg-white relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Investment Solutions</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Investment Solutions Designed Around Your Goals</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Every financial journey is unique. Whether you're investing for retirement, your child's education, your first home, or long-term financial independence, we'll help you build a strategy that aligns with your goals, timeline, and comfort with risk.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {solutions.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-7 transition-all duration-300">
                <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5">{s.icon}</div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                <p className="text-xs text-gray-500 mb-4"><span className="font-semibold text-navy-800">Best suited for:</span> {s.best}</p>
                <ul className="flex flex-wrap gap-2 mb-6">
                  {s.leadsTo.map(l => (
                    <li key={l}>
                      <Link to={SUB_LINKS[l]} className="inline-block text-xs bg-gold-500/10 text-gold-700 hover:bg-gold-500 hover:text-navy-950 font-medium px-3 py-1 rounded-full transition-colors">{l}</Link>
                    </li>
                  ))}
                </ul>
                <Link to={s.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm mt-auto group">
                  Learn More <ArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-gray-600 mb-5">Not sure where to begin? We'll help create a strategy based on your goals, timeline, and comfort with risk.</p>
            <a href={BOOK_URL} target="_blank" rel="noreferrer" className="btn-primary inline-block">Book a Wealth Planning Consultation</a>
          </div>
        </div>
      </section>

      {/* Section 4 — Wealth Planning Insights */}
      <section className="py-28 bg-[#F8F5F0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Wealth Planning Insights</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Explore educational tools and guides designed to help you make informed financial decisions.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {insights.map((a, i) => (
              <motion.div key={a.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 flex items-center gap-4 transition-all duration-300">
                <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-600 flex-shrink-0"><BookIcon /></div>
                <Link to={a.to} className="font-semibold text-navy-900 hover:text-gold-600 transition-colors">{a.title}</Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/learning-centre" className="text-gold-600 font-semibold hover:text-gold-700">Visit Learning Centre →</Link>
          </div>
        </div>
      </section>

      {/* Section 5 — Financial Journeys */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Financial Journeys</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Real Goals. Thoughtful Planning.<br />Long-Term Confidence.</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Every financial journey is unique. Here are a few examples of how thoughtful planning can help individuals and families work toward meaningful financial goals with confidence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {stories.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex flex-col bg-white border border-gray-200 rounded-2xl p-7">
                <span className="inline-block self-start bg-gold-500/10 text-gold-600 text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
                  {s.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">{s.text}</p>
                <div className="space-y-2 mb-6">
                  {s.focus.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-navy-800">
                      <span className="w-5 h-5 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0"><CheckIcon /></span>
                      {f}
                    </div>
                  ))}
                </div>
                <Link to={s.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm mt-auto group">
                  {s.cta} <ArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">Every Journey Begins With a Plan</h3>
            <p className="text-gray-600 max-w-xl mx-auto mb-7">
              Whether you're saving for your first home, planning your child's education, or preparing for retirement, every financial goal starts with a clear strategy.
            </p>
            <a href={BOOK_URL} target="_blank" rel="noreferrer" className="btn-primary inline-block">Book a Wealth Planning Consultation</a>
          </div>
        </div>
      </section>

      {/* Section 8 — Final banner */}
      <CTA
        label="Get Started"
        heading={<>Let's Build Your<br /><span className="text-gold-400">Financial Future Together</span></>}
        text="Whether you're just getting started or reviewing your current investments, we're here to help you create a strategy that supports your goals for years to come."
      >
        <a href={BOOK_URL} target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 btn-primary text-base px-8 py-4">Book a Wealth Planning Consultation</a>
        <a href="tel:8732882055"
          className="inline-flex items-center justify-center gap-3 border-2 border-gold-500 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base backdrop-blur-sm shadow-gold">
          <PhoneIcon /> (873) 288-2055</a>
        <a href="https://wa.me/18732882055" target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base">WhatsApp</a>
      </CTA>
    </Layout>
  )
}
