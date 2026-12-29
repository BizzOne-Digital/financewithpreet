import { useParams, Navigate } from 'react-router-dom'
import Layout from '../components/common/Layout'
import { SubHero, TextBlock, CardGrid, StepTimeline, CompareTable, ChecklistTwoCol, BulletList, FaqSection, FlowDiagram, NumberIllustration, ColumnsBlock, ContinueJourney, SubFinalCta, withAlternatingBg } from '../components/subpage/Blocks'
import { pages } from '../data/homeFinancingContent'

const renderers = {
  hero: SubHero,
  text: TextBlock,
  cards: CardGrid,
  steps: StepTimeline,
  table: CompareTable,
  checklist: ChecklistTwoCol,
  bullets: BulletList,
  faq: FaqSection,
  flow: FlowDiagram,
  figures: NumberIllustration,
  columns: ColumnsBlock,
}

export default function HomeFinancingSub() {
  const { slug } = useParams()
  const page = pages[slug]

  if (!page) return <Navigate to="/home-financing" replace />

  return (
    <Layout>
      {withAlternatingBg(page.sections).map((s, i) => {
        const Comp = renderers[s.type]
        if (!Comp) return null
        return <Comp key={i} {...s.props} />
      })}
      <ContinueJourney />
      <SubFinalCta title={page.finalCta.title} text={page.finalCta.text} />
    </Layout>
  )
}
