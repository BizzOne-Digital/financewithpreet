import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import CTA from '../components/sections/CTA'
import API from '../utils/api'

const SearchIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
const HomeIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
const ChartIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
const ShieldIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const CalcIcon = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/></svg>

const categories = [
  { icon: <HomeIcon />, title: 'Home Financing', desc: 'Buying your first home, refinancing, renewals, HELOCs and mortgage tips.', cta: 'Explore Mortgage Resources', to: '/home-financing' },
  { icon: <ChartIcon />, title: 'Wealth Planning', desc: 'Investing, retirement planning, RESPs, FHSAs and wealth building.', cta: 'Explore Wealth Resources', to: '/wealth-planning' },
  { icon: <ShieldIcon />, title: 'Financial Protection', desc: 'Life insurance, critical illness, disability and family protection.', cta: 'Explore Protection Resources', to: '/services#financial-protection' },
]

const smallGuides = ['TFSA vs RRSP', 'How Much Life Insurance Do I Need?', 'Mortgage Renewal Checklist', 'RESP Explained']

const guides = [
  { title: "First-Time Home Buyer's Guide", tag: 'Home Financing', to: '/blog' },
  { title: 'FHSA Explained', tag: 'First Home Savings', to: '/wealth-planning/first-home-savings' },
  { title: 'New Parent Financial Planning Guide', tag: 'Education Planning', to: '/wealth-planning/education-planning' },
  { title: 'Life Insurance Needs', tag: 'Life Insurance', to: '/services#financial-protection' },
  { title: 'Critical Illness Explained', tag: 'Critical Illness Insurance', to: '/services#financial-protection' },
  { title: 'Debt Consolidation Explained', tag: 'Mortgage Refinancing', to: '/home-financing' },
]

const faqs = [
  { cat: 'Home Financing', q: 'How much down payment do I need?' },
  { cat: 'Wealth Planning', q: "What's the difference between a TFSA and RRSP?" },
  { cat: 'Financial Protection', q: 'How much life insurance should I have?' },
  { cat: 'General', q: 'How much does a consultation cost?' },
]

