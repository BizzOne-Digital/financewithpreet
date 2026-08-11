import { useParams, Link } from 'react-router-dom'
import Layout from '../components/common/Layout'

const titles = {
  'first-home-savings': 'First Home Savings',
  'education-planning': 'Education Planning',
  'wealth-building': 'Wealth Building',
  'retirement-planning': 'Retirement Planning',
}

export default function WealthPlanningSub() {
  const { slug } = useParams()
  const title = titles[slug] || 'Wealth Planning'

  return (
    <Layout>
      <section className="pt-40 pb-28 bg-navy-950 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <span className="gold-label">Wealth Planning</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">{title}</h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg mb-10">
            This guide is coming soon. In the meantime, book a free consultation and we'll walk you through {title.toLowerCase()} directly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/booking" className="btn-primary">Book a Free Consultation</Link>
            <Link to="/wealth-planning" className="btn-outline">Back to Wealth Planning</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
