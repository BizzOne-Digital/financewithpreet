import { useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import Layout from '../components/common/Layout'
import { SubHero, TextBlock, CardGrid, StepTimeline, CompareTable, ChecklistTwoCol, BulletList, FaqSection, ContinueJourney, SubFinalCta, withAlternatingBg, RichSection } from '../components/subpage/Blocks'
import { wealthPages } from '../data/wealthPlanningContent'

const BOOK_URL = 'https://meet.zoho.ca/preet/investment-wealth-planning'

const renderers = {
  hero: SubHero, text: TextBlock, cards: CardGrid, steps: StepTimeline,
  table: CompareTable, checklist: ChecklistTwoCol, bullets: BulletList, faq: FaqSection, rich: RichSection,
}

export default function WealthPlanningSub() {
  const { slug = '' } = useParams()
  const page = wealthPages[slug.toLowerCase()]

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

  if (!page) return <Navigate to="/wealth-planning" replace />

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
      {page.journey ? (
        // Page-specific "Continue Your Financial Journey" cards from the client content file
        <CardGrid bg="beige" label="Continue Your Financial Journey" {...page.journey} />
      ) : (
        <ContinueJourney
          secondTo="/wealth-planning" secondIcon="📈"
          secondTitle="Explore Wealth Planning" secondText="See all our wealth planning solutions in one place."
        />
      )}
      <SubFinalCta
        primaryLabel="Book a Wealth Planning Consultation" primaryHref={BOOK_URL}
        secondaryLabel="Explore Wealth Planning" secondaryHref="/wealth-planning"
        {...page.finalCta}
      />
    </Layout>
  )
}
