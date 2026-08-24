import { Navigate } from 'react-router-dom'
import Layout from '../components/common/Layout'
import { SubHero, TextBlock, CardGrid, StepTimeline, CompareTable, ChecklistTwoCol, BulletList, FaqSection, ContinueJourney, SubFinalCta } from '../components/subpage/Blocks'
import { insurancePages } from '../data/insuranceContent'

const renderers = {
  hero: SubHero, text: TextBlock, cards: CardGrid, steps: StepTimeline,
  table: CompareTable, checklist: ChecklistTwoCol, bullets: BulletList, faq: FaqSection,
}

export default function InsuranceSub({ slug }) {
  const page = insurancePages[slug]

  if (!page) return <Navigate to="/financial-protection" replace />

  return (
    <Layout>
      {page.sections.map((s, i) => {
        const Comp = renderers[s.type]
        if (!Comp) return null
        return <Comp key={i} {...s.props} />
      })}
      <ContinueJourney
        secondTo="/financial-protection" secondIcon="🛡️"
        secondTitle="Explore Financial Protection" secondText="See all our insurance solutions in one place."
      />
      <SubFinalCta
        title={page.finalCta.title} text={page.finalCta.text}
        primaryLabel="Book a Protection Review" primaryHref="/booking"
        secondaryLabel="Start My Protection Assessment" secondaryHref="/protection-assessment"
      />
    </Layout>
  )
}
