import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import API from '../utils/api'

export const CONSULT_URL = 'https://meet.zoho.ca/preet/intro'
export const CATEGORY_FILTERS = [
  { label: 'Home Financing', slug: 'home-financing' },
  { label: 'Wealth Planning', slug: 'wealth-planning' },
  { label: 'Financial Protection', slug: 'financial-protection' },
]
const PER_PAGE = 9

// Accepts ?category=home-financing or ?category=Home Financing
export function resolveCategory(param) {
  if (!param) return null
  const p = param.toLowerCase().trim()
  return CATEGORY_FILTERS.find(c => c.slug === p || c.label.toLowerCase() === p) || null
}

export const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>

export function formatDate(d) {
  if (!d) return ''
  const dt = new Date(d)
  return isNaN(dt) ? '' : dt.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function readingTimeOf(b) {
  if (b.readingTime) return b.readingTime
  const words = (b.content || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  return words ? Math.max(1, Math.round(words / 200)) : null
}

export function ArticleCard({ b }) {
  const rt = readingTimeOf(b)
  return (
    <Link to={`/learning-centre/articles/${b.slug}`}
      className="group flex flex-col bg-[#F8F5F0] border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-300 h-full">
      <div className="aspect-video bg-navy-900 overflow-hidden">
        {b.image && <img src={b.image} alt={b.imageAlt || b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
      </div>
      <div className="p-6 flex flex-col flex-1">
        {b.category && <span className="text-gold-600 text-xs font-semibold uppercase tracking-widest mb-2">{b.category}</span>}
        <h3 className="font-serif text-lg font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">{b.title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">{b.excerpt}</p>
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
          {rt && <span>{rt} min read</span>}
          {rt && formatDate(b.date || b.createdAt) && <span>•</span>}
          <span>{formatDate(b.date || b.createdAt)}</span>
        </div>
        <span className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">Read Article <ArrowRight /></span>
      </div>
    </Link>
  )
}

export default function LearningArticles() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  const activeCat = resolveCategory(searchParams.get('category'))
  const query = searchParams.get('q') || ''
  const page = Math.max(1, parseInt(searchParams.get('page'), 10) || 1)
  const [search, setSearch] = useState(query)

  useEffect(() => {
    document.title = 'Financial Planning Articles & Insights Canada | Finance With Preet'
    const meta = document.querySelector('meta[name="description"]')
    const prev = meta?.getAttribute('content')
    meta?.setAttribute('content', 'Explore financial planning articles and insights for Canadians. Learn about mortgages, investments, savings, retirement planning and insurance through practical educational resources.')
    return () => { if (meta && prev != null) meta.setAttribute('content', prev) }
  }, [])

  useEffect(() => {
    API.get('/blogs').then(r => setBlogs(Array.isArray(r.data) ? r.data : [])).catch(() => setBlogs([])).finally(() => setLoading(false))
  }, [])

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([k, v]) => { if (v) next.set(k, v); else next.delete(k) })
    setSearchParams(next)
  }

  const sorted = useMemo(() => [...blogs].sort((a, b) => new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0)), [blogs])

  const featured = useMemo(() => sorted.filter(b => b.featured && (!activeCat || b.category === activeCat.label)).slice(0, 3), [sorted, activeCat])

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return sorted.filter(b => {
      if (activeCat && (b.category || '').toLowerCase() !== activeCat.label.toLowerCase()) return false
      if (q) {
        const hay = [b.title, b.excerpt, b.category, b.subcategory].filter(Boolean).join(' ').toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [sorted, activeCat, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, totalPages)
  const pageItems = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const goPage = (p) => {
    updateParams({ page: p > 1 ? String(p) : null })
    document.getElementById('all-articles')?.scrollIntoView({ behavior: 'smooth' })
  }

  const onSearch = (e) => { e.preventDefault(); updateParams({ q: search.trim() || null, page: null }) }

  return (
    <Layout>
      {/* 1. Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="gold-label">Learning Centre</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Financial Articles &amp; <span className="text-gold-400">Insights</span></h1>
          <p className="text-gold-400 text-xl font-serif mb-6">Practical Financial Knowledge for Better Decisions</p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg mb-4">Making financial decisions can feel complicated when there is so much information available.</p>
          <p className="text-gray-300 text-lg mb-4">Our Articles &amp; Insights library brings together practical educational content to help Canadians better understand mortgages, investments, savings, insurance and financial planning.</p>
          <p className="text-gray-300 text-lg mb-10">Whether you are buying your first home, building wealth, planning for retirement or protecting your family, explore articles designed to help you make more informed financial decisions.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#resources" className="btn-primary">Explore Our Financial Resources</a>
            <a href={CONSULT_URL} target="_blank" rel="noreferrer" className="btn-outline">Book a Consultation</a>
          </div>
        </motion.div>
      </section>

      {/* 2. Search & Filters */}
      <section className="bg-white border-b border-gray-200 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={onSearch} className="flex gap-3 mb-6">
            <input type="search" value={search} onChange={e => { setSearch(e.target.value); if (!e.target.value) updateParams({ q: null, page: null }) }}
              placeholder="Search articles, topics or financial questions..."
              className="flex-1 px-5 py-3 rounded-full border border-gray-300 focus:border-gold-500 focus:outline-none text-navy-900" />
            <button type="submit" className="btn-primary">Search</button>
          </form>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => updateParams({ category: null, page: null })}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${!activeCat ? 'bg-navy-900 border-navy-900 text-white' : 'border-gray-300 text-navy-800 hover:border-gold-500'}`}>
              All Articles
            </button>
            {CATEGORY_FILTERS.map(c => (
              <button key={c.slug} onClick={() => updateParams({ category: c.slug, page: null })}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${activeCat?.slug === c.slug ? 'bg-navy-900 border-navy-900 text-white' : 'border-gray-300 text-navy-800 hover:border-gold-500'}`}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {!loading && featured.length > 0 && !query && current === 1 && (
        <section className="py-16 bg-[#F8F5F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(b => <div key={b._id || b.slug} className="[&>a]:bg-white"><ArticleCard b={b} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* 3. All Articles */}
      <section id="all-articles" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-8">
            {activeCat ? `${activeCat.label} Articles` : 'All Articles'}
            {query && <span className="block text-base font-sans font-normal text-gray-500 mt-2">Results for “{query}”</span>}
          </h2>
          {loading ? (
            <div className="flex justify-center py-16"><div className="w-10 h-10 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : pageItems.length === 0 ? (
            <p className="text-center text-gray-500 py-16">No articles found. Try a different search or category.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pageItems.map(b => <ArticleCard key={b._id || b.slug} b={b} />)}
            </div>
          )}

          {/* 4. Pagination */}
          {totalPages > 1 && (
            <nav className="flex flex-wrap justify-center items-center gap-2 mt-12" aria-label="Pagination">
              <button disabled={current === 1} onClick={() => goPage(current - 1)}
                className="px-4 py-2 rounded-full border border-gray-300 text-sm text-navy-900 disabled:opacity-40 hover:border-gold-500">Previous</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => goPage(p)} aria-current={p === current ? 'page' : undefined}
                  className={`w-10 h-10 rounded-full text-sm font-semibold ${p === current ? 'bg-gold-500 text-navy-900' : 'border border-gray-300 text-navy-900 hover:border-gold-500'}`}>{p}</button>
              ))}
              <button disabled={current === totalPages} onClick={() => goPage(current + 1)}
                className="px-4 py-2 rounded-full border border-gray-300 text-sm text-navy-900 disabled:opacity-40 hover:border-gold-500">Next</button>
            </nav>
          )}
        </div>
      </section>

      {/* 5. Resources */}
      <section id="resources" className="py-20 bg-[#F8F5F0] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">Looking for More Financial Resources?</h2>
            <p className="text-gray-600">Our Learning Centre offers additional resources to support your financial education.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t: 'Mortgage Resources', d: 'Explore mortgage guides, home financing information and calculators to help you understand your homeownership options.', c: 'Explore Home Financing Resources', h: '/learning-centre/home-financing-resources' },
              { t: 'Wealth Planning Resources', d: 'Learn about savings accounts, investment options, education planning and retirement strategies.', c: 'Explore Wealth Planning Resources', h: '/learning-centre/wealth-planning-resources' },
              { t: 'Financial Protection Resources', d: 'Understand different insurance products and how they may help protect your family, income and financial well-being.', c: 'Explore Financial Protection Resources', h: '/learning-centre/financial-protection-resources' },
            ].map(r => (
              <div key={r.t} className="bg-white rounded-2xl border border-gray-200 border-t-4 border-t-gold-500 p-8 flex flex-col">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">{r.t}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{r.d}</p>
                <Link to={r.h} className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2 hover:text-gold-700">{r.c} <ArrowRight /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-navy-950 text-white relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Have Questions About Your <span className="text-gold-400">Financial Situation?</span></h2>
          <p className="text-gray-300 text-lg mb-4">Reading and understanding your options is an important first step. Sometimes, a conversation can help you connect the information to your own financial circumstances.</p>
          <p className="text-gray-300 text-lg mb-10">Whether you are planning to purchase a home, grow your investments or review your insurance coverage, Finance With Preet can help you explore your options.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={CONSULT_URL} target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center">Book a Consultation</a>
            <a href="tel:8732882055" className="inline-flex items-center justify-center gap-3 border-2 border-gold-500 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 font-bold px-8 py-3 rounded-lg transition-all duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/></svg>
              (873) 288-2055
            </a>
            <a href="https://wa.me/18732882055" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-8 py-3 rounded-lg transition-all duration-300">WhatsApp</a>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-sm text-gray-500 leading-relaxed space-y-3">
          <h3 className="font-semibold text-navy-900">Educational Disclaimer</h3>
          <p>The articles and information provided on this website are for general educational and informational purposes only. They should not be considered personalized mortgage, investment, insurance, tax or legal advice.</p>
          <p>Financial products and services are subject to eligibility requirements, applicable legislation, lender or insurer approval, and product-specific terms and conditions. Investment returns are not guaranteed, and investments involve risk.</p>
          <p>Please consider your individual financial circumstances and seek appropriate professional guidance before making financial decisions.</p>
        </div>
      </section>
    </Layout>
  )
}
