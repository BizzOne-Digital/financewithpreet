import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import API from '../utils/api'

const CATEGORIES = ['Home Financing', 'Wealth Planning', 'Financial Protection']
const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>

export default function LearningArticles() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  const initial = (searchParams.get('category') || '').split(',').filter(Boolean)
  const [active, setActive] = useState(initial)

  useEffect(() => {
    API.get('/blogs').then(r => setBlogs(r.data || [])).catch(() => setBlogs([])).finally(() => setLoading(false))
  }, [])

  const toggle = (cat) => {
    const next = active.includes(cat) ? active.filter(c => c !== cat) : [...active, cat]
    setActive(next)
    setSearchParams(next.length ? { category: next.join(',') } : {})
  }

  const filtered = active.length
    ? blogs.filter(b => active.some(c => (b.category || '').toLowerCase().includes(c.toLowerCase().replace(' financing', '').replace(' planning', '').replace(' protection', ''))) || active.includes(b.category))
    : blogs

  return (
    <Layout>
      <section className="relative bg-navy-950 text-white pt-40 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">Learning Centre <span className="text-gold-400">Articles</span></h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-8" />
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

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-16"><div className="w-10 h-10 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-500 py-16">No articles found for the selected categories yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(b => (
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
          )}
        </div>
      </section>
    </Layout>
  )
}
