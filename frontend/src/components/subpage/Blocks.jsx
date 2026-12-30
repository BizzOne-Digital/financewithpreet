import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
)
const PlusIcon = ({ open }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)
const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
)

const CTA_BUTTON_URL = 'https://meet.zoho.ca/preet/mortgage-consultation'
const APPLY_URL = 'https://app.canadianmortgageapp.com/app/preet'

function ExternalOrInternal({ href, children, className }) {
  if (!href) return null
  if (href.startsWith('/')) return <Link to={href} className={className}>{children}</Link>
  if (href.startsWith('#')) return <a href={href} className={className}>{children}</a>
  return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
}

// Renders plain strings, turning explicit [label](href) patterns into links. Strings without that pattern render unchanged.
export function RichText({ text, linkClassName = 'text-gold-600 font-semibold hover:text-gold-700 underline' }) {
  if (typeof text !== 'string' || !text.includes('](')) return text ?? null
  const parts = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0, m, k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(<ExternalOrInternal key={k++} href={m[2]} className={linkClassName}>{m[1]}</ExternalOrInternal>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

const DownArrow = ({ className = '' }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
)

// Vertical flow of steps joined by arrows. steps: string[] or {title, desc}[]
export function FlowSteps({ steps = [], dark = false }) {
  return (
    <div className="flex flex-col items-center my-8">
      {steps.map((st, i) => {
        const item = typeof st === 'string' ? { title: st } : st
        const isEnd = i === 0 || i === steps.length - 1
        return (
          <div key={i} className="flex flex-col items-center w-full">
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}
              className={`w-full max-w-sm text-center rounded-xl px-5 py-3 border ${isEnd
                ? 'bg-gold-500 border-gold-500 text-navy-950'
                : dark ? 'bg-white/5 border-gold-500/40 text-white' : 'bg-white border-gold-500/40 text-navy-900 shadow-sm'}`}>
              <p className="font-semibold text-sm tracking-wide uppercase">{item.title}</p>
              {item.desc && <p className={`text-xs mt-1 normal-case ${isEnd ? 'text-navy-900' : dark ? 'text-gray-300' : 'text-gray-600'}`}>{item.desc}</p>}
            </motion.div>
            {i < steps.length - 1 && <DownArrow className="text-gold-500 my-1.5" />}
          </div>
        )
      })}
    </div>
  )
}

// Label/value rows ending with a highlighted total, plus optional disclaimer. figures: { rows: [{label, value}], total: {label, value}, disclaimer }
export function FigureRows({ rows = [], total, disclaimer, dark = false }) {
  return (
    <div className="my-8">
      <div className={`rounded-2xl border overflow-hidden ${dark ? 'border-white/10' : 'border-gray-200 bg-white'}`}>
        {rows.map((r, i) => (
          <div key={i} className={`flex items-center justify-between gap-4 px-5 py-4 ${i ? (dark ? 'border-t border-white/10' : 'border-t border-gray-100') : ''}`}>
            <span className={`text-xs sm:text-sm font-semibold uppercase tracking-wide ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{r.label}</span>
            <span className={`font-serif text-lg sm:text-xl font-bold ${dark ? 'text-white' : 'text-navy-900'}`}>{r.value}</span>
          </div>
        ))}
        {total && (
          <div className="flex items-center justify-between gap-4 px-5 py-5 bg-gold-500 text-navy-950">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wide">{total.label}</span>
            <span className="font-serif text-xl sm:text-2xl font-bold">{total.value}</span>
          </div>
        )}
      </div>
      {disclaimer && <p className={`text-xs italic mt-3 leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{disclaimer}</p>}
    </div>
  )
}

export function SubHero({ badge, title, text, primaryCta, primaryHref = APPLY_URL, secondaryCta, secondaryHref = CTA_BUTTON_URL, image }) {
  return (
    <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {badge && <span className="gold-label">{badge}</span>}
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">{title}</h1>
        <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
        {Array.isArray(text) ? text.map((p, i) => (
          <p key={i} className="text-gray-300 text-lg mb-4 last:mb-10">{p}</p>
        )) : <p className="text-gray-300 text-lg mb-10">{text}</p>}
        <div className="flex flex-wrap justify-center gap-4">
          {primaryCta && <ExternalOrInternal href={primaryHref} className="btn-primary">{primaryCta}</ExternalOrInternal>}
          {secondaryCta && <ExternalOrInternal href={secondaryHref} className="btn-outline">{secondaryCta}</ExternalOrInternal>}
        </div>
      </motion.div>
    </section>
  )
}

const bgMap = { white: 'bg-white', beige: 'bg-[#F8F5F0]', grey: 'bg-gray-50', lightgrey: 'bg-[#F5F5F5]', navy: 'bg-navy-950 text-white' }

export function TextBlock({ bg = 'white', label, title, text, linkText, linkHref, callout, flow, figures, closing }) {
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
          {title && <h2 className={`font-serif text-2xl md:text-3xl font-bold mb-6 ${bg === 'navy' ? 'text-white' : 'text-navy-900'}`}>{title}</h2>}
          {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => (
            <p key={i} className={`leading-relaxed mb-4 ${bg === 'navy' ? 'text-gray-300' : 'text-gray-600'}`}>
              <RichText text={p} />{i === 0 && linkText && linkHref && (
                <> <ExternalOrInternal href={linkHref} className="text-gold-600 font-semibold hover:text-gold-700 underline">{linkText}</ExternalOrInternal></>
              )}
            </p>
          ))}
          {(Array.isArray(text) ? text : [text]).filter(Boolean).length === 0 && linkText && linkHref && (
            <ExternalOrInternal href={linkHref} className="inline-flex items-center gap-2 text-gold-600 font-semibold hover:text-gold-700">{linkText} <ArrowRight /></ExternalOrInternal>
          )}
          {flow && <FlowSteps steps={flow} dark={bg === 'navy'} />}
          {figures && <FigureRows {...figures} dark={bg === 'navy'} />}
          {callout && (
            <div className={`mt-6 rounded-xl border-l-4 border-gold-500 p-5 ${bg === 'navy' ? 'bg-white/5' : 'bg-gold-500/5'}`}>
              <p className={`text-sm leading-relaxed font-medium ${bg === 'navy' ? 'text-gray-200' : 'text-navy-800'}`}>{callout}</p>
            </div>
          )}
          {closing && <p className={`font-bold mt-6 ${bg === 'navy' ? 'text-white' : 'text-navy-900'}`}><RichText text={closing} /></p>}
        </motion.div>
      </div>
    </section>
  )
}

export function CardGrid({ bg = 'white', label, title, text, cards, cols = 3, cta, closing }) {
  const colClass = cols === 2 ? 'sm:grid-cols-2' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 6 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || text) && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-center mb-12">
            {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
            {title && <h2 className={`font-serif text-2xl md:text-3xl font-bold mb-4 ${bg === 'navy' ? 'text-white' : 'text-navy-900'}`}>{title}</h2>}
            <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
            {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => (
              <p key={i} className={`max-w-3xl mx-auto mb-3 last:mb-0 ${bg === 'navy' ? 'text-gray-300' : 'text-gray-600'}`}>{p}</p>
            ))}
          </motion.div>
        )}
        <div className={`grid grid-cols-1 ${colClass} gap-5`}>
          {cards.map((c, i) => (
            <motion.div key={c.title}
              initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: (i % 6) * 0.06 }}
              className={`flex flex-col rounded-2xl p-6 border transition-all duration-300 ${bg === 'navy' ? 'bg-white/5 border-white/10 hover:border-gold-500/40' : 'bg-gray-50 border-gray-200 hover:border-gold-500/40 hover:shadow-lg'}`}>
              {c.icon && <div className="text-2xl mb-3 leading-none">{c.icon}</div>}
              <h3 className={`font-semibold mb-2 text-[15px] ${bg === 'navy' ? 'text-white' : 'text-navy-900'}`}>{c.title}</h3>
              {(Array.isArray(c.desc) ? c.desc : [c.desc]).filter(Boolean).map((d, di) => (
                <p key={di} className={`text-sm leading-relaxed mb-2 last:mb-0 ${bg === 'navy' ? 'text-gray-400' : 'text-gray-600'}`}><RichText text={d} /></p>
              ))}
              {c.to && (
                <ExternalOrInternal href={c.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm mt-auto pt-3">
                  {c.linkText || 'Learn More'} <ArrowRight />
                </ExternalOrInternal>
              )}
            </motion.div>
          ))}
        </div>
        {closing && (
          <div className="max-w-3xl mx-auto mt-10 space-y-3">
            {(Array.isArray(closing) ? closing : [closing]).map((cl, ci) => (
              <p key={ci} className={`text-center ${ci === 0 ? 'font-bold' : ''} ${bg === 'navy' ? (ci === 0 ? 'text-white' : 'text-gray-300') : (ci === 0 ? 'text-navy-900' : 'text-gray-600')}`}><RichText text={cl} /></p>
            ))}
          </div>
        )}
        {cta && (
          <div className="text-center mt-10">
            <ExternalOrInternal href={cta.href} className="btn-primary inline-block">{cta.label}</ExternalOrInternal>
          </div>
        )}
      </div>
    </section>
  )
}

