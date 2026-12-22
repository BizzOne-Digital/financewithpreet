import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import API from '../../utils/api'

const fmtDate = (d) => { try { return d ? new Date(d).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }) : '' } catch { return '' } }

function Card({ a, big }) {
  return (
    <Link to={`/learning-centre/articles/${a.slug}`}
      className={`group flex ${big ? 'flex-col md:flex-row' : 'flex-col'} bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-300 h-full`}>
      {a.image && (
        <div className={`${big ? 'md:w-1/2 h-56 md:h-auto' : 'h-44'} overflow-hidden bg-gray-100`}>
          <img src={a.image} alt={a.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      )}
      <div className={`flex flex-col flex-1 p-6 ${big ? 'md:justify-center' : ''}`}>
        <span className="text-gold-600 text-xs font-semibold uppercase tracking-widest mb-2">{a.subcategory || a.category}</span>
        <h3 className={`font-serif font-bold text-navy-900 mb-2 ${big ? 'text-2xl' : 'text-lg'}`}>{a.title}</h3>
        {a.excerpt && <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{a.excerpt}</p>}
        <div className="mt-auto text-xs text-gray-500 flex gap-3">
          {fmtDate(a.date) && <span>{fmtDate(a.date)}</span>}
          {a.readingTime && <span>{typeof a.readingTime === 'number' ? `${a.readingTime} min read` : a.readingTime}</span>}
        </div>
      </div>
    </Link>
  )
}

export default function ArticleCards({ category, title, text, limit = 6, featured = false, bg = 'beige', viewAllLabel }) {
  const [items, setItems] = useState(null)

  useEffect(() => {
    let alive = true
    API.get('/blogs', { params: { category, limit } })
      .then(r => {
        const d = r.data
        const list = Array.isArray(d) ? d : (d?.blogs || d?.items || d?.data || [])
        if (alive) setItems(list.filter(a => a?.slug && (!category || !a.category || a.category === category)).slice(0, limit))
      })
      .catch(() => alive && setItems([]))
    return () => { alive = false }
  }, [category, limit])

  if (items && items.length === 0) return null

  const bgClass = bg === 'white' ? 'bg-white' : 'bg-[#F8F5F0]'
  let lead = null, rest = items || []
  if (featured && items?.length) {
    const i = Math.max(0, items.findIndex(a => a.featured))
    lead = items[i]; rest = items.filter((_, j) => j !== i)
  }
  const viewAllHref = `/learning-centre/articles?category=${encodeURIComponent(category)}`

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          {title && <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
          {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => <p key={i} className="text-gray-600 max-w-2xl mx-auto mb-2">{p}</p>)}
        </motion.div>
        {!items ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map(i => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden animate-pulse">
                <div className="h-44 bg-gray-200" />
                <div className="p-6 space-y-3"><div className="h-3 w-1/3 bg-gray-200 rounded" /><div className="h-5 bg-gray-200 rounded" /><div className="h-3 bg-gray-200 rounded" /><div className="h-3 w-2/3 bg-gray-200 rounded" /></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {lead && <div className="mb-6"><Card a={lead} big /></div>}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map(a => <Card key={a.slug} a={a} />)}
              </div>
            )}
          </>
        )}
        {category && (
          <div className="text-center mt-10">
            <Link to={viewAllHref} className="btn-primary inline-block">{viewAllLabel || `View All ${category} Articles`}</Link>
          </div>
        )}
      </div>
    </section>
  )
}
