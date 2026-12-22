import { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Layout from '../components/common/Layout'
import API from '../utils/api'
import { ArticleCard, ArrowRight, CONSULT_URL, formatDate, readingTimeOf, resolveCategory } from './LearningArticles'

const RESOURCES = {
  'Home Financing': { text: 'Explore mortgage resources covering home buying, mortgage qualification, mortgage renewals and refinancing.', cta: 'Explore Mortgage Resources', href: '/learning-centre/home-financing-resources' },
  'Wealth Planning': { text: 'Explore resources covering registered accounts, investment planning, education savings and retirement planning.', cta: 'Explore Wealth Planning Resources', href: '/learning-centre/wealth-planning-resources' },
  'Financial Protection': { text: 'Explore resources covering life insurance, critical illness, disability and other insurance solutions.', cta: 'Explore Financial Protection Resources', href: '/learning-centre/financial-protection-resources' },
}

const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function useArticleMeta(article) {
  useEffect(() => {
    if (!article) return
    const prevTitle = document.title
    let meta = document.querySelector('meta[name="description"]')
    const created = !meta
    if (created) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta) }
    const prevDesc = meta.getAttribute('content')
    document.title = article.seoTitle || article.title
    meta.setAttribute('content', article.seoDescription || article.excerpt || '')

    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = `${window.location.origin}/learning-centre/articles/${article.slug}`
    document.head.appendChild(canonical)

    const ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.text = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: article.title, description: article.seoDescription || article.excerpt,
      image: article.image || undefined,
      author: { '@type': 'Person', name: article.author || 'Preet Kamal Singh' },
      datePublished: article.date || article.createdAt, dateModified: article.updatedDate || article.date || article.createdAt,
      mainEntityOfPage: canonical.href,
    })
    document.head.appendChild(ld)
    return () => {
      document.title = prevTitle
      if (created) meta.remove(); else if (prevDesc != null) meta.setAttribute('content', prevDesc)
      canonical.remove(); ld.remove()
    }
  }, [article])
}

