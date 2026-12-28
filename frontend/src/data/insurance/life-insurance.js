const REVIEW = 'https://meet.zoho.ca/preet/financial-protection-review'

export default {
  metaTitle: "Life Insurance Canada | Protect Your Family's Financial Future",
  metaDescription: "Explore life insurance options in Canada. Understand term and permanent life insurance and find coverage that can help protect your family's financial future.",
  finalCta: {
    contact: true,
    title: "Let's Talk About Protecting Your Family",
    text: [
      "Your family's financial security deserves careful consideration.",
      'Whether you are starting a family, buying a home or reviewing your existing coverage, a conversation can help you understand your options.',
      'Book a consultation with Finance With Preet to discuss your life insurance needs.',
    ],
    primaryLabel: 'Book a Life Insurance Review', primaryHref: REVIEW,
  },
  sections: [
    { type: 'hero', props: {
      badge: 'Life Insurance',
      title: 'Protect the People Who Matter Most',
      text: [
        'Your family depends on more than your income. They depend on the plans, commitments and future you are building together.',
        'Life insurance can help provide financial support to the people you care about if you are no longer there to provide for them.',
        'At Finance With Preet, we help you understand your options and explore life insurance solutions based on your family responsibilities, financial commitments and long-term goals.',
      ],
      primaryCta: 'Book a Life Insurance Review', primaryHref: REVIEW,
      secondaryCta: 'Explore Life Insurance Options', secondaryHref: '#content',
      image: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=1400&q=80',
    } },
    { type: 'bullets', props: {
      title: 'Why Life Insurance Matters',
      text: "Life insurance is an important part of a family's financial protection plan. If you pass away, the financial impact on your loved ones can extend beyond the immediate loss. Your family may need to manage mortgage payments, household expenses, outstanding debts and future financial commitments without your income. A life insurance policy can provide a lump-sum death benefit to your designated beneficiary, helping them manage these financial responsibilities. Life insurance can help your family:",
      items: ['Replace lost household income.', 'Maintain mortgage and other debt payments.', "Support children's education and future expenses.", 'Cover funeral and final expenses.', 'Protect a surviving spouse or dependent family member.', 'Support longer-term estate and financial planning goals.'],
      closing: 'The right coverage depends on your personal circumstances and the financial support your family may need.',
    } },
    { type: 'cards', props: {
      bg: 'beige', title: 'Explore Your Life Insurance Options',
      text: [
        "Every family's financial situation is different. The right life insurance solution depends on your protection needs, financial responsibilities, budget and long-term goals.",
        'At Finance With Preet, we offer three main life insurance solutions to help you explore the protection that may be appropriate for your circumstances.',
      ],
      cards: [
        { icon: '⏱️', title: 'Term Life Insurance – Protection for a Specific Period', desc: "Term life insurance provides coverage for a selected period and can help protect your family during the years when financial responsibilities are highest. It may help provide financial support for mortgage payments, household expenses, outstanding debts and children's future needs. Key Features: coverage for a defined period; generally lower initial premiums than permanent insurance; options for different coverage periods, depending on the insurer; renewal and conversion options may be available.", to: '/financial-protection/life-insurance/term-life-insurance', linkText: 'Explore Term Life Insurance' },
        { icon: '♾️', title: 'Whole Life Insurance – Lifelong Protection With Long-Term Value', desc: "Whole life insurance is designed to provide lifelong coverage while building cash value according to the policy's contractual features. It may be considered for long-term family protection, estate planning and legacy objectives. Key Features: designed for lifelong coverage; guaranteed premiums and cash values may be available; participating policies may receive dividends, which are not guaranteed; potential cash value accumulation.", to: '/financial-protection/life-insurance/whole-life-insurance', linkText: 'Explore Whole Life Insurance' },
        { icon: '📈', title: 'Universal Life Insurance – Permanent Protection With Investment Flexibility', desc: "Universal life insurance combines permanent life insurance coverage with an investment account component. Depending on the policy, it may offer flexibility in premium payments and investment choices. Key Features: designed for lifelong coverage; investment or interest-crediting options; flexible premium structures, subject to policy requirements; potential cash value accumulation; options for different death benefit structures, depending on the policy. Investment performance, policy charges and funding requirements can affect the policy's long-term sustainability.", to: '/financial-protection/life-insurance/universal-life-insurance', linkText: 'Explore Universal Life Insurance' },
      ],
    } },
    { type: 'table', props: {
      title: 'Comparing Your Life Insurance Options',
      text: 'Understanding the differences between term, whole life and universal life insurance can help you identify which option may align with your financial objectives.',
      columns: ['Feature', 'Term Life', 'Whole Life', 'Universal Life'],
      rows: [
        ['Coverage duration', 'Specific period', 'Designed for lifetime', 'Designed for lifetime'],
        ['Premium structure', 'Generally lower initially', 'Often fixed, depending on policy', 'May offer flexibility'],
        ['Cash value', 'No cash value in standard policies', 'Yes', 'Yes'],
        ['Investment component', 'No', 'Participating policies may receive dividends', 'Investment or interest-crediting options'],
        ['Guarantees', 'Depend on contract', 'Contractual guarantees may apply', 'Depend on contract'],
        ['Common purpose', 'Temporary financial protection', 'Lifelong protection and long-term planning', 'Lifelong protection with investment flexibility'],
      ],
      note: 'There is no universally better option. The appropriate choice depends on your financial responsibilities, budget, coverage needs and long-term objectives.',
    } },
    { type: 'text', props: {
      bg: 'navy', title: 'Not Sure Which Type of Life Insurance Is Right for You?',
      text: 'Book a Consultation.', linkText: 'Book a Consultation', linkHref: REVIEW,
    } },
    { type: 'cards', props: {
      bg: 'grey', title: 'How Much Life Insurance Do You Need?',
      text: [
        'The right amount of life insurance should reflect the financial needs of the people who depend on you.',
        'Rather than choosing a coverage amount based only on a general rule, consider the financial impact your family could face if your income were no longer available.',
        'Factors to Consider',
      ],
      cards: [
        { icon: '💳', title: 'Outstanding Debts', desc: 'Consider your mortgage, personal loans, credit cards and other outstanding financial obligations.' },
        { icon: '💵', title: 'Income Replacement', desc: 'Estimate how much income your family would need to maintain its lifestyle and for how many years.' },
        { icon: '🎓', title: "Children's Education", desc: 'Consider future education costs and other financial support you want to provide for your children.' },
        { icon: '🛒', title: 'Household Expenses', desc: 'Include everyday expenses such as groceries, utilities, transportation and childcare.' },
        { icon: '🏦', title: 'Existing Savings and Investments', desc: 'Consider available savings and other assets that could help your family manage financially.' },
        { icon: '🛡️', title: 'Existing Insurance Coverage', desc: 'Review your workplace benefits and any personal life insurance policies you already own.' },
      ],
    } },
    { type: 'bullets', props: {
      bg: 'grey', title: 'A Simple Way to Think About Coverage',
      text: 'Your life insurance needs can be estimated by considering:',
      items: ['Outstanding debts.', 'Future household income needs.', "Children's education and other future expenses.", 'Final expenses.', 'Other financial commitments.'],
      closing: 'Then subtract available assets and existing insurance coverage that could reasonably support these needs. This provides a starting point for a more detailed insurance needs assessment.',
    } },
    { type: 'steps', props: {
      title: 'Life Insurance at Different Stages of Life',
      text: 'Your insurance needs can change as your responsibilities evolve.',
      steps: [
        { title: 'Starting Your Career', desc: 'You may have fewer financial responsibilities today, but obtaining coverage early may offer access to more favourable underwriting outcomes, depending on your health and circumstances.' },
        { title: 'Getting Married', desc: 'Your financial responsibilities may become shared. Consider how your spouse would manage household expenses and debts if your income were no longer available.' },
        { title: 'Buying a Home', desc: "A mortgage can be one of your family's largest financial commitments. Life insurance may help provide funds to support mortgage payments or other household expenses." },
        { title: 'Starting a Family', desc: 'Children depend on their parents for financial support over many years. Life insurance can help provide financial security for childcare, education and everyday living expenses.' },
        { title: 'Building Long-Term Wealth', desc: 'As your savings, investments and financial responsibilities grow, your insurance strategy may need to evolve.' },
        { title: 'Approaching Retirement', desc: 'Your mortgage may be smaller and your children may be financially independent. However, you may still have a spouse, estate obligations or other reasons to maintain coverage. A periodic review can help determine whether your existing protection remains appropriate.' },
      ],
    } },
    { type: 'bullets', props: {
      bg: 'beige', title: 'Individual Life Insurance vs Workplace Coverage',
      text: 'Many employers provide group life insurance as part of their employee benefits package. While this coverage can be valuable, it is important to understand its limitations. Workplace life insurance may:',
      items: ['Provide a limited amount of coverage.', 'Be linked to your employment.', 'Change when you change employers or retire.', 'Offer limited flexibility to customize coverage.', 'Include conversion options subject to specific conditions.'],
      closing: "An individual life insurance policy can provide coverage separate from your employer's benefits. For many people, reviewing both workplace and personal coverage is an important part of their overall protection strategy.",
    } },
    { type: 'cards', props: {
      title: 'Important Things to Consider Before Buying Life Insurance',
      text: ['Choosing a policy involves more than comparing premiums.', 'Before making a decision, consider:'],
      cards: [
        { icon: '1️⃣', title: 'Coverage Amount', desc: "Does the proposed coverage reflect your family's financial needs?" },
        { icon: '2️⃣', title: 'Coverage Duration', desc: 'Do you need protection for a specific number of years or throughout your lifetime?' },
        { icon: '3️⃣', title: 'Premium Affordability', desc: 'Can you comfortably maintain the premiums within your household budget?' },
        { icon: '4️⃣', title: 'Policy Features', desc: 'Understand renewal, conversion, cash value and other contractual features where applicable.' },
        { icon: '5️⃣', title: 'Medical Underwriting', desc: 'Insurers may review your health history, lifestyle and other information when assessing an application.' },
        { icon: '6️⃣', title: 'Exclusions and Limitations', desc: "Understand the policy's terms, conditions, exclusions and any applicable contestability or other contractual provisions." },
        { icon: '7️⃣', title: 'Beneficiary Designation', desc: 'Choose your beneficiaries carefully and review the designations as your family circumstances change.' },
      ],
    } },
    { type: 'steps', props: {
      bg: 'grey', title: 'How Finance With Preet Can Help',
      text: 'Life insurance should be based on your needs, not simply on the amount of coverage available. At Finance With Preet, the process focuses on understanding your financial responsibilities and helping you explore appropriate protection options.',
      steps: [
        { title: 'Understand Your Situation', desc: 'We discuss your family, income, debts, financial goals and existing insurance coverage.' },
        { title: 'Identify Your Protection Needs', desc: 'We assess potential financial gaps and consider how much coverage and how long you may need it.' },
        { title: 'Explore Available Options', desc: 'We review relevant insurance solutions and explain the differences in coverage, premiums and policy features.' },
        { title: 'Review and Apply', desc: 'If you decide to proceed, we guide you through the application process and explain the underwriting requirements.' },
        { title: 'Understand Your Policy', desc: 'Once coverage is issued, we help you understand the policy details and the importance of reviewing your protection as life changes.' },
      ],
      cta: { label: 'Book a Life Insurance Review', href: REVIEW },
    } },
    { type: 'faq', props: {
      title: 'Frequently Asked Questions About Life Insurance in Canada',
      items: [
        { q: 'What is life insurance?', a: 'Life insurance is a contract with an insurer that provides a death benefit to your designated beneficiary if the insured person dies while the policy is in force and the claim meets the policy requirements.' },
        { q: 'How much life insurance should I have?', a: 'The amount depends on your income, debts, mortgage, dependents, future expenses, existing assets and current insurance coverage. A needs assessment can help estimate an appropriate amount.' },
        { q: 'What is the difference between term and permanent life insurance?', a: 'Term insurance provides coverage for a specific period, while permanent insurance is designed to provide lifelong coverage. Permanent policies may also accumulate cash value, depending on the type of policy.' },
        { q: 'Is life insurance expensive in Canada?', a: 'The cost depends on several factors, including age, health, smoking status, coverage amount, policy type and coverage duration. Premiums vary between insurers and products.' },
        { q: 'Can I have more than one life insurance policy?', a: 'Yes. You may own multiple individual policies and may also have workplace coverage. The total amount of coverage should be considered in relation to your financial needs and ability to maintain the premiums.' },
        { q: 'Does life insurance cover mortgage payments?', a: 'A life insurance death benefit can provide money that beneficiaries may use toward mortgage payments or other financial obligations.\n\nIndividual life insurance is different from creditor mortgage insurance offered through a lender.' },
        { q: 'Do I need life insurance if I have coverage through my employer?', a: "Workplace coverage may provide useful protection, but it may be limited or tied to your employment. An individual policy can provide coverage separate from your employer's plan." },
        { q: 'Can I get life insurance if I have a medical condition?', a: 'Possibly. Insurers assess applications based on individual circumstances, medical history and underwriting requirements. Some conditions may affect eligibility, premiums or available coverage.' },
        { q: 'Is the life insurance death benefit taxable in Canada?', a: 'A death benefit paid directly to a named individual beneficiary is generally received tax-free. Different considerations may apply when the estate is named as beneficiary or when a policy has particular ownership or tax characteristics.' },
        { q: 'Who should I name as my beneficiary?', a: 'You can generally name one or more eligible beneficiaries, subject to applicable laws and policy requirements. Consider your family circumstances and whether a trust or other estate-planning arrangement is appropriate, especially when a beneficiary is a minor.' },
        { q: 'Can I change my beneficiary later?', a: 'In many cases, yes. However, the process depends on whether the beneficiary designation is revocable or irrevocable and on applicable provincial law.' },
        { q: 'When should I review my life insurance?', a: 'Review your coverage when you experience significant changes, such as marriage, having children, buying a home, changing jobs, taking on debt or approaching retirement.' },
      ],
    } },
  ],
}