export default function LearningCentre() {
  const [blogs, setBlogs] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    API.get('/blogs').then(r => setBlogs(r.data || [])).catch(() => setBlogs([]))
  }, [])

  const featured = blogs[0]
  const smallFromBlogs = blogs.slice(1, 5)
  const latest = blogs.slice(0, 3)

  return (
    <Layout>
      {/* Section 1 — Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1400&q=80" alt=""
            className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-navy-950/60" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            Learn. Plan. <span className="text-gold-400">Grow.</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg mb-10">
            Explore practical articles, financial guides, calculators, and educational resources designed to help you make informed decisions about your home, investments, and financial protection.
          </p>
          <form onSubmit={e => e.preventDefault()} className="relative max-w-xl mx-auto mb-10">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"><SearchIcon /></span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search mortgages, investing, insurance, calculators..."
              className="w-full bg-white/10 border border-white/15 rounded-full pl-12 pr-5 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500/60 transition-all" />
          </form>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#browse" className="btn-primary">Browse Resources</a>
            <Link to="/booking" className="btn-outline">Book a Consultation</Link>
          </div>
        </motion.div>
      </section>

      {/* Section 2 — Browse Resources */}
      <section id="browse" className="py-28 bg-white relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Browse Resources</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Choose a category to find articles, tools, and guides tailored to your financial goals.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((c, i) => (
              <motion.div key={c.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-8 transition-all duration-300">
                <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-6">{c.icon}</div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-2 uppercase tracking-wide">{c.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{c.desc}</p>
                <Link to={c.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm mt-auto group">
                  {c.cta} <ArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Featured Resources */}
      <section className="py-28 bg-[#F8F5F0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 text-center mb-14">Featured Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featured ? (
              <Link to={`/blog/${featured.slug}`} className="group block bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                <img src={featured.image} alt={featured.title} className="w-full h-64 object-cover" />
                <div className="p-7">
                  <span className="text-gold-600 text-xs font-semibold uppercase tracking-wide">{featured.category}</span>
                  <h3 className="font-serif text-2xl font-bold text-navy-900 mt-2 mb-3 group-hover:text-gold-600 transition-colors">{featured.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                  <span className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">Read Article <ArrowRight /></span>
                </div>
              </Link>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 p-7">
                <span className="text-gold-600 text-xs font-semibold uppercase tracking-wide">Home Financing</span>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mt-2 mb-3">Complete First-Time Home Buyer's Guide</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">Everything you need to know before purchasing your first home in Canada.</p>
                <Link to="/blog" className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">Read Article <ArrowRight /></Link>
              </div>
            )}

            <div className="space-y-4">
              {(smallFromBlogs.length ? smallFromBlogs.map(b => ({ title: b.title, to: `/blog/${b.slug}` })) : smallGuides.map(g => ({ title: g, to: '/blog' }))).map(item => (
                <Link key={item.title} to={item.to}
                  className="flex items-center justify-between bg-white border border-gray-200 hover:border-gold-500/40 rounded-xl p-5 transition-all duration-300 group">
                  <span className="font-medium text-navy-900 text-sm group-hover:text-gold-600 transition-colors">{item.title}</span>
                  <ArrowRight />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Latest Articles */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 text-center mb-14">Latest Articles</h2>
          {latest.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latest.map(b => (
                <Link key={b._id} to={`/blog/${b.slug}`}
                  className="group flex flex-col bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-300">
                  <img src={b.image} alt={b.title} className="w-full h-48 object-cover" />
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-gold-600 text-xs font-semibold uppercase tracking-wide mb-2">{b.category}</span>
                    <h3 className="font-serif text-lg font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">{b.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">{b.excerpt}</p>
                    <span className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">Read More <ArrowRight /></span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">Articles coming soon.</p>
          )}
          <div className="text-center mt-12">
            <Link to="/blog" className="text-gold-600 font-semibold hover:text-gold-700">Browse All Articles →</Link>
          </div>
        </div>
      </section>

      {/* Section 5 — Financial Tools & Calculators */}
      <section id="tools" className="py-28 bg-gray-50 relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Financial Planning Tools</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Interactive tools to help you estimate, compare, and plan with confidence.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col bg-white border border-gray-200 rounded-2xl p-8">
              <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5"><HomeIcon /></div>
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">Mortgage Calculators</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">Estimate how much home you may be able to afford based on your income and expenses.</p>
              <a href="https://canadianmortgageapp.com" target="_blank" rel="noreferrer" className="btn-primary text-center text-sm">Use Calculator →</a>
            </div>
            <div className="flex flex-col bg-white border border-gray-200 rounded-2xl p-8">
              <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 mb-5"><CalcIcon /></div>
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">Financial Calculators</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">Estimate how regular contributions could help you reach your financial goals over time.</p>
              <a href="https://financial-calculators.ca/#/embed" target="_blank" rel="noreferrer" className="btn-primary text-center text-sm">Use Calculator →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Free Financial Guides */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Free Financial Guides</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Practical checklists and planning guides to help you prepare for life's biggest financial decisions.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map(g => (
              <Link key={g.title} to={g.to}
                className="group flex flex-col bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300">
                <span className="text-gold-600 text-xs font-semibold uppercase tracking-wide mb-2">{g.tag}</span>
                <h3 className="font-semibold text-navy-900 mb-4 flex-1 group-hover:text-gold-600 transition-colors">{g.title}</h3>
                <span className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">View Guide <ArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — FAQ */}
      <section className="py-24 bg-[#F8F5F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q} className="bg-white border border-gray-200 rounded-xl p-5">
                <span className="text-gold-600 text-xs font-semibold uppercase tracking-wide">{f.cat}</span>
                <p className="font-semibold text-navy-900 mt-1">{f.q}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/faq" className="text-gold-600 font-semibold hover:text-gold-700">View All FAQs →</Link>
          </div>
        </div>
      </section>

      {/* Section 8 — Final CTA */}
      <CTA
        label="Take Action"
        heading={<>Ready to Put Your Knowledge<br /><span className="text-gold-400">Into Action?</span></>}
        text="Learning is the first step. Whether you're buying a home, building wealth, or protecting your family, we're here to help you create a personalized financial strategy."
      >
        <a href="https://meet.zoho.ca/preet/intro" target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 btn-primary text-base px-8 py-4">Book a Free Consultation</a>
        <Link to="/#services-section"
          className="inline-flex items-center justify-center gap-3 border-2 border-gold-500 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base backdrop-blur-sm shadow-gold">Explore Our Services</Link>
      </CTA>
    </Layout>
  )
}
