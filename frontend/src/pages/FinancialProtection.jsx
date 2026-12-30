import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/common/Layout'
import { useEffect } from 'react'
import { SubFinalCta, CardGrid, StepTimeline, FaqSection } from '../components/subpage/Blocks'

const ArrowRight = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>

const whyMatters = [
  { icon: '❤️', title: 'Protect Your Family', desc: 'Help ensure your loved ones have financial support to maintain their lifestyle and work toward their future goals if you’re no longer there to provide for them.' },
  { icon: '💰', title: 'Protect Your Income', desc: 'Your income powers your family’s everyday life — from mortgage payments and groceries to education and retirement savings.' },
  { icon: '🩺', title: 'Protect Your Lifestyle', desc: 'A serious illness or unexpected event can create financial challenges in addition to emotional ones.' },
  { icon: '🌱', title: 'Protect Your Future', desc: 'Financial planning isn’t just about growing wealth — it’s also about protecting it.' },
]

const solutions = [
  { icon: '❤️', title: 'Life Insurance', tagline: 'Help protect the people who depend on you.',
    desc: ['Life insurance can provide a financial benefit to your beneficiaries if you pass away while your policy is in force and the claim meets the policy requirements.', 'It can help your family manage financial responsibilities such as mortgage payments, outstanding debts, living expenses and future financial goals.'],
    cta: 'Explore Life Insurance', to: '/financial-protection/life-insurance' },
  { icon: '🩺', title: 'Critical Illness Insurance', tagline: 'Prepare financially for a serious health event.',
    desc: ["Critical illness insurance can provide a lump-sum benefit if you are diagnosed with a covered condition and meet the policy's claim requirements.", 'Depending on the policy, the benefit can help with additional expenses, time away from work or other financial priorities.'],
    cta: 'Explore Critical Illness Insurance', to: '/financial-protection/critical-illness-insurance' },
  { icon: '🚑', title: 'Disability Insurance', tagline: 'Protect your ability to earn an income.',
    desc: ['Your income supports many aspects of your financial life.', "Disability insurance can provide income replacement when an illness or injury prevents you from working, subject to the policy's definitions, limitations and eligibility requirements."],
    cta: 'Explore Disability Insurance', to: '/financial-protection/disability-insurance' },
  { icon: '🦷', title: 'Health & Dental Insurance', tagline: 'Support your healthcare and dental needs.',
    desc: ['Private health and dental insurance can help cover eligible expenses that may not be fully covered by provincial healthcare or employer benefits.', 'Explore coverage options for individuals, couples and families.'],
    cta: 'Explore Health & Dental Insurance', to: '/financial-protection/health-dental-insurance' },
  { icon: '🌍', title: 'Super Visa & Visitors Insurance', tagline: "Help prepare for your parents' or grandparents' visit to Canada.",
    desc: ['Planning a longer visit for your parents or grandparents involves more than arranging travel.', 'Understand the insurance considerations associated with Super Visa applications and explore suitable emergency medical coverage options.'],
    cta: 'Explore Super Visa and Visitors Insurance', to: '/financial-protection/visitors-to-canada-super-visa-insurance' },
  { icon: '👶', title: "Children's Insurance", tagline: "Consider financial protection for your child's future.",
    desc: ["Children's insurance can be part of a broader family financial protection strategy.", 'Understand available coverage options, policy features and considerations when exploring insurance for your child.'],
    cta: "Explore Children's Insurance", to: '/financial-protection/children-insurance' },
]

const lifeStages = [
  { icon: '💼', title: 'Starting Your Career', desc: 'Consider how your income supports your financial commitments and whether you have adequate protection against an unexpected illness or disability.' },
  { icon: '👨‍👩‍👧', title: 'Starting a Family', desc: "Review your family's financial responsibilities, existing coverage and the needs of those who depend on you." },
  { icon: '🏡', title: 'Buying a Home', desc: "Consider how your mortgage and household expenses would be managed if an unexpected event affected your family's income." },
  { icon: '🧒', title: 'Raising Children', desc: "Review your family's protection needs and explore whether children's insurance fits into your broader financial plan." },
  { icon: '🌅', title: 'Approaching Retirement', desc: 'Review existing insurance coverage, healthcare considerations and the financial responsibilities you may continue to have.' },
]

const helpSteps = [
  { title: '1. Understand Your Situation', desc: 'We discuss your family, income, financial obligations, existing coverage and priorities.' },
  { title: '2. Identify Protection Needs', desc: 'We consider the financial risks that may affect you and your family.' },
  { title: '3. Explore Available Options', desc: 'We explain relevant insurance products, coverage features, costs and important policy considerations.' },
  { title: '4. Review and Apply', desc: 'If you decide to proceed, we help you understand the application process and the information required by the insurer.' },
  { title: '5. Understand Your Policy', desc: 'We help you understand the policy issued, including its coverage, limitations, exclusions and important conditions.' },
]