export function StepTimeline({ bg = 'white', label, title, text, steps, cta, closing }) {
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-12">
          {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
          {title && <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
          {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => <p key={i} className="text-gray-600 max-w-2xl mx-auto mb-3 last:mb-0">{p}</p>)}
        </motion.div>
        <div className="space-y-4">
          {steps.map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4 bg-gray-50 border border-gray-200 rounded-xl p-5">
              <span className="font-serif text-xl font-bold text-gold-500 flex-shrink-0 w-10">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-semibold text-navy-900 mb-1">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        {closing && (
          <p className={`text-center font-bold max-w-3xl mx-auto mt-10 ${bg === 'navy' ? 'text-white' : 'text-navy-900'}`}>{closing}</p>
        )}
        {cta && (
          <div className="text-center mt-10">
            <ExternalOrInternal href={cta.href} className="btn-primary inline-block">{cta.label}</ExternalOrInternal>
          </div>
        )}
      </div>
    </section>
  )
}

export function CompareTable({ bg = 'white', title, text, columns, rows, note, closing, cta }) {
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          {title && <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-3 text-center">{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
          {text && <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">{text}</p>}
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  {columns.map(c => <th key={c} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
                    {r.map((cell, j) => <td key={j} className="px-4 py-3 text-gray-700 border-t border-gray-100">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {note && <p className="text-gray-600 mt-6 leading-relaxed"><RichText text={note} /></p>}
          {closing && <p className="text-navy-900 font-bold text-center mt-8"><RichText text={closing} /></p>}
          {cta && (
            <div className="text-center mt-8">
              {cta.text && <p className="text-gray-600 mb-4">{cta.text}</p>}
              <ExternalOrInternal href={cta.href} className="btn-primary inline-block">{cta.label}</ExternalOrInternal>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export function ChecklistTwoCol({ bg = 'white', title, text, colA, colB, note, closing }) {
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          {title && <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
          {text && <p className="text-gray-600 max-w-2xl mx-auto">{text}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[colA, colB].filter(Boolean).map((col, ci) => (
            <div key={ci}>
              {col.heading && <h3 className="font-semibold text-navy-900 mb-4">{col.heading}</h3>}
              <ul className="space-y-3">
                {col.items.map(item => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                    <span className="w-5 h-5 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0 mt-0.5"><CheckIcon /></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {note && <p className="text-gray-500 text-sm mt-8 italic">{note}</p>}
        {closing && <p className="text-navy-900 font-bold text-center mt-10">{closing}</p>}
      </div>
    </section>
  )
}

export function BulletList({ bg = 'white', title, text, items, closing }) {
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4 text-center">{title}</h2>}
        <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-6" />
        {text && <p className="text-gray-600 mb-6 text-center max-w-2xl mx-auto">{text}</p>}
        <ul className="space-y-3 max-w-xl mx-auto">
          {items.map(item => (
            <li key={item} className="flex items-start gap-3 text-gray-700 text-sm bg-gray-50 border border-gray-200 rounded-lg p-4">
              <span className="w-5 h-5 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0 mt-0.5"><CheckIcon /></span>
              {item}
            </li>
          ))}
        </ul>
        {closing && <p className="text-navy-900 font-semibold text-center mt-8">{closing}</p>}
      </div>
    </section>
  )
}

export function FlowDiagram({ bg = 'white', label, title, text, steps, closing }) {
  const dark = bg === 'navy'
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
        {title && <h2 className={`font-serif text-2xl md:text-3xl font-bold mb-4 ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h2>}
        {title && <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />}
        {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => <p key={i} className={`max-w-2xl mx-auto mb-3 ${dark ? 'text-gray-300' : 'text-gray-600'}`}><RichText text={p} /></p>)}
        <FlowSteps steps={steps} dark={dark} />
        {closing && <p className={`font-bold ${dark ? 'text-white' : 'text-navy-900'}`}><RichText text={closing} /></p>}
      </div>
    </section>
  )
}

export function NumberIllustration({ bg = 'white', label, title, text, rows, total, disclaimer, closing }) {
  const dark = bg === 'navy'
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
        {title && <h2 className={`font-serif text-2xl md:text-3xl font-bold mb-4 text-center ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h2>}
        {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => <p key={i} className={`text-center mb-3 ${dark ? 'text-gray-300' : 'text-gray-600'}`}><RichText text={p} /></p>)}
        <FigureRows rows={rows} total={total} disclaimer={disclaimer} dark={dark} />
        {closing && <p className={`font-bold text-center ${dark ? 'text-white' : 'text-navy-900'}`}><RichText text={closing} /></p>}
      </div>
    </section>
  )
}

// N columns of lists. columns: [{ heading, items: string[], tone?: 'good'|'warn'|'alt' }]
export function ColumnsBlock({ bg = 'white', label, title, text, columns = [], closing }) {
  const dark = bg === 'navy'
  const toneClass = { good: 'border-t-emerald-500', warn: 'border-t-amber-500', alt: 'border-t-sky-600' }
  const gridClass = columns.length === 2 ? 'md:grid-cols-2' : columns.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
          {title && <h2 className={`font-serif text-2xl md:text-3xl font-bold mb-4 ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-4" />
          {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => <p key={i} className={`max-w-3xl mx-auto mb-3 last:mb-0 ${dark ? 'text-gray-300' : 'text-gray-600'}`}><RichText text={p} /></p>)}
        </div>
        <div className={`grid grid-cols-1 ${gridClass} gap-5`}>
          {columns.map((col, ci) => (
            <motion.div key={ci} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: ci * 0.08 }}
              className={`rounded-2xl p-6 border border-t-4 ${toneClass[col.tone] || 'border-t-gold-500'} ${dark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`}>
              {col.heading && <h3 className={`font-semibold mb-4 ${dark ? 'text-white' : 'text-navy-900'}`}>{col.heading}</h3>}
              <ul className="space-y-3">
                {col.items.map(item => (
                  <li key={item} className={`flex items-start gap-3 text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        {closing && <p className={`text-center font-bold max-w-3xl mx-auto mt-10 ${dark ? 'text-white' : 'text-navy-900'}`}><RichText text={closing} /></p>}
      </div>
    </section>
  )
}

function FaqRow({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-200 py-5">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left gap-4">
        <span className="font-semibold text-navy-900 text-[15px]">{q}</span>
        <span className="text-gold-600 flex-shrink-0"><PlusIcon open={open} /></span>
      </button>
      {open && <div className="text-gray-600 text-sm leading-relaxed mt-3 pr-8 space-y-2">
        {a.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
      </div>}
    </div>
  )
}

export function FaqSection({ bg = 'beige', title = 'Frequently Asked Questions', items }) {
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-10 text-center">{title}</h2>
        <div>
          {items.map((f, i) => <FaqRow key={i} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  )
}

export function ContinueJourney({
  secondTo = '/home-financing',
  secondIcon = '🏠',
  secondTitle = 'Explore Home Financing',
  secondText = 'See all our mortgage solutions in one place.',
  text = 'Whether you want to learn more or explore other solutions, we\'ve created resources to help you take the next step.',
} = {}) {
  return (
    <section className="py-20 bg-[#F8F5F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">Continue Your Financial Journey</h2>
          <p className="text-gray-600 max-w-xl mx-auto">{text}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Link to="/learning-centre" className="flex items-center gap-4 bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300">
            <span className="text-2xl">📚</span>
            <div>
              <p className="font-semibold text-navy-900">Continue Learning</p>
              <p className="text-gray-600 text-sm">Explore guides, calculators, and financial insights.</p>
            </div>
          </Link>
          <Link to={secondTo} className="flex items-center gap-4 bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300">
            <span className="text-2xl">{secondIcon}</span>
            <div>
              <p className="font-semibold text-navy-900">{secondTitle}</p>
              <p className="text-gray-600 text-sm">{secondText}</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}

export function SubFinalCta({ title, text, contact = false, primaryLabel = 'Book a Mortgage Consultation', primaryHref = CTA_BUTTON_URL, secondaryLabel = 'Start My Mortgage Application', secondaryHref = APPLY_URL }) {
  return (
    <section className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gold-500/6 blur-[100px] rounded-full pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
        <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
        <div className="max-w-2xl mx-auto mb-10">
          {(Array.isArray(text) ? text : [text]).filter(Boolean).map((p, i) => (
            <p key={i} className="text-gray-300 text-lg mb-3 last:mb-0">{p}</p>
          ))}
        </div>
        <div className="flex flex-wrap lg:flex-nowrap justify-center gap-4">
          <ExternalOrInternal href={primaryHref} className="btn-primary">{primaryLabel}</ExternalOrInternal>
          {contact ? (
            <>
              <a href="tel:8732882055" className="inline-flex items-center justify-center gap-3 border-2 border-gold-500 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 font-bold px-8 py-3 rounded-lg transition-all duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/></svg>
                (873) 288-2055
              </a>
              <a href="https://wa.me/18732882055" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-8 py-3 rounded-lg transition-all duration-300">WhatsApp</a>
            </>
          ) : (
            <ExternalOrInternal href={secondaryHref} className="btn-outline">{secondaryLabel}</ExternalOrInternal>
          )}
        </div>
      </motion.div>
    </section>
  )
}

export { CTA_BUTTON_URL, APPLY_URL }

// Site-wide rule: content sections alternate white / beige. Navy sections keep their colour.
export function withAlternatingBg(sections) {
  let n = 0
  return sections.map(s => {
    if (s.type === 'hero' || s.props?.bg === 'navy') return s
    const bg = n++ % 2 === 0 ? 'white' : 'beige'
    return { ...s, props: { ...s.props, bg } }
  })
}

// One content section holding several sub-parts (sub-headings, paragraphs, lists, tables, cards, callouts) in source order.
// parts: [{ heading, text, items, itemStyle: 'check'|'chips'|'dot', table: {columns, rows}, cards: [{title, text, items}], cols, figures, note, callout, link: {label, href} }]
function asArr(v) { return (Array.isArray(v) ? v : [v]).filter(Boolean) }
function RichItems({ items, style = 'check', dark }) {
  if (style === 'chips') return (
    <ul className="flex flex-wrap justify-center gap-3 my-5">
      {items.map(it => <li key={it} className={`flex items-center gap-2 text-sm font-medium rounded-full px-4 py-2 border ${dark ? 'border-white/15 text-gray-200' : 'bg-white border-gray-200 text-navy-900'}`}><span className="text-gold-600"><CheckIcon /></span>{it}</li>)}
    </ul>
  )
  return (
    <ul className="space-y-2.5 my-4">
      {items.map(it => (
        <li key={it} className={`flex items-start gap-3 text-[15px] ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
          {style === 'dot'
            ? <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0 mt-2.5" />
            : <span className="w-5 h-5 bg-gold-500/15 rounded-full flex items-center justify-center text-gold-600 flex-shrink-0 mt-0.5"><CheckIcon /></span>}
          <span><RichText text={it} /></span>
        </li>
      ))}
    </ul>
  )
}
function RichTable({ columns, rows, dark }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 my-5 bg-white">
      <table className="w-full text-sm">
        <thead><tr className="bg-navy-900 text-white">{columns.map(c => <th key={c} className="px-4 py-3 text-left font-semibold">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>{r.map((cell, j) => <td key={j} className={`px-4 py-3 border-t border-gray-100 ${dark ? 'text-gray-700' : 'text-gray-700'} ${j === 0 ? 'font-medium text-navy-900' : ''}`}>{cell}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  )
}
function RichPart({ p, dark }) {
  const para = dark ? 'text-gray-300' : 'text-gray-600'
  const colClass = p.cols === 3 ? 'md:grid-cols-3' : p.cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : p.cols === 1 ? '' : 'md:grid-cols-2'
  return (
    <div className="mt-10 first:mt-0">
      {p.heading && <h3 className={`font-serif text-xl md:text-2xl font-bold mb-4 ${dark ? 'text-white' : 'text-navy-900'}`}>{p.heading}</h3>}
      {asArr(p.text).map((t, i) => <p key={i} className={`leading-relaxed mb-3 ${para}`}><RichText text={t} /></p>)}
      {p.items && <RichItems items={p.items} style={p.itemStyle} dark={dark} />}
      {p.table && <RichTable {...p.table} dark={dark} />}
      {p.figures && <FigureRows {...p.figures} dark={dark} />}
      {p.cards && (
        <div className={`grid grid-cols-1 ${colClass} gap-5 my-5`}>
          {p.cards.map(c => (
            <div key={c.title} className={`rounded-2xl p-6 border border-t-4 border-t-gold-500 ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
              {c.title && <h4 className={`font-semibold mb-3 ${dark ? 'text-white' : 'text-navy-900'}`}>{c.title}</h4>}
              {asArr(c.text).map((t, i) => <p key={i} className={`text-sm leading-relaxed mb-2 ${para}`}><RichText text={t} /></p>)}
              {c.items && <RichItems items={c.items} style={c.itemStyle || 'dot'} dark={dark} />}
              {c.table && <RichTable {...c.table} dark={dark} />}
              {asArr(c.after).map((t, i) => <p key={i} className={`text-sm leading-relaxed mt-2 ${para}`}><RichText text={t} /></p>)}
            </div>
          ))}
        </div>
      )}
      {asArr(p.after).map((t, i) => <p key={i} className={`leading-relaxed mb-3 ${para}`}><RichText text={t} /></p>)}
      {p.callout && (
        <div className={`mt-4 rounded-xl border-l-4 border-gold-500 p-5 ${dark ? 'bg-white/5' : 'bg-gold-500/5'}`}>
          {asArr(p.callout).map((t, i) => <p key={i} className={`text-sm leading-relaxed ${i ? 'mt-2' : 'font-semibold'} ${dark ? 'text-gray-200' : 'text-navy-800'}`}><RichText text={t} /></p>)}
        </div>
      )}
      {p.note && <p className={`text-xs italic text-center mt-3 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{p.note}</p>}
      {p.link && <ExternalOrInternal href={p.link.href} className="inline-flex items-center gap-2 text-gold-600 font-semibold hover:text-gold-700 mt-2">{p.link.label} <ArrowRight /></ExternalOrInternal>}
    </div>
  )
}
// closing: bottom text — first line bold, rest regular. cta: {label, href} primary button.
export function RichSection({ bg = 'white', label, title, text, parts = [], closing, cta }) {
  const dark = bg === 'navy'
  return (
    <section className={`py-20 ${bgMap[bg]} relative overflow-hidden`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-10">
          {label && <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">{label}</span>}
          {title && <h2 className={`font-serif text-2xl md:text-3xl font-bold mb-4 ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h2>}
          <div className="w-14 h-0.5 bg-gold-500 mx-auto mb-5" />
          {asArr(text).map((t, i) => <p key={i} className={`max-w-3xl mx-auto mb-3 last:mb-0 leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}><RichText text={t} /></p>)}
        </motion.div>
        {parts.map((p, i) => <RichPart key={i} p={p} dark={dark} />)}
        {closing && (
          <div className="max-w-3xl mx-auto mt-10 text-center space-y-2">
            {asArr(closing).map((t, i) => <p key={i} className={i === 0 ? `font-bold ${dark ? 'text-white' : 'text-navy-900'}` : (dark ? 'text-gray-300' : 'text-gray-600')}><RichText text={t} /></p>)}
          </div>
        )}
        {cta && <div className="flex flex-wrap justify-center gap-4 mt-8">{asArr(cta).map(c => <ExternalOrInternal key={c.href + c.label} href={c.href} className="btn-primary inline-block">{c.label}</ExternalOrInternal>)}</div>}
      </div>
    </section>
  )
}