export default function ArticleDetail() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [related, setRelated] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    setStatus('loading'); setRelated([]); window.scrollTo(0, 0)
    API.get(`/blogs/${slug}`).then(r => { setArticle(r.data); setStatus('ok') }).catch(() => setStatus('error'))
  }, [slug])

  useEffect(() => {
    if (!article) return
    const slugs = (article.relatedArticles || []).filter(s => typeof s === 'string' && s !== article.slug).slice(0, 3)
    const fill = (have) => {
      if (have.length >= 3 || !article.category) return setRelated(have.slice(0, 3))
      API.get('/blogs', { params: { category: article.category } }).then(r => {
        const extra = (r.data || []).filter(b => b.slug !== article.slug && !have.some(h => h.slug === b.slug))
        setRelated([...have, ...extra].slice(0, 3))
      }).catch(() => setRelated(have))
    }
    Promise.all(slugs.map(s => API.get(`/blogs/${s}`).then(r => r.data).catch(() => null)))
      .then(list => fill(list.filter(Boolean)))
  }, [article])

  useArticleMeta(article)

  // Add ids to h2/h3 and build table of contents
  const { html, toc } = useMemo(() => {
    if (!article?.content) return { html: '', toc: [] }
    const doc = new DOMParser().parseFromString(article.content, 'text/html')
    const items = []; const used = {}
    doc.body.querySelectorAll('h2, h3').forEach(h => {
      let id = h.id || slugify(h.textContent || '') || 'section'
      if (used[id]) id = `${id}-${++used[id]}`; else used[id] = 1
      h.id = id
      items.push({ id, text: h.textContent, level: h.tagName === 'H3' ? 3 : 2 })
    })
    doc.body.querySelectorAll('table').forEach(t => {
      if (t.parentElement?.classList.contains('table-wrap')) return
      const w = doc.createElement('div'); w.className = 'table-wrap'
      t.parentNode.insertBefore(w, t); w.appendChild(t)
    })
    doc.body.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer' })
    return { html: doc.body.innerHTML, toc: items }
  }, [article])

  if (status === 'loading') return <Layout><div className="min-h-screen flex items-center justify-center bg-white"><div className="w-10 h-10 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div></Layout>
  if (status === 'error' || !article) return (
    <Layout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 pt-32 text-center">
        <h1 className="font-serif text-3xl font-bold text-navy-900 mb-4">Article Not Found</h1>
        <Link to="/learning-centre/articles" className="btn-primary">View All Articles &amp; Insights</Link>
      </div>
    </Layout>
  )

  const cat = resolveCategory(article.category)
  const resource = RESOURCES[cat?.label]
  const rt = readingTimeOf(article)
  const published = formatDate(article.date || article.createdAt)
  const updated = formatDate(article.updatedDate)
  const shareUrl = encodeURIComponent(`${window.location.origin}/learning-centre/articles/${article.slug}`)
  const shareTitle = encodeURIComponent(article.title)
  const author = article.author || 'Preet Kamal Singh'

  const Toc = toc.length >= 3 && (
    <div className="bg-[#F8F5F0] rounded-2xl p-6 border border-gray-200">
      <h2 className="font-serif text-lg font-bold text-navy-900 mb-4">Table of Contents</h2>
      <ul className="space-y-2 text-sm">
        {toc.map(t => (
          <li key={t.id} className={t.level === 3 ? 'pl-4' : ''}>
            <a href={`#${t.id}`} onClick={e => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' }) }}
              className="text-navy-800 hover:text-gold-600 transition-colors">{t.text}</a>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <Layout>
      <style>{ARTICLE_CSS}</style>
      {/* Header */}
      <section className="bg-navy-950 text-white pt-36 pb-16 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-8 flex flex-wrap gap-2">
            <Link to="/" className="hover:text-gold-400">Home</Link><span>→</span>
            <Link to="/learning-centre" className="hover:text-gold-400">Learning Centre</Link><span>→</span>
            <Link to="/learning-centre/articles" className="hover:text-gold-400">Articles &amp; Insights</Link><span>→</span>
            <span className="text-gray-200" aria-current="page">{article.title}</span>
          </nav>
          {article.category && (
            <Link to={cat ? `/learning-centre/articles?category=${cat.slug}` : '/learning-centre/articles'} className="text-gold-400 text-xs font-semibold uppercase tracking-widest">{article.category}</Link>
          )}
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight">{article.title}</h1>
          {article.excerpt && <p className="text-gray-300 text-lg leading-relaxed mb-8">{article.excerpt}</p>}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-300 border-t border-white/10 pt-6">
            <span><span className="text-gray-400">Written by:</span> {author}</span>
            {published && <span><span className="text-gray-400">Published:</span> {published}</span>}
            {updated && updated !== published && <span><span className="text-gray-400">Last Updated:</span> {updated}</span>}
            {rt && <span><span className="text-gray-400">Reading Time:</span> {rt} min read</span>}
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-5 text-sm">
            <span className="text-gray-400">Share:</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-white/20 hover:border-gold-500 hover:text-gold-400">Facebook</a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-white/20 hover:border-gold-500 hover:text-gold-400">LinkedIn</a>
            <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-white/20 hover:border-gold-500 hover:text-gold-400">X</a>
            <a href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-white/20 hover:border-gold-500 hover:text-gold-400">WhatsApp</a>
            <a href={`mailto:?subject=${shareTitle}&body=${shareUrl}`} className="px-3 py-1 rounded-full border border-white/20 hover:border-gold-500 hover:text-gold-400">Email</a>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-10 gap-12">
          {/* Main column 70% */}
          <div className="lg:col-span-7 min-w-0">
            {article.image && (
              <div className="aspect-video rounded-2xl overflow-hidden mb-10 bg-gray-100">
                <img src={article.image} alt={article.imageAlt || article.title} className="w-full h-full object-cover" />
              </div>
            )}
            {Toc && <div className="lg:hidden mb-10">{Toc}</div>}
            <article className="article-content" dangerouslySetInnerHTML={{ __html: html }} />

            {/* Author */}
            <div className="mt-14 bg-[#F8F5F0] rounded-2xl p-8 border border-gray-200 flex flex-col sm:flex-row gap-6 items-start">
              <img src="/preet.png" alt={author} className="w-24 h-24 rounded-full object-cover object-top border-2 border-gold-500 shrink-0" />
              <div>
                <span className="text-gold-600 text-xs font-semibold uppercase tracking-widest">About the Author</span>
                <h3 className="font-serif text-xl font-bold text-navy-900 mt-1 mb-3">{author}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">Preet Kamal Singh is a financial services professional focused on helping Canadians better understand mortgages, investments and insurance.</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">Through Finance With Preet, he shares practical financial education to help individuals and families make informed financial decisions.</p>
                <Link to="/about" className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2 hover:text-gold-700">Learn More About Preet <ArrowRight /></Link>
              </div>
            </div>
          </div>

          {/* Sidebar 30% */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 space-y-6">
              {Toc && <div className="hidden lg:block">{Toc}</div>}
              {resource && (
                <div className="rounded-2xl p-6 border border-gray-200 border-t-4 border-t-gold-500">
                  <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">Explore More Financial Resources</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{resource.text}</p>
                  <Link to={resource.href} className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">{resource.cta} <ArrowRight /></Link>
                </div>
              )}
              {article.relatedService && (
                <div className="rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">Related Service</h3>
                  <Link to={article.relatedService} className="text-gold-600 font-semibold text-sm inline-flex items-center gap-2">Learn More About This Service <ArrowRight /></Link>
                </div>
              )}
              <div className="rounded-2xl p-6 bg-navy-950 text-white">
                <h3 className="font-serif text-lg font-bold mb-2">Have Questions About Your Financial Situation?</h3>
                <p className="text-gray-300 text-sm mb-4">Connect with Finance With Preet to discuss your mortgage, wealth planning or financial protection needs.</p>
                <a href={CONSULT_URL} target="_blank" rel="noreferrer" className="btn-primary text-sm">Book a Consultation</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-20 bg-[#F8F5F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-3">Continue Learning</h2>
              <p className="text-gray-600">Explore more educational articles related to this topic.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [&_a]:bg-white">
              {related.map(b => <ArticleCard key={b._id || b.slug} b={b} />)}
            </div>
            <div className="text-center mt-10">
              <Link to="/learning-centre/articles" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-navy-900 text-navy-900 font-semibold hover:bg-navy-900 hover:text-white transition-colors">View All Articles &amp; Insights <ArrowRight /></Link>
            </div>
          </div>
        </section>
      )}

      {/* Related Resources */}
      {resource && (
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-3">Explore More Financial Resources</h2>
            <p className="text-gray-600 mb-8">Continue learning through our dedicated resource centres.</p>
            <div className="rounded-2xl p-8 bg-[#F8F5F0] border border-gray-200 border-t-4 border-t-gold-500">
              <p className="text-gray-700 mb-6">{resource.text}</p>
              <Link to={resource.href} className="btn-primary">{resource.cta}</Link>
            </div>
          </div>
        </section>
      )}

      {/* Consultation CTA */}
      <section className="py-20 bg-navy-950 text-white relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Have Questions About Your <span className="text-gold-400">Financial Situation?</span></h2>
          <p className="text-gray-300 text-lg mb-4">Understanding financial concepts is a good starting point. Your own circumstances, priorities and financial goals may require a more personalized approach.</p>
          <p className="text-gray-300 text-lg mb-10">Connect with Finance With Preet to discuss your mortgage, wealth planning or financial protection needs.</p>
          <a href={CONSULT_URL} target="_blank" rel="noreferrer" className="btn-primary">Book a Consultation</a>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-sm text-gray-500 leading-relaxed space-y-3">
          <h3 className="font-semibold text-navy-900">Article Disclaimer</h3>
          <p>The information provided in this article is for general educational and informational purposes only. It should not be considered personalized financial, mortgage, investment, insurance, tax or legal advice.</p>
          <p>Financial products and services are subject to eligibility requirements, applicable legislation, approval and product-specific terms and conditions.</p>
        </div>
      </section>
    </Layout>
  )
}

const ARTICLE_CSS = `
.article-content { color:#374151; font-size:1.0625rem; line-height:1.8; max-width:72ch; }
.article-content > * + * { margin-top:1.25em; }
.article-content h2 { font-family:Georgia,'Playfair Display',serif; color:#0f1f3d; font-size:1.75rem; font-weight:700; line-height:1.3; margin-top:2.2em; padding-bottom:.4em; border-bottom:2px solid rgba(201,162,39,.35); scroll-margin-top:7rem; }
.article-content h3 { font-family:Georgia,'Playfair Display',serif; color:#0f1f3d; font-size:1.3rem; font-weight:700; margin-top:1.8em; scroll-margin-top:7rem; }
.article-content h4 { color:#0f1f3d; font-weight:700; margin-top:1.5em; }
.article-content p { margin-bottom:0; }
.article-content a { color:#b8901f; font-weight:600; text-decoration:underline; text-underline-offset:3px; }
.article-content a:hover { color:#0f1f3d; }
.article-content strong { color:#0f1f3d; }
.article-content ul, .article-content ol { padding-left:1.5em; }
.article-content ul { list-style:none; }
.article-content ul > li { position:relative; }
.article-content ul > li::before { content:''; position:absolute; left:-1.1em; top:.72em; width:7px; height:7px; border-radius:50%; background:#c9a227; }
.article-content ol { list-style:decimal; }
.article-content ol > li::marker { color:#b8901f; font-weight:700; }
.article-content li + li { margin-top:.5em; }
.article-content img { max-width:100%; height:auto; border-radius:1rem; }
.article-content blockquote, .article-content .callout, .article-content .note, .article-content .highlight { border-left:4px solid #c9a227; background:rgba(201,162,39,.07); padding:1rem 1.25rem; border-radius:.75rem; color:#1f2d4d; font-style:normal; }
.article-content .table-wrap { overflow-x:auto; border:1px solid #e5e7eb; border-radius:.75rem; }
.article-content table { width:100%; border-collapse:collapse; font-size:.95rem; }
.article-content th { background:#0f1f3d; color:#fff; text-align:left; font-weight:600; padding:.75rem 1rem; }
.article-content td { padding:.75rem 1rem; border-top:1px solid #e5e7eb; vertical-align:top; }
.article-content tr:nth-child(even) td { background:#F8F5F0; }
.article-content hr { border:0; border-top:1px solid #e5e7eb; margin:2.5em 0; }
`