const faqs = [
  { q: 'What types of insurance should I consider?', a: 'It depends on your income, family responsibilities, existing coverage, financial obligations and priorities.\n\nLife, critical illness, disability and health insurance address different financial risks. A review of your circumstances can help identify which areas may require attention.' },
  { q: 'Do I need insurance if I already have employer benefits?', a: 'Employer benefits can provide valuable protection, but the amount and type of coverage may be limited.\n\nIt is worth understanding what your employer plan includes, what happens if you change employers and whether additional personal coverage may be appropriate.' },
  { q: 'How much insurance coverage do I need?', a: 'There is no single amount that works for everyone.\n\nCoverage considerations may include income replacement, mortgage balances, debts, household expenses, dependants and existing financial resources.' },
  { q: 'Can I have more than one type of insurance?', a: 'Yes. Different insurance products address different financial risks.\n\nFor example, life insurance, critical illness insurance and disability insurance can serve complementary purposes.' },
  { q: 'Does insurance cover every illness or medical condition?', a: 'No. Coverage depends on the specific policy wording, definitions, exclusions, limitations and eligibility requirements.\n\nIt is important to understand these details before applying.' },
  { q: 'Can my insurance needs change over time?', a: 'Yes. Changes in income, family circumstances, homeownership, debt and retirement plans may affect your protection needs.\n\nReviewing your coverage periodically can help you determine whether it continues to meet your circumstances.' },
  { q: 'How do I get started?', a: 'You can book a consultation with Finance With Preet to discuss your circumstances, understand your options and determine the next steps.' },
]

const META_TITLE = 'Financial Protection Canada | Insurance Solutions for Your Family'
const META_DESC = "Explore life, critical illness, disability, health and dental, visitors and children's insurance. Find financial protection solutions designed around your family's needs."

export default function FinancialProtection() {
  useEffect(() => {
    const prev = document.title
    document.title = META_TITLE
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content')
    if (meta) meta.setAttribute('content', META_DESC)
    return () => {
      document.title = prev
      if (meta && prevDesc != null) meta.setAttribute('content', prevDesc)
    }
  }, [])

  return (
    <Layout>
      {/* Section 1 — Hero */}
      <section className="relative bg-navy-950 text-white pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?w=1600&q=80" alt="Parents and child walking together on the beach"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-950/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="gold-label">Financial Protection</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">Financial Protection for Every Stage of Life</h1>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-300 text-lg mb-10">Protect what matters most with insurance solutions designed to support your family, income, health, and future.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://meet.zoho.ca/preet/financial-protection-review" target="_blank" rel="noreferrer" className="btn-primary">Book a Protection Review</a>
            <a href="#protection-solutions" className="btn-outline">Explore Insurance Solutions</a>
          </div>
        </motion.div>
      </section>

      {/* Section 2 — Why It Matters */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-center mb-14">
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Why Financial Protection Matters</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Because Life Doesn’t Always Go According to Plan</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Protecting your family’s future isn’t about expecting the worst — it’s about preparing for life’s unexpected moments.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMatters.map((w, i) => (
              <motion.div key={w.title}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-gray-50 border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-6 transition-all duration-300">
                <div className="text-2xl mb-3">{w.icon}</div>
                <h3 className="font-semibold text-navy-900 mb-2">{w.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Protection Solutions */}
      <section id="protection-solutions" className="py-24 bg-[#F8F5F0] scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Find the Right Protection for Your Journey</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you are starting a family, purchasing a home, building your career or planning for your children's future, having an appropriate protection strategy can help you prepare for life's uncertainties.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="flex flex-col bg-white border border-gray-200 hover:border-gold-500/40 hover:shadow-lg rounded-2xl p-7 transition-all duration-300">
                <div className="text-2xl mb-3">{s.icon}</div>
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-1">{s.title}</h3>
                <p className="text-gold-600 text-sm font-semibold mb-3">{s.tagline}</p>
                <div className="flex-1 mb-5">
                  {s.desc.map((d, k) => <p key={k} className="text-gray-600 text-sm leading-relaxed mb-2 last:mb-0">{d}</p>)}
                </div>
                <Link to={s.to} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm">{s.cta} <ArrowRight /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Life Stages */}
      <CardGrid bg="white" title="Protection That Evolves With Your Life"
        text="Your insurance needs may change as your responsibilities change." cols={3} cards={lifeStages} />

      {/* Section 5 — How We Help */}
      <StepTimeline bg="beige" title="How Finance With Preet Can Help"
        text="Choosing insurance should begin with understanding your needs, not simply selecting a product. Our approach focuses on helping you understand your financial responsibilities and explore relevant insurance solutions."
        steps={helpSteps} />

      {/* Section 6 — FAQs */}
      <FaqSection bg="white" items={faqs} />

      {/* Section 7 — Continue Your Financial Journey */}
      <CardGrid bg="beige" title="Continue Your Financial Journey"
        text={['Financial protection is one part of your overall financial plan.', 'Explore other areas that may support your long-term goals.']}
        cols={2}
        cards={[
          { icon: '🏡', title: 'Home Financing', desc: 'Explore mortgage solutions for purchasing, renewing or refinancing your home.', to: '/home-financing', linkText: 'Explore Home Financing' },
          { icon: '📈', title: 'Wealth Planning', desc: 'Explore strategies for education savings, wealth building and retirement planning.', to: '/wealth-planning', linkText: 'Explore Wealth Planning' },
        ]} />

      {/* Section 8 — Final CTA */}
      <SubFinalCta
        title="Let’s Talk About Protecting What Matters Most."
        text="The best time to plan for the unexpected is before it happens. Let’s build a protection strategy that gives you confidence today and peace of mind for tomorrow."
        primaryLabel="Book a Protection Review" primaryHref="https://meet.zoho.ca/preet/financial-protection-review"
        contact
      />
    </Layout>
  )
}
