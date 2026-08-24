import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import { SubFinalCta } from '../components/subpage/Blocks'

const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const CheckIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>

const whyMatters = [
  { icon: '❤️', title: 'Protect Your Family', desc: 'Help ensure your loved ones have financial support to maintain their lifestyle and work toward their future goals if you’re no longer there to provide for them.' },
  { icon: '💰', title: 'Protect Your Income', desc: 'Your income powers your family’s everyday life — from mortgage payments and groceries to education and retirement savings.' },
  { icon: '🩺', title: 'Protect Your Lifestyle', desc: 'A serious illness or unexpected event can create financial challenges in addition to emotional ones.' },
  { icon: '🌱', title: 'Protect Your Future', desc: 'Financial planning isn’t just about growing wealth — it’s also about protecting it.' },
]

const solutions = [
  { icon: '❤️', title: 'Life Insurance', desc: 'Protect your family’s financial future.', to: '/life-insurance' },
  { icon: '🩺', title: 'Critical Illness Insurance', desc: 'Help manage the financial impact of a serious illness.', to: '/critical-illness-insurance' },
  { icon: '🚑', title: 'Disability Insurance', desc: 'Protect your income when you’re unable to work.', to: '/disability-insurance' },
  { icon: '🌍', title: 'Super Visa & Visitors Insurance', desc: 'Meet Canadian Super Visa requirements while protecting visiting parents and grandparents.', to: '/super-visa-insurance' },
  { icon: '👶', title: 'Children’s Insurance', desc: 'Help provide lifelong financial protection from an early age.', to: '/childrens-insurance' },
  { icon: '🩺', title: 'Health & Dental Insurance', desc: 'Help cover essential healthcare expenses not covered by government plans.', to: '/health-dental-insurance' },
]

const pillars = [
  { icon: '❤️', title: 'Advice Before Products', desc: 'Every family’s situation is different. We start by understanding your goals, responsibilities, and concerns before recommending any protection solution.' },
  { icon: '🩺', title: 'Personalized Protection Strategies', desc: 'Your coverage should reflect your life — not a generic formula. We help design protection strategies based on your family, finances, and future plans.' },
  { icon: '📚', title: 'Education-First Approach', desc: 'Insurance decisions can feel complicated. We simplify the options, explain the details, and help you make informed decisions with confidence.' },
  { icon: '🤝', title: 'Long-Term Support', desc: 'Your financial needs change as life evolves. We are here to review your protection plan and help ensure it continues to support your goals.' },
]

const resources = [
  { icon: '❤️', title: 'Life Insurance Basics', to: '/learning-centre/articles?category=Financial Protection' },
  { icon: '🩺', title: 'Understanding Critical Illness Insurance', to: '/learning-centre/articles?category=Financial Protection' },
  { icon: '🌍', title: 'Super Visa Insurance Guide', to: '/learning-centre/articles?category=Financial Protection' },
  { icon: '❓', title: 'Insurance FAQs', to: '/faq?category=Financial Protection' },
]

const stories = [
  { category: 'Protecting a Growing Family', title: 'Protecting a Growing Family',
    text: 'Starting a family brings new responsibilities and priorities. This young couple wanted to ensure their child, mortgage, and future goals were protected. We reviewed their financial commitments and created a protection strategy that provided peace of mind while staying within their budget.',
    solution: 'Life Insurance + Critical Illness Protection' },
  { category: 'Building Security After Buying a Home', title: 'Building Security After Buying a Home',
    text: 'Buying a home is an exciting milestone, but it also comes with long-term financial commitments. We helped this client understand their mortgage protection needs and explored options beyond traditional bank mortgage insurance to create a more flexible protection strategy.',
    solution: 'Life Insurance + Mortgage Protection Planning' },
  { category: 'Preparing for Life’s Unexpected Moments', title: 'Preparing for Life’s Unexpected Moments',
    text: 'While building their career and financial future, this client wanted protection against the potential financial impact of a major health event. We discussed different options and designed coverage that could provide flexibility during challenging times.',
    solution: 'Critical Illness Insurance' },
]

