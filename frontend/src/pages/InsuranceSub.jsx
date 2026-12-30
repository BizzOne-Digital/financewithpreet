import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import Layout from '../components/common/Layout'
import { SubHero, TextBlock, CardGrid, StepTimeline, CompareTable, ChecklistTwoCol, BulletList, FaqSection, ContinueJourney, SubFinalCta, withAlternatingBg, RichSection } from '../components/subpage/Blocks'
import { insurancePages } from '../data/insurance'

const BOOK_URL = 'https://meet.zoho.ca/preet/financial-protection-review'

const renderers = {
  hero: SubHero, text: TextBlock, cards: CardGrid, steps: StepTimeline,
  table: CompareTable, checklist: ChecklistTwoCol, bullets: BulletList, faq: FaqSection,
  rich: RichSection,
}

export default function InsuranceSub({ slug }) {
  const page = insurancePages[slug]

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

  if (!page) return <Navigate to="/financial-protection" replace />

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
      <ContinueJourney
        secondTo="/financial-protection" secondIcon="🛡️"
        secondTitle="Explore Financial Protection" secondText="See all our insurance solutions in one place."
      />
      <SubFinalCta
        primaryLabel="Book a Protection Review" primaryHref={BOOK_URL}
        secondaryLabel="Explore Financial Protection" secondaryHref="/financial-protection"
        {...page.finalCta}
      />
    </Layout>
  )
}
