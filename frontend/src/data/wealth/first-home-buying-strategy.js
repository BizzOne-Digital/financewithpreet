const BOOK = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'First-Time Home Buying Strategy Canada | Finance With Preet',
  metaDescription: 'Planning to buy your first home in Canada? Understand affordability, mortgage pre-approval, down payments, closing costs and the home buying process.',
  finalCta: {
    title: 'Your First Home Deserves the Right Financial Plan',
    text: ['Buying your first home is a major milestone. Preparing your finances and understanding your mortgage options can help make the process more manageable.', 'Let’s discuss your goals and develop a practical strategy for moving towards homeownership.'],
    primaryLabel: 'Book a First Home Planning Consultation', primaryHref: BOOK,
    contact: true,
  },
  sections: [
    { type: 'hero', props: {
      badge: 'First Home Buying Strategy',
      title: 'Your First Home Starts With the Right Plan',
      text: [
        'Buying your first home is one of the biggest financial decisions you may make.',
        'From understanding affordability and preparing your down payment to getting mortgage approval and completing the purchase, every step matters.',
        'A clear home buying strategy can help you make informed decisions, avoid unexpected expenses and prepare for homeownership with greater confidence.',
      ],
      primaryCta: 'Book a First Home Planning Consultation', primaryHref: BOOK,
      secondaryCta: 'Explore First Home Savings', secondaryHref: '/wealth-planning/first-home-savings',
      image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=1600&q=80',
    } },
    { type: 'rich', props: {
      label: 'Your First Home Is More Than a Purchase', title: 'Prepare Financially Before You Start House Hunting',
      text: [
        'Buying a home involves more than finding a property you like.',
        'You need to understand how much you can comfortably afford, how much money you need upfront and what your ongoing financial responsibilities will look like.',
      ],
      parts: [
        { text: 'A well-planned home purchase considers:', items: [
          'Your household income and employment stability.',
          'Your existing debts and monthly commitments.',
          'Your available down payment.',
          'Your mortgage affordability.',
          'Your credit history and financial profile.',
          'Closing costs and additional expenses.',
          'Your future financial goals and lifestyle.',
        ] },
      ],
      closing: ['The goal is not simply to qualify for a mortgage. It is to purchase a home that fits comfortably within your broader financial plan.'],
    } },
    { type: 'rich', props: {
      label: 'Step 1: Understand How Much Home You Can Afford', title: 'Start With Your Financial Situation, Not the Property Price',
      text: [
        'Before looking at homes, understand what you can realistically afford.',
        'Mortgage affordability depends on several factors, including household income, existing debt, down payment, interest rates and ongoing property expenses.',
      ],
      parts: [
        { cols: 3, cards: [
          { title: 'Consider Your Household Income', text: ['Lenders generally assess your income to understand your ability to manage mortgage payments.', 'Depending on your employment situation, income may include:'],
            items: ['Employment income.', 'Self-employment income.', 'Commission or bonus income.', 'Rental income.', 'Other eligible recurring income.'],
            after: 'Different income sources may require different documentation and verification.' },
          { title: 'Review Your Existing Debts', text: ['Your existing financial commitments can affect how much mortgage financing you may qualify for.', 'Consider:'],
            items: ['Car loans and leases.', 'Credit card balances.', 'Lines of credit.', 'Student loans.', 'Personal loans.', 'Other monthly debt obligations.'],
            after: 'Reducing certain debts before applying for a mortgage may improve your borrowing capacity.' },
          { title: 'Understand Your Monthly Housing Costs', text: ['Your mortgage payment is only one part of the cost of owning a home.', 'Remember to budget for:'],
            items: ['Mortgage principal and interest.', 'Property taxes.', 'Heating and utilities.', 'Home insurance.', 'Maintenance and repairs.', 'Condominium fees, where applicable.'] },
        ] },
      ],
      closing: 'A comfortable purchase should leave room for savings, emergencies and everyday living expenses.',
    } },
    { type: 'rich', props: {
      label: 'Step 2: Prepare Your Down Payment', title: 'Know How Much You Need Before Making an Offer',
      text: [
        'Your down payment is the amount of money you contribute towards the purchase price of your home.',
        'The minimum required amount depends on the purchase price and applicable mortgage insurance rules.',
      ],
      parts: [
        { heading: 'Minimum Down Payment in Canada', text: 'For eligible residential purchases:', table: {
          columns: ['Purchase Price', 'Minimum Down Payment'],
          rows: [
            ['$500,000 or less', '5% of the purchase price'],
            ['More than $500,000 and less than $1.5 million', '5% of the first $500,000 plus 10% of the remaining amount'],
            ['$1.5 million or more', '20% of the purchase price'],
          ],
        }, note: 'These are minimum down payment rules. Lender requirements and borrower eligibility conditions also apply.' },
        { heading: 'Example: Buying a $700,000 Home', table: {
          columns: ['Description', 'Amount'],
          rows: [
            ['First $500,000 at 5%', '$25,000'],
            ['Remaining $200,000 at 10%', '$20,000'],
            ['Minimum Down Payment', '$45,000'],
          ],
        }, after: [
          'If your down payment is less than 20%, mortgage loan insurance is generally required for eligible purchases under the applicable price limit.',
          'The insurance premium may be added to the mortgage or paid separately, subject to lender and insurer rules.',
        ] },
        { heading: 'Where Can Your Down Payment Come From?', text: 'Depending on lender and insurer requirements, acceptable sources may include:',
          items: ['Personal savings.', 'FHSA withdrawals.', 'TFSA withdrawals.', 'RRSP withdrawals under the Home Buyers’ Plan.', 'Eligible non-repayable gifts from family.', 'Proceeds from the sale of another property.'] },
      ],
      closing: 'Your lender may request documents showing where the down payment came from and how the funds were accumulated.',
      cta: [
        { label: 'Explore FHSA Planning →', href: '/wealth-planning/fhsa' },
        { label: 'Explore First Home Savings →', href: '/wealth-planning/first-home-savings' },
      ],
    } },
    { type: 'rich', props: {
      label: 'Step 3: Understand First-Time Home Buyer Programs', title: 'Explore Programs That May Help You Purchase Your First Home',
      text: [
        'There are several government programs and incentives that may help eligible first-time home buyers.',
        'Understanding their eligibility requirements before purchasing can help you plan more effectively.',
      ],
      parts: [
        { cards: [
          { title: 'First Home Savings Account (FHSA)', text: ['An FHSA allows eligible individuals to save towards a qualifying first home purchase.', 'Eligible contributions may be tax-deductible, and qualifying withdrawals can be tax-free.'],
            items: ['Annual participation limit: $8,000.', 'Lifetime participation limit: $40,000.', 'Unused participation room may carry forward subject to applicable rules.'],
            after: '[Explore FHSA →](/wealth-planning/fhsa)' },
          { title: 'Home Buyers’ Plan (HBP)', text: [
            'The Home Buyers’ Plan allows eligible individuals to withdraw up to $60,000 from their RRSPs towards a qualifying home purchase.',
            'The amount withdrawn generally needs to be repaid over time.',
            'Special repayment relief applies to qualifying first withdrawals made between 2026 and 2028.',
          ], after: '[Explore RRSP Planning →](/wealth-planning/rrsp)' },
          { title: 'First-Time Home Buyers’ Tax Credit', text: [
            'Eligible first-time home buyers may be able to claim the federal Home Buyers’ Amount on their income tax return.',
            'The credit can help reduce federal income tax payable, subject to eligibility requirements.',
          ] },
          { title: 'First-Time Home Buyers’ GST/HST Rebate', text: [
            'Eligible first-time buyers purchasing or building qualifying new homes may be entitled to a federal GST/HST rebate.',
            'The rebate can provide substantial savings on eligible new housing, subject to the applicable purchase price, occupancy, timing and other eligibility conditions.',
          ] },
          { title: 'Ontario Land Transfer Tax Refund', text: [
            'Eligible first-time home buyers in Ontario may qualify for a provincial land transfer tax refund of up to $4,000.',
            'Eligibility conditions apply, including previous home ownership and principal residence requirements.',
            'Additional municipal land transfer tax may apply in certain locations, including Toronto.',
          ] },
        ] },
      ],
      closing: [
        'Not everyone qualifies for every program.',
        'The definition of a first-time home buyer can differ between programs. Review the eligibility requirements for each program independently before relying on an incentive in your purchase budget.',
      ],
    } },
    { type: 'rich', props: {
      label: 'Step 4: Check Your Mortgage Readiness', title: 'Prepare Your Financial Profile Before Applying',
      text: 'Before approaching a lender, review the financial information that may affect your mortgage application.',
      parts: [
        { cols: 3, cards: [
          { title: 'Credit Profile', text: ['Your credit history and credit score can influence lender assessment and mortgage options.', 'Consider:'],
            items: ['Reviewing your credit report.', 'Checking for reporting errors.', 'Making payments on time.', 'Managing credit card balances.', 'Avoiding unnecessary new credit applications.'] },
          { title: 'Employment and Income', text: ['Lenders generally require proof of income and employment.', 'Common documents may include:'],
            items: ['Recent pay statements.', 'Employment letters.', 'T4 slips.', 'Notices of Assessment.', 'T1 Generals.', 'Business financial statements for self-employed applicants.'],
            after: 'The documents required depend on your employment and income structure.' },
          { title: 'Down Payment Documentation', text: 'Be prepared to show:',
            items: ['Bank and investment statements.', 'FHSA statements.', 'RRSP withdrawal documentation, where applicable.', 'Gift letters and supporting documentation, where applicable.', 'Transaction history showing the accumulation of funds.'] },
        ] },
      ],
      closing: 'Preparing these documents early can help make the mortgage application process more efficient.',
    } },
    { type: 'rich', props: {
      label: 'Step 5: Get Mortgage Pre-Approved', title: 'Understand Your Mortgage Options Before House Hunting',
      text: [
        'A mortgage pre-approval can help you understand your potential borrowing capacity and explore available mortgage options.',
        'It can also provide an indication of the interest rate and terms a lender may offer, subject to the lender’s conditions.',
      ],
      parts: [
        { cards: [
          { title: 'What Does a Mortgage Pre-Approval Consider?', text: 'A lender may review:', items: ['Household income.', 'Employment history.', 'Credit history.', 'Existing debts.', 'Available down payment.', 'Property and mortgage requirements.'] },
          { title: 'Why Get Pre-Approved?', text: 'A pre-approval can help you:', items: ['Establish a realistic home buying budget.', 'Understand potential mortgage payments.', 'Compare mortgage products and terms.', 'Identify financial documentation requirements.', 'Approach property negotiations with greater preparation.'] },
        ] },
        { heading: 'Is a Pre-Approval a Guaranteed Mortgage Approval?', text: ['No.', 'A pre-approval is not a final mortgage commitment.'] },
      ],
      closing: 'The lender must still review the property, verify all supporting documents and complete its underwriting requirements before issuing final approval.',
      cta: { label: 'Explore Mortgage Pre-Approval →', href: '/home-financing/mortgage-pre-approval' },
    } },
    { type: 'rich', props: {
      label: 'Step 6: Understand the Home Buying Process', title: 'From House Hunting to Receiving Your Keys',
      text: 'Once your finances and mortgage preparation are in place, you can begin looking for a suitable property.',
      parts: [
        { cards: [
          { title: '1. Define Your Property Requirements', text: 'Consider:', items: ['Preferred neighbourhood.', 'Property type.', 'Number of bedrooms and bathrooms.', 'Proximity to work and schools.', 'Transportation and amenities.', 'Future family requirements.', 'Property maintenance responsibilities.'] },
          { title: '2. Work With a Real Estate Professional', text: 'A real estate professional can help identify suitable properties, arrange viewings and guide you through offers and negotiations.' },
          { title: '3. Make an Offer', text: ['Once you find a suitable property, you may submit an offer through your real estate representative.', 'The offer can include conditions such as:'],
            items: ['Financing.', 'Home inspection.', 'Status certificate review for applicable condominiums.', 'Other conditions appropriate to the property and transaction.'],
            after: 'The conditions and timelines should be reviewed carefully before signing.' },
          { title: '4. Complete Your Mortgage Application', text: ['After an accepted offer, your lender will review the property and supporting documents.', 'This is when the lender completes the final mortgage assessment.'] },
          { title: '5. Complete the Legal Process', text: 'Your real estate lawyer or notary will help complete the legal requirements, review documents, arrange closing funds and register the property transfer and mortgage.' },
          { title: '6. Receive Your Keys', text: 'Once the transaction closes and all requirements are completed, you can take possession of your new home.' },
        ] },
      ],
    } },
    { type: 'cards', props: {
      cols: 4, label: 'Step 7: Budget for Closing Costs', title: 'Your Down Payment Is Not Your Only Upfront Expense',
      text: [
        'Many first-time buyers focus on saving their down payment but underestimate the additional costs involved in purchasing a home.',
        'Closing costs vary depending on the property, location and transaction.',
        'Common Home Buying Costs',
      ],
      cards: [
        { icon: '⚖️', title: 'Legal Fees and Disbursements', desc: 'Fees charged by your real estate lawyer or notary for completing the transaction.' },
        { icon: '🏛️', title: 'Land Transfer Tax', desc: 'Applicable provincial and, where relevant, municipal land transfer taxes.' },
        { icon: '🔍', title: 'Home Inspection', desc: 'The cost of inspecting the property’s condition before completing the purchase, if you choose to obtain an inspection.' },
        { icon: '🏠', title: 'Appraisal Fees', desc: 'An appraisal may be required by the lender to assess the property’s value.' },
        { icon: '📜', title: 'Title Insurance', desc: 'Insurance that protects against certain title-related risks, subject to policy terms.' },
        { icon: '🧾', title: 'Property Tax Adjustments', desc: 'You may need to reimburse the seller for property taxes already paid for a period after closing.' },
        { icon: '🛡️', title: 'Home Insurance', desc: 'Most lenders require proof of appropriate home insurance before closing.' },
        { icon: '📦', title: 'Moving and Setup Costs', desc: 'Moving expenses, utility connections, furniture, appliances and initial home maintenance.' },
      ],
      closing: [
        'How Much Should You Set Aside?',
        'A general planning estimate is approximately 1.5% to 4% of the purchase price for closing costs, although actual expenses can fall outside this range.',
        'The amount depends on the property, location, applicable taxes and transaction details.',
      ],
    } },
    { type: 'cards', props: {
      label: 'Step 8: Prepare for Life After Closing', title: 'Your Financial Plan Should Continue After You Buy',
      text: [
        'Receiving your keys is an exciting milestone, but homeownership also brings ongoing financial responsibilities.',
        'Consider preparing for:',
      ],
      cards: [
        { icon: '💳', title: 'Monthly Mortgage Payments', desc: 'Understand your payment frequency, interest rate, amortization and renewal date.' },
        { icon: '💡', title: 'Property Taxes and Utilities', desc: 'Budget for property taxes, electricity, water, heating and other recurring household expenses.' },
        { icon: '🔧', title: 'Home Maintenance', desc: 'Set aside money for routine maintenance, repairs and unexpected expenses.' },
        { icon: '🆘', title: 'Emergency Savings', desc: 'Maintain accessible savings to manage unexpected costs without relying entirely on credit.' },
        { icon: '🛡️', title: 'Insurance Protection', desc: 'Review your home insurance and consider whether life, disability or critical illness coverage is appropriate for your mortgage and household responsibilities.' },
        { icon: '🎯', title: 'Long-Term Financial Goals', desc: 'Continue considering your retirement savings, education savings and other financial priorities after purchasing your home.' },
      ],
      closing: 'Your first home should fit into your overall financial plan, not replace it.',
    } },
    { type: 'rich', props: {
      label: 'Your First Home Buying Timeline', title: 'A Practical Roadmap to Homeownership',
      text: 'Every purchase is different, but the following timeline provides a useful starting point.',
      parts: [
        { cards: [
          { title: '6–12 Months Before Buying', itemStyle: 'check', items: ['Review your income and expenses.', 'Check your credit profile.', 'Start building your down payment.', 'Explore FHSA eligibility.', 'Review existing debts.', 'Estimate your target purchase price.'] },
          { title: '3–6 Months Before Buying', itemStyle: 'check', items: ['Review mortgage affordability.', 'Organize income and down payment documents.', 'Discuss mortgage options.', 'Obtain a mortgage pre-approval.', 'Research neighbourhoods and property types.'] },
          { title: '1–3 Months Before Buying', itemStyle: 'check', items: ['View suitable properties.', 'Work with a real estate professional.', 'Review your offer strategy.', 'Understand closing costs.', 'Prepare for your mortgage application.'] },
          { title: 'After an Accepted Offer', itemStyle: 'check', items: ['Complete the lender’s underwriting requirements.', 'Arrange property insurance.', 'Complete legal and title requirements.', 'Arrange closing funds.', 'Confirm the closing date and possession arrangements.'] },
        ], note: 'The timeline may vary depending on your circumstances and the type of property you are purchasing.' },
      ],
    } },
    { type: 'rich', props: {
      label: 'How Finance With Preet Can Help', title: 'One Conversation. A Clearer Path to Your First Home.',
      text: [
        'Buying your first home involves several financial decisions.',
        'Having a coordinated approach to savings, mortgage preparation and home buying can help you understand your options before making a commitment.',
      ],
      parts: [
        { text: 'At Finance With Preet, discussions may include:', items: [
          'Reviewing your homeownership goals.',
          'Understanding your down payment strategy.',
          'Exploring FHSA and RRSP Home Buyers’ Plan options.',
          'Reviewing mortgage affordability.',
          'Understanding mortgage pre-approval.',
          'Exploring available mortgage options.',
          'Identifying potential upfront and ongoing expenses.',
          'Coordinating your home purchase with your broader financial goals.',
        ] },
      ],
      closing: 'The objective is to help you approach your first home purchase with greater clarity and preparation.',
      cta: { label: 'Book a First Home Planning Consultation', href: BOOK },
    } },
    { type: 'faq', props: {
      title: 'First-Time Home Buying FAQs',
      items: [
        { q: 'How do I buy my first home in Canada?', a: 'Start by reviewing your finances, establishing a realistic budget, preparing your down payment and checking your mortgage readiness.\n\nOnce you understand your borrowing capacity, you can explore properties, make an offer and complete the mortgage and legal process.' },
        { q: 'How much down payment do I need for my first home?', a: 'For eligible purchases, the minimum down payment generally starts at 5% for homes priced at $500,000 or less.\n\nHigher-priced homes have additional down payment requirements, and properties priced at $1.5 million or more generally require at least 20%.' },
        { q: 'Can I buy a home with less than 20% down?', a: 'Yes. Eligible buyers may purchase a home with less than 20% down, subject to applicable mortgage insurance and lender requirements.\n\nMortgage loan insurance is generally required when the down payment is below 20% for eligible purchases.' },
        { q: 'What is the difference between mortgage pre-approval and final approval?', a: 'A pre-approval provides an initial assessment of your potential mortgage eligibility.\n\nFinal approval requires the lender to complete its review of your finances, the property and all applicable conditions.' },
        { q: 'Can I use my FHSA and RRSP to buy a home?', a: 'Eligible individuals may use both a qualifying FHSA withdrawal and the RRSP Home Buyers’ Plan towards the same qualifying home purchase.\n\nEach program has separate eligibility and withdrawal requirements.' },
        { q: 'What is the Home Buyers’ Plan withdrawal limit?', a: 'Eligible individuals can currently withdraw up to $60,000 from their RRSP under the Home Buyers’ Plan.\n\nThe withdrawal generally needs to be repaid over time under the applicable rules.' },
        { q: 'What are closing costs when buying a home?', a: 'Closing costs may include legal fees, land transfer tax, title insurance, property tax adjustments, inspection fees and other transaction-related expenses.\n\nYou should budget for these separately from your down payment.' },
        { q: 'Can a family member gift me my down payment?', a: 'Some lenders and mortgage insurers accept eligible non-repayable gifts from immediate family members.\n\nThe source of funds, relationship and supporting documentation must meet the lender’s requirements.' },
        { q: 'Does buying a home affect my credit score?', a: 'A mortgage application may involve a credit inquiry.\n\nYour credit profile can also be affected by new borrowing, repayment history and changes in your overall debt obligations.' },
        { q: 'What credit score do I need to buy a home?', a: 'There is no single credit score that guarantees mortgage approval.\n\nLenders assess your overall credit history, income, debt obligations, down payment and other underwriting factors.' },
        { q: 'What government incentives are available for first-time home buyers?', a: 'Potential programs include the FHSA, Home Buyers’ Plan, federal Home Buyers’ Amount and applicable GST/HST or provincial tax rebates.\n\nEligibility differs between programs, so each should be reviewed separately.' },
        { q: 'Should I get a mortgage pre-approval before looking at homes?', a: 'Obtaining a pre-approval before seriously shopping can help establish your budget and identify potential financing issues early.\n\nHowever, it is not a guarantee of final mortgage approval.' },
        { q: 'How much should I save for closing costs?', a: 'A general estimate is approximately 1.5% to 4% of the purchase price.\n\nThe actual amount depends on the property, location, taxes and legal requirements.' },
        { q: 'Should I use all my savings for a down payment?', a: 'Not necessarily.\n\nYou should also consider closing costs, moving expenses, emergency savings and your other financial commitments.\n\nKeeping an appropriate financial reserve can help make the transition into homeownership more manageable.' },
      ],
    } },
  ],
}
