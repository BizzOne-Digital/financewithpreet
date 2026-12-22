import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const bgMap = { white: 'bg-white', beige: 'bg-[#F8F5F0]' }

export default function TopicCards({ bg = 'white', title, text, topics }) {
  return (
    <section className={`py-20 ${bgMap[bg] || 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          {title && <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
          {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => <p key={i} className="text-gray-600 max-w-2xl mx-auto mb-2">{p}</p>)}
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((t, i) => (
            <motion.div key={t.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="flex flex-col bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-7 transition-all duration-300">
              {t.icon && <div className="w-12 h-12 rounded-xl bg-navy-950 text-2xl flex items-center justify-center mb-4">{t.icon}</div>}
              <h3 className="font-serif text-xl font-bold text-navy-900 mb-1">{t.title}</h3>
              {t.tagline && <p className="text-gold-600 font-semibold text-sm mb-3">{t.tagline}</p>}
              {(Array.isArray(t.desc) ? t.desc : [t.desc]).filter(Boolean).map((p, j) => <p key={j} className="text-gray-600 text-sm leading-relaxed mb-3">{p}</p>)}
              {t.items?.length > 0 && (
                <>
                  <p className="text-navy-900 font-semibold text-sm mb-2">{t.itemsLabel || 'Learn about:'}</p>
                  <ul className="space-y-1.5 mb-5">
                    {t.items.map(it => <li key={it} className="flex gap-2 text-sm text-gray-600"><span className="text-gold-500 mt-0.5">•</span>{it}</li>)}
                  </ul>
                </>
              )}
              {t.to && <Link to={t.to} className="mt-auto inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-semibold text-sm">{t.linkText || 'Learn More'} →</Link>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
