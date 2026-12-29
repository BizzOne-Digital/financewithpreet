import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import Layout from '../components/common/Layout'
import { SubHero, TextBlock, CardGrid, StepTimeline, CompareTable, ChecklistTwoCol, BulletList, FaqSection, SubFinalCta, withAlternatingBg } from '../components/subpage/Blocks'
import ArticleCards from '../components/learning/ArticleCards'
import TopicCards from '../components/learning/TopicCards'
import { resourcePages } from '../data/learningResources'

const renderers = {
  hero: SubHero, text: TextBlock, cards: CardGrid, steps: StepTimeline,
  table: CompareTable, checklist: ChecklistTwoCol, bullets: BulletList, faq: FaqSection,
  articles: ArticleCards, topics: TopicCards,
}

export default function LearningResources({ topic }) {
  const page = resourcePages[topic]

  useEffect(() => {
    if (!page) return
    const prev = document.title
    document.title = page.metaTitle || prev
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content')
    if (meta && page.metaDescription) meta.setAttribute('content', page.metaDescription)
    return () => {
      document.title = prev
      if (meta && prevDesc != null) meta.setAttribute('content', prevDesc)
    }
  }, [page])

  if (!page) return <Navigate to="/learning-centre" replace />

  const [hero, ...rest] = withAlternatingBg(page.sections)
  const HeroComp = renderers[hero.type]

  return (
    <Layout>
      <HeroComp {...hero.props} />
      <div id="content" className="scroll-mt-24">
        {rest.map((s, i) => {
          const Comp = renderers[s.type]
          if (!Comp) return null
          return <Comp key={i} {...s.props} />
        })}
      </div>
      <SubFinalCta {...page.finalCta} />
      {page.disclaimer && (
        <section className="py-10 bg-gray-50 border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-navy-900 font-semibold text-sm uppercase tracking-widest mb-3">Educational Disclaimer</h2>
            {page.disclaimer.map((p, i) => <p key={i} className="text-gray-500 text-xs leading-relaxed mb-2">{p}</p>)}
          </div>
        </section>
      )}
    </Layout>
  )
}
