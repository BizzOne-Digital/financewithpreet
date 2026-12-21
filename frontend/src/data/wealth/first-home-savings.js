const BOOK = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'First Home Savings Canada | FHSA & Home Buying Strategy',
  metaDescription: 'Learn how to save for your first home in Canada using the right savings strategies, including FHSA and TFSA, while preparing for your future home purchase.',
  finalCta: {
    title: 'Let’s Build Your First Home Strategy',
    text: 'Whether you’re just starting to save or already planning your purchase, having a clear strategy can make the journey easier to navigate.',
    primaryLabel: 'Book a Wealth Planning Consultation', primaryHref: BOOK,
    contact: true,
  },
  sections: [
    { type: 'hero', props: {
      badge: 'First Home Savings',
      title: 'Save for Your First Home With a Plan',
      text: 'Buying your first home involves more than saving a down payment. The right strategy can help you understand your savings options, prepare for the costs of buying, and build toward homeownership with greater confidence.',
      primaryCta: 'Plan for My First Home', primaryHref: BOOK,
      secondaryCta: 'Explore First-Time Home Buying', secondaryHref: '/home-financing/first-time-home-buyers',
      image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?w=1400&q=80',
    } },
    { type: 'cards', props: {
      title: 'Your First Home Savings Strategy',
      text: 'Saving for a home can involve several financial tools and decisions. The right approach depends on your timeline, available savings, income, and overall financial situation.',
      cards: [
        { icon: '🏠', title: 'First Home Savings Account', desc: 'The FHSA is designed to help eligible first-time home buyers save toward a qualifying home while offering specific tax advantages.', to: '/wealth-planning/fhsa', linkText: 'Learn About FHSA' },
        { icon: '💰', title: 'Tax-Free Savings Account', desc: 'A TFSA can provide flexibility for saving and investing toward a future home, depending on your contribution room and financial strategy.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA' },
        { icon: '🗺️', title: 'Plan Beyond the Down Payment', desc: 'Your home-buying plan should also consider affordability, closing costs, mortgage qualification, timing and how the purchase fits into your broader financial goals.', to: '/home-financing/buying-a-home', linkText: 'Plan Your Home Purchase' },
      ],
    } },
    { type: 'bullets', props: {
      bg: 'beige', title: 'Your Home Goal Starts With a Number',
      text: 'Before deciding where to save, it helps to understand how much you may actually need. Consider:',
      items: ['Target home price', 'Down payment', 'Closing costs', 'Moving expenses', 'Emergency savings', 'Mortgage affordability', 'Expected purchase timeline'],
    } },
    { type: 'text', props: {
      bg: 'beige', text: [],
      callout: 'A larger down payment isn’t the only measure of preparedness. You also want enough financial flexibility to handle the costs of becoming a homeowner.',
      linkText: 'Check My Mortgage Affordability →', linkHref: BOOK,
    } },
    { type: 'table', props: {
      title: 'Choosing the Right Savings Tools',
      text: 'Different accounts can serve different purposes.',
      columns: ['Option', 'Potential Role'],
      rows: [
        ['FHSA', 'Dedicated first-home savings'],
        ['TFSA', 'Flexible savings and investments'],
        ['Other Savings', 'Short-term cash needs and closing costs'],
      ],
      note: 'The goal isn’t necessarily to choose one account. Depending on your circumstances, more than one savings vehicle may form part of your overall strategy.',
    } },
    { type: 'steps', props: {
      bg: 'grey', label: 'Build Your First Home Plan', title: 'From Saving to Homeownership',
      steps: [
        { title: 'Define Your Goal', desc: 'Determine the type of home you’re targeting and your approximate timeline.' },
        { title: 'Build Your Savings Strategy', desc: 'Consider FHSA, TFSA and other savings based on your circumstances.' },
        { title: 'Prepare for the Purchase', desc: 'Account for down payment, closing costs and ongoing homeownership expenses.' },
        { title: 'Prepare for Your Mortgage', desc: 'Understand affordability and consider getting a mortgage pre-approval before shopping.' },
      ],
      cta: { label: 'Mortgage Pre-Approval', href: '/home-financing/mortgage-pre-approval' },
    } },
    { type: 'cards', props: {
      label: 'What Else Should First-Time Buyers Consider?', title: 'Buying Your First Home Is More Than the Down Payment',
      cols: 4,
      cards: [
        { icon: '📊', title: 'Affordability', desc: 'Understand what monthly housing costs may fit your budget.', to: '/home-financing/mortgage-pre-approval', linkText: 'Mortgage Pre-Approval' },
        { icon: '💳', title: 'Credit & Debt', desc: 'Your existing debts and credit profile can affect mortgage qualification.' },
        { icon: '🧾', title: 'Closing Costs', desc: 'Budget for expenses beyond the down payment.', to: '/home-financing/buying-a-home', linkText: 'Buying a Home' },
        { icon: '🎯', title: 'Long-Term Financial Plan', desc: 'Make sure buying a home doesn’t completely replace your other financial priorities.', to: '/wealth-planning/wealth-building', linkText: 'Wealth Building' },
      ],
    } },
    { type: 'faq', props: {
      title: 'First Home Savings FAQs',
      items: [
        { q: 'What is the best way to save for a first home in Canada?', a: 'The best approach depends on your income, savings timeline, eligibility and financial goals. If you qualify, an FHSA can be an effective starting point because contributions are generally tax-deductible and qualifying withdrawals to buy a first home are tax-free.\n\nA TFSA or regular savings account may also complement your plan. The key is to choose an approach that balances potential growth with having your money available when you need it.' },
        { q: 'What is an FHSA?', a: 'A First Home Savings Account (FHSA) is a registered account designed to help eligible Canadians save for their first qualifying home. Contributions are generally tax-deductible, and qualifying withdrawals used to purchase or build a qualifying home are tax-free.\n\nThe standard contribution limit is $8,000 per year, with a lifetime limit of $40,000. Unused annual participation room can carry forward, subject to CRA rules.' },
        { q: 'Can I use a TFSA to save for a first home?', a: 'Yes. You can use money held in a Tax-Free Savings Account (TFSA) toward your down payment or other home-buying expenses.\n\nInvestment growth and withdrawals are generally tax-free. Unlike an FHSA, TFSA contributions are not tax-deductible, but withdrawals are generally added back to your contribution room in the following calendar year.\n\nA TFSA can complement an FHSA, depending on your savings goals and available contribution room.' },
        { q: 'How much should I save before buying my first home?', a: 'The amount depends on the home price, location, minimum down payment requirements and your financial situation. You should also budget for closing costs, moving expenses, initial maintenance and an emergency reserve.\n\nRather than saving only for the minimum down payment, work toward a complete home-buying budget that considers both upfront and ongoing costs.' },
        { q: 'How much down payment do I need?', a: 'The minimum down payment in Canada depends on the home’s purchase price: $500,000 or less: 5% of the purchase price. More than $500,000 and less than $1.5 million: 5% of the first $500,000 and 10% of the portion above $500,000. $1.5 million or more: 20% of the purchase price.\n\nIf your down payment is less than 20%, mortgage loan insurance is generally required, subject to eligibility and lender requirements. Some borrowers may need a larger down payment depending on their financial circumstances.' },
        { q: 'Should I open an FHSA if I plan to buy a home?', a: 'If you meet the eligibility requirements and expect to buy a qualifying home, opening an FHSA may be worth considering. It can provide tax-deductible contributions and tax-free qualifying withdrawals, making it a useful part of a first-home savings strategy.\n\nHowever, opening an FHSA starts its participation period, and eligibility rules apply. Consider your expected purchase timeline and circumstances before opening one.' },
        { q: 'Should I get mortgage pre-approval before buying a home?', a: 'Getting pre-approved before you start seriously shopping can help you understand your potential borrowing amount, estimate mortgage payments and, depending on the lender, secure an interest rate for a limited period.\n\nHowever, pre-approval is not a guarantee of final mortgage approval. The lender will still need to review your financial information and the property before confirming the mortgage.' },
        { q: 'What other costs should I plan for when buying my first home?', a: 'Your down payment is only one part of the purchase budget. Depending on the property and location, additional expenses may include legal fees and disbursements; land transfer tax, where applicable; home inspection and appraisal fees; title insurance; property tax and utility adjustments; mortgage loan insurance, if applicable; moving expenses; and initial repairs, maintenance and furnishings.\n\nPlanning for these costs in advance can help you avoid using all your available savings just to complete the purchase.' },
      ],
    } },
  ],
}