export default function FinancialProtection() {
  return (
    <Layout>
      {/* Section 1 — Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=1400&q=80" alt="Family walking together outdoors"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-950/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="gold-label">Financial Protection</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">Financial Protection for Every Stage of Life</h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg mb-10">Protect what matters most with insurance solutions designed to support your family, income, health, and future.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/booking" className="btn-primary">Book a Protection Review</Link>
            <a href="#protection-solutions" className="btn-outline">Find the Right Coverage</a>
          </div>
        </motion.div>
      </section>

      {/* Section 2 — Why It Matters */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-center mb-14">
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Why Financial Protection Matters</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Because Life Doesn’t Always Go According to Plan</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Protecting your family’s future isn’t about expecting the worst — it’s about preparing for life’s unexpected moments.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMatters.map((w, i) => (
              <motion.div key={w.title}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300">
                <div className="text-2xl mb-3">{w.icon}</div>
                <h3 className="font-semibold text-navy-900 mb-2">{w.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Protection Solutions */}
      <section id="protection-solutions" className="py-24 bg-gray-50 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Find the Right Protection for Your Journey</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Every stage of life comes with different responsibilities and priorities. Explore protection solutions designed to help safeguard your family, health, income, and future.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="flex flex-col bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-7 transition-all duration-300">
                <div className="text-2xl mb-3">{s.icon}</div>
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>
                <Link to={s.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm">Learn More <ArrowRight /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Protection Needs Assessment */}
      <section className="py-24 bg-navy-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gold-500/6 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="gold-label">Protection Needs Assessment</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">Not Sure How Much Coverage You Need?</h2>
              <div className="w-12 h-0.5 bg-gold-500 mb-6" />
              <p className="text-gray-300 leading-relaxed mb-8">Let’s create a protection strategy based on your family, responsibilities, and goals.</p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Choosing the right protection isn’t about buying the most coverage — it’s about having the right coverage for your unique situation. Our Protection Needs Assessment helps identify potential gaps and provides guidance based on your family responsibilities, financial commitments, income, and future goals.
              </p>
              <div className="space-y-4">
                {[
                  ['Understand Your Protection Needs', 'Identify how much coverage may be appropriate based on your current situation.'],
                  ['Identify Potential Gaps', 'Review existing coverage and understand where additional protection may be beneficial.'],
                  ['Receive Personalized Guidance', 'Get recommendations designed around your priorities, budget, and long-term goals.'],
                  ['Make Confident Decisions', 'Understand your options before making any decisions.'],
                ].map(([t, d]) => (
                  <div key={t} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-gold-500/15 border border-gold-500/30 rounded-full flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5"><CheckIcon /></span>
                    <div>
                      <p className="text-white font-semibold text-sm">{t}</p>
                      <p className="text-gray-400 text-sm">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-navy-lg">
              <p className="text-gray-600 text-sm mb-6">Answer a few simple questions to help us understand your situation and prepare for a personalized conversation.</p>
              {[
                ['About You', ['Age range', 'Family situation', 'Employment status']],
                ['Your Responsibilities', ['Mortgage/debt', 'Dependents', 'Income needs']],
                ['Your Goals', ['Family protection', 'Income protection', 'Health coverage']],
              ].map(([heading, items]) => (
                <div key={heading} className="mb-5">
                  <p className="font-semibold text-navy-900 text-sm mb-2">{heading}</p>
                  <ul className="space-y-1.5">
                    {items.map(it => (
                      <li key={it} className="flex items-center gap-2 text-gray-600 text-sm">
                        <span className="w-4 h-4 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0"><CheckIcon /></span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link to="/protection-assessment" className="btn-primary w-full text-center block mt-4">Start My Protection Assessment</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5 — Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900">Why Families Trust Finance With Preet</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              src="/preet.png" alt="Preet Kamal Singh" className="rounded-2xl shadow-navy-lg w-full object-cover h-[480px]" />
            <div className="space-y-6">
              {pillars.map((p, i) => (
                <motion.div key={p.title}
                  initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{p.icon}</div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">{i + 1}. {p.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <p className="text-center text-navy-900 font-semibold mt-14 max-w-xl mx-auto">
            Our goal is not simply to help you get coverage. Our goal is to help you understand why that coverage matters.
          </p>
        </div>
      </section>

      {/* Section 6 — Insurance Learning Centre */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 text-center mb-14">Insurance Learning Centre</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {resources.map(r => (
              <Link key={r.title} to={r.to}
                className="flex flex-col items-center text-center gap-3 bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300">
                <span className="text-2xl">{r.icon}</span>
                <p className="font-semibold text-navy-900 text-sm">{r.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — Client Stories */}
      <section className="py-24 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Stories From Families We’ve Helped</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Every financial journey is different. Every recommendation starts with understanding your goals, not selling a product.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stories.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: i * 0.1 }}
                className="flex flex-col bg-white border border-gray-200 rounded-2xl p-7">
                <span className="inline-block self-start bg-gold-500/10 text-gold-600 text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
                  {s.category}
                </span>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">{s.text}</p>
                <p className="font-semibold text-navy-900 text-sm">Solution: <span className="text-gold-600">{s.solution}</span></p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-gray-600 mb-4">Want to understand your protection needs?</p>
            <Link to="/booking" className="btn-primary inline-block">Book a Protection Review</Link>
          </div>
        </div>
      </section>

      {/* Section 8 — Final CTA */}
      <SubFinalCta
        title="Protect What Matters Most"
        text="The best time to plan for the unexpected is before it happens. Let’s build a protection strategy that gives you confidence today and peace of mind for tomorrow."
        primaryLabel="Book a Protection Review" primaryHref="/booking"
        secondaryLabel="Start My Protection Assessment" secondaryHref="/protection-assessment"
      />
    </Layout>
  )
}
