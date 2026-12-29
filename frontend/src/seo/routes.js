// Every public page with its SEO title/description. Used at build time to prerender
// static HTML (scripts/prerender.mjs) and to generate sitemap.xml / llms.txt.
import { pages as homeFinancingPages } from '../data/homeFinancingContent'
import { wealthPages } from '../data/wealthPlanningContent'
import { insurancePages } from '../data/insurance'
import { resourcePages } from '../data/learningResources'

const BRAND = 'Finance With Preet'

const fromData = (page) => {
  const hero = page.sections?.find(s => s.type === 'hero')?.props || {}
  const heroText = Array.isArray(hero.text) ? hero.text[0] : hero.text
  return {
    title: page.metaTitle || `${hero.badge || hero.title} | ${BRAND}`,
    description: page.metaDescription || heroText || '',
    h1: hero.title,
  }
}

const staticRoutes = [
  { path: '/', title: `${BRAND} | Mortgages, Wealth & Insurance in Ottawa & Kanata`, description: 'Finance With Preet — Mortgage Broker & Financial Advisor in Ottawa & Kanata. Helping Canadian families buy homes, build wealth, and protect their future through mortgages, investments and insurance.', group: 'Main', priority: '1.0' },
  { path: '/about', title: `About Preet Kamal Singh | ${BRAND}`, description: 'Meet Preet Kamal Singh, founder of Finance With Preet — helping Canadian families with mortgages, wealth planning and financial protection in Ottawa and Kanata.', group: 'Main' },
  { path: '/home-financing', title: `Home Financing & Mortgages in Canada | ${BRAND}`, description: 'Mortgage solutions for first-time buyers, renewals, refinancing, HELOCs, investment properties, self-employed borrowers and more — with guidance from Finance With Preet.', group: 'Home Financing', priority: '0.9' },
  { path: '/wealth-planning', title: `Wealth Planning Canada | TFSA, RRSP, RESP & FHSA | ${BRAND}`, description: "Build wealth with confidence. Plan for your first home, your child's education, long-term investing and retirement with TFSA, RRSP, RESP and FHSA strategies.", group: 'Wealth Planning', priority: '0.9' },
  { path: '/financial-protection', title: 'Financial Protection Canada | Insurance Solutions for Your Family', description: "Explore life, critical illness, disability, health and dental, visitors and children's insurance. Find financial protection solutions designed around your family's needs.", group: 'Financial Protection', priority: '0.9' },
  { path: '/protection-assessment', title: `Protection Needs Assessment | ${BRAND}`, description: 'Answer a few simple questions to help us understand your protection needs and prepare for a personalized conversation.', group: 'Financial Protection' },
  { path: '/learning-centre', title: 'Learning Centre | Mortgage, Investment & Insurance Resources', description: 'Explore financial education resources from Finance With Preet. Learn about mortgages, investments, insurance and financial planning through helpful articles, guides and calculators.', group: 'Learning Centre', priority: '0.8' },
  { path: '/learning-centre/articles', title: `Financial Planning Articles & Insights Canada | ${BRAND}`, description: 'Practical articles on mortgages, savings, investing, insurance and personal finance for Canadians.', group: 'Learning Centre', priority: '0.8' },
  { path: '/contact', title: `Contact ${BRAND} | Ottawa & Kanata`, description: 'Contact Finance With Preet to discuss mortgages, wealth planning or insurance. Book a consultation, call or message on WhatsApp.', group: 'Main' },
]

export function getRoutes() {
  const routes = [...staticRoutes]
  for (const [slug, page] of Object.entries(homeFinancingPages)) routes.push({ path: `/home-financing/${slug}`, group: 'Home Financing', ...fromData(page) })
  for (const [slug, page] of Object.entries(wealthPages)) routes.push({ path: `/wealth-planning/${slug}`, group: 'Wealth Planning', ...fromData(page) })
  for (const [slug, page] of Object.entries(insurancePages)) routes.push({ path: `/financial-protection/${slug}`, group: 'Financial Protection', ...fromData(page) })
  for (const [topic, page] of Object.entries(resourcePages)) routes.push({ path: `/learning-centre/${topic}-resources`, group: 'Learning Centre', ...fromData(page) })
  return routes
}
