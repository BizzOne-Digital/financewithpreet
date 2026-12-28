const REVIEW = 'https://meet.zoho.ca/preet/financial-protection-review'

export default {
  metaTitle: 'Whole Life Insurance Canada | Lifelong Financial Protection',
  metaDescription: 'Understand whole life insurance in Canada. Explore lifelong coverage, guaranteed cash values, policy dividends and how whole life insurance can support long-term financial planning.',
  finalCta: {
    contact: true,
    title: "Let's Discuss Your Long-Term Protection Needs",
    text: [
      'Choosing whole life insurance is a long-term financial decision.',
      'Understanding the coverage, guarantees, cash value and premium commitments can help you determine whether it fits your financial plan.',
      'Book a consultation with Finance With Preet to explore your whole life insurance options.',
    ],
    primaryLabel: 'Book a Whole Life Insurance Review', primaryHref: REVIEW,
  },
  sections: [
    { type: 'hero', props: {
      badge: 'Whole Life Insurance',
      title: 'Lifelong Protection With Long-Term Value',
      text: [
        'Some financial responsibilities may last for a specific number of years. Others can continue throughout your lifetime.',
        'Whole life insurance is a type of permanent life insurance designed to provide lifelong protection while potentially building cash value within the policy.',
        'It can be considered as part of a long-term financial strategy for family protection, estate planning and legacy goals.',
        'At Finance With Preet, we help you understand how whole life insurance works, what guarantees and benefits may be available, and whether it aligns with your financial priorities.',
      ],
      primaryCta: 'Book a Whole Life Insurance Review', primaryHref: REVIEW,
      secondaryCta: 'Explore Life Insurance Options', secondaryHref: '#content',
      image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1400&q=80',
    } },
    { type: 'bullets', props: {
      title: 'What Is Whole Life Insurance?',
      text: 'Whole life insurance is a type of permanent life insurance designed to provide coverage throughout your lifetime, provided the policy remains in force and its contractual requirements are met. Unlike term life insurance, which provides protection for a specific period, whole life insurance is designed for lifelong coverage. Depending on the policy, it may offer:',
      items: ['Lifelong insurance protection.', 'Guaranteed premiums.', 'A guaranteed death benefit.', 'Guaranteed cash value accumulation.', 'Potential policy dividends for participating policies.'],
      closing: 'The guarantees and benefits depend on the specific insurance contract. Whole life insurance can serve as both a financial protection tool and a long-term planning component.',
    } },
    { type: 'steps', props: {
      bg: 'beige', title: 'How Does Whole Life Insurance Work?',
      text: 'Whole life insurance combines permanent life insurance coverage with a cash value component. Here is how it generally works.',
      steps: [
        { title: 'Choose Your Coverage Amount', desc: 'You determine the amount of life insurance protection you want based on your family responsibilities, financial objectives and long-term needs.' },
        { title: 'Complete the Application', desc: 'You provide information about your health, lifestyle and financial circumstances. The insurer reviews your application and determines eligibility, premiums and policy terms.' },
        { title: 'Pay Your Premiums', desc: 'You pay premiums according to the policy contract. Depending on the product, premiums may be payable for a defined period or throughout your lifetime. Some whole life policies offer guaranteed premiums.' },
        { title: 'Cash Value May Accumulate', desc: 'As the policy progresses, it may accumulate cash value according to its contractual guarantees and applicable policy features. The cash value generally grows on a tax-deferred basis while held within the policy, subject to Canadian tax rules.' },
        { title: 'Death Benefit Is Paid', desc: "When the insured person passes away, the insurer generally pays the contractual death benefit to the designated beneficiary, subject to the policy terms and applicable requirements. The policy's cash value and death benefit are related, but they are not necessarily separate amounts that beneficiaries receive in addition to one another." },
      ],
    } },
    { type: 'checklist', props: {
      title: 'Understanding Cash Value in Whole Life Insurance',
      text: 'One of the distinguishing features of whole life insurance is its cash value component. Cash value is an amount that builds within an eligible permanent life insurance policy over time. Depending on the contract, it may include guaranteed values and, for participating policies, additional values associated with policy dividends.',
      colA: { heading: "How Cash Value Works: When you pay premiums, the insurer allocates amounts according to the policy's pricing structure and contractual provisions. Over time, the policy may accumulate cash value. The amount available depends on factors such as:", items: [
        'Your policy type.', 'Your age when coverage begins.', 'Premium structure.', 'Policy guarantees.', 'Participating or non-participating features.', 'Policy duration.',
      ] },
      colB: { heading: 'Can You Access the Cash Value? Depending on the policy, you may have access to cash value through options such as:', items: [
        'Policy loans.', 'Withdrawals, where permitted.', 'Other contractual options available from the insurer.',
      ] },
      note: "Accessing cash value may reduce the death benefit or affect the policy's performance. Policy loans generally involve interest and can have tax consequences if the policy is surrendered or lapses with an outstanding loan. Withdrawals and other transactions may also have tax implications. It is important to understand these consequences before accessing policy values.",
    } },
    { type: 'cards', props: {
      bg: 'grey', title: 'Participating vs Non-Participating Whole Life Insurance', cols: 2,
      text: ['Whole life insurance policies may be participating or non-participating.', 'Understanding the difference is important when comparing products.'],
      cards: [
        { icon: '📊', title: 'Participating Whole Life Insurance', desc: "A participating whole life policy allows eligible policyholders to participate in the experience of the insurer's participating account through potential policy dividends. Dividends are not guaranteed. If declared, dividends may be used in different ways depending on the policy. Common dividend options may include: cash payments; premium reductions; accumulation with the insurer; purchasing paid-up additional insurance. Paid-up additional insurance may increase the policy's death benefit and cash value. The actual options depend on the insurer and policy contract." },
        { icon: '🔒', title: 'Non-Participating Whole Life Insurance', desc: "A non-participating whole life policy does not participate in the insurer's participating account and does not receive participating policy dividends. Depending on the contract, it may still provide guaranteed premiums, a guaranteed death benefit and guaranteed cash values." },
      ],
      closing: 'Important Difference: Participating policies may offer additional value through dividends, but these dividends are not guaranteed. When comparing policies, distinguish between guaranteed values and illustrated or projected values.',
    } },
    { type: 'checklist', props: {
      title: 'Guaranteed Values vs Illustrated Values',
      text: 'Understanding the difference between guarantees and projections is essential when evaluating whole life insurance.',
      colA: { heading: 'Guaranteed Values: Guaranteed values are contractual amounts the insurer is obligated to provide when the policy conditions are met. Depending on the policy, these may include:', items: [
        'Guaranteed premiums.', 'Guaranteed cash values.', 'Guaranteed death benefit.',
      ] },
      colB: { heading: 'Illustrated or Projected Values: Illustrated values may show how a policy could perform under certain assumptions. For participating policies, illustrations may include projected dividends. These projections are not guaranteed and may change over time.', items: [] },
    } },
    { type: 'bullets', props: {
      bg: 'beige', title: 'What Should You Review?',
      text: 'Before purchasing whole life insurance, understand:',
      items: ['What is guaranteed?', 'What is based on assumptions?', 'How are dividends determined?', 'What happens if dividends are lower than illustrated?', "What are the policy's surrender values?", 'What are the costs of accessing cash value?'],
      closing: 'At Finance With Preet, we believe understanding the guaranteed and non-guaranteed components is an important part of making an informed decision.',
    } },
    { type: 'cards', props: {
      title: 'Who Should Consider Whole Life Insurance?',
      text: 'Whole life insurance may be worth exploring when lifelong protection and long-term planning are important priorities.',
      cards: [
        { icon: '♾️', title: 'Individuals Seeking Lifelong Protection', desc: 'If you want coverage designed to remain in place throughout your lifetime, whole life insurance may be worth considering.' },
        { icon: '👨‍👩‍👧', title: 'Parents Planning for Their Family', desc: 'Some parents consider permanent insurance as part of a longer-term strategy for family protection and legacy planning.' },
        { icon: '📜', title: 'Individuals With Estate Planning Goals', desc: 'Whole life insurance may provide funds to help beneficiaries manage certain estate-related financial responsibilities.' },
        { icon: '📅', title: 'Individuals With Long-Term Financial Commitments', desc: 'Some financial obligations may continue beyond retirement. Permanent insurance may be considered when long-term protection is required.' },
        { icon: '💰', title: 'Individuals Interested in Cash Value', desc: 'If you are interested in a policy that may accumulate cash value over time, whole life insurance may be one option to explore.' },
      ],
      closing: "Its suitability depends on your financial objectives, affordability and the policy's contractual features.",
    } },
    { type: 'bullets', props: {
      bg: 'grey', title: 'Whole Life Insurance for Estate and Legacy Planning',
      text: 'Whole life insurance can be considered as part of a broader estate and legacy planning strategy. Its lifelong coverage may help provide a death benefit to beneficiaries when the insured person passes away. Depending on your circumstances, this may support:',
      items: ['Providing financial support to family members.', 'Helping beneficiaries manage estate-related expenses.', 'Leaving a financial legacy for children or grandchildren.', 'Supporting charitable giving objectives.', 'Addressing certain estate liquidity needs.'],
    } },
    { type: 'text', props: {
      bg: 'grey', title: 'Why Estate Liquidity Matters',
      text: [
        'When someone passes away, their estate may have financial obligations such as taxes, debts, professional fees and other expenses.',
        'A life insurance death benefit may help provide liquidity to address these responsibilities.',
        'However, the actual estate-planning benefits depend on policy ownership, beneficiary designations, tax circumstances and applicable laws.',
      ],
      callout: 'Whole life insurance should be coordinated with your broader estate plan.',
    } },
    { type: 'table', props: {
      title: 'Whole Life Insurance vs Term Life Insurance vs Universal Life Insurance',
      text: 'Each type of life insurance serves different financial objectives.',
      columns: ['Feature', 'Term Life', 'Whole Life', 'Universal Life'],
      rows: [
        ['Coverage duration', 'Specific period', 'Designed for lifetime', 'Designed for lifetime'],
        ['Premium structure', 'Generally lower initially', 'Often fixed, depending on policy', 'May offer flexibility'],
        ['Cash value', 'No cash value in standard policies', 'Yes, according to policy guarantees and features', 'Yes, subject to policy performance and charges'],
        ['Investment component', 'No', 'Not directly policyholder-directed; participating policies may receive dividends', 'Investment account options'],
        ['Guarantees', 'Depend on contract', 'Contractual guarantees may apply', 'Depend on contract'],
        ['Common purpose', 'Temporary protection', 'Lifelong protection and long-term planning', 'Lifelong protection with investment flexibility'],
      ],
      note: 'There is no universally better type of life insurance. The right choice depends on your protection needs, financial circumstances, budget and long-term objectives.',
    } },
    { type: 'cards', props: {
      bg: 'beige', title: 'What Affects the Cost of Whole Life Insurance?',
      text: 'Whole life insurance premiums are influenced by several factors.',
      cards: [
        { icon: '🎂', title: 'Age', desc: 'Your age when you apply can affect the cost of coverage.' },
        { icon: '🩺', title: 'Health and Medical History', desc: 'Insurers assess your medical history, current health and other relevant underwriting information.' },
        { icon: '🚭', title: 'Smoking Status', desc: 'Smoking and certain nicotine or tobacco use classifications can affect premiums.' },
        { icon: '💰', title: 'Coverage Amount', desc: 'Higher death benefit amounts generally require higher premiums.' },
        { icon: '🗓️', title: 'Premium Payment Structure', desc: 'Some policies require premiums throughout your lifetime, while others offer limited-pay arrangements. The payment structure affects the premium amount and payment duration.' },
        { icon: '➕', title: 'Policy Features', desc: 'Participating features, optional benefits and additional coverage may affect the cost.' },
        { icon: '🏢', title: 'Insurer and Product Design', desc: 'Different insurers may offer different guarantees, cash value structures, premium schedules and policy features.' },
      ],
      closing: "The actual premium and benefits depend on the insurer's underwriting decision and policy contract.",
    } },
    { type: 'cards', props: {
      title: 'Important Things to Consider Before Buying Whole Life Insurance',
      text: ['Whole life insurance is a long-term financial commitment.', 'Before purchasing a policy, consider the following.'],
      cards: [
        { icon: '💵', title: 'Long-Term Affordability', desc: 'Can you comfortably maintain the premiums over the required payment period?' },
        { icon: '⚖️', title: 'Guaranteed vs Non-Guaranteed Values', desc: 'Understand which benefits are guaranteed and which depend on dividends or other assumptions.' },
        { icon: '📈', title: 'Cash Value Growth', desc: 'Review the guaranteed cash value schedule and understand how the policy builds value over time.' },
        { icon: '🔓', title: 'Access to Cash Value', desc: 'Understand policy loans, withdrawals, surrender values, interest charges and potential tax consequences.' },
        { icon: '🗓️', title: 'Premium Payment Period', desc: 'Determine whether premiums are payable for life or for a defined number of years.' },
        { icon: '🛡️', title: 'Death Benefit Structure', desc: 'Understand the death benefit and how it may be affected by loans, withdrawals, dividends and other policy transactions.' },
        { icon: '📄', title: 'Surrender Charges and Policy Costs', desc: 'Review any applicable charges and the financial implications of cancelling the policy, particularly in the early years.' },
        { icon: '👥', title: 'Beneficiary and Ownership Structure', desc: 'Consider how the policy should be owned and who should receive the death benefit. The appropriate structure may depend on your family situation and estate-planning objectives.' },
      ],
    } },
    { type: 'steps', props: {
      bg: 'beige', title: 'How Finance With Preet Can Help',
      text: 'Whole life insurance should be evaluated as part of your overall financial strategy. At Finance With Preet, we help you understand the product, assess your protection needs and explore available options.',
      steps: [
        { title: 'Understand Your Financial Goals', desc: 'We discuss your family responsibilities, financial commitments, long-term objectives and existing insurance coverage.' },
        { title: 'Identify Your Protection Needs', desc: 'We assess the amount and duration of coverage that may be appropriate.' },
        { title: 'Review Available Whole Life Options', desc: 'We explain relevant policy features, premium structures, guarantees, cash values and participating options where available.' },
        { title: 'Understand the Financial Illustration', desc: 'We help you distinguish between guaranteed and non-guaranteed values so you can understand the policy being considered.' },
        { title: 'Application and Policy Review', desc: 'If you decide to proceed, we guide you through the application process and help you understand the issued policy.' },
      ],
      cta: { label: 'Book a Whole Life Insurance Review', href: REVIEW },
    } },
    { type: 'faq', props: {
      bg: 'grey', title: 'Frequently Asked Questions About Whole Life Insurance',
      items: [
        { q: 'What is whole life insurance?', a: "Whole life insurance is a type of permanent life insurance designed to provide lifelong coverage, subject to the policy's terms and conditions.\n\nIt may also accumulate cash value over time." },
        { q: 'Does whole life insurance build cash value?', a: "Yes. Whole life policies generally include a cash value component.\n\nThe amount and growth depend on the policy's guarantees and features." },
        { q: 'Is whole life insurance permanent?', a: 'Whole life insurance is designed to provide lifelong coverage, provided the policy remains in force and its contractual requirements are met.' },
        { q: 'Are whole life insurance premiums guaranteed?', a: 'Many whole life policies offer guaranteed premiums.\n\nHowever, you should review the specific policy contract to understand the premium guarantees and payment requirements.' },
        { q: 'What is participating whole life insurance?', a: "Participating whole life insurance allows eligible policyholders to participate in the insurer's participating account through potential dividends.\n\nDividends are not guaranteed." },
        { q: 'Are whole life insurance dividends guaranteed?', a: "No. Participating policy dividends are not guaranteed.\n\nThey depend on the insurer's participating account experience and dividend decisions." },
        { q: 'Can I withdraw money from my whole life insurance policy?', a: 'Depending on the contract, you may be able to access cash value through withdrawals or policy loans.\n\nThese transactions may reduce the death benefit and can have tax implications.' },
        { q: 'Can I borrow against my whole life insurance?', a: 'Some policies allow policy loans against available cash value.\n\nInterest is generally charged, and an outstanding loan can affect the death benefit and policy values.' },
        { q: 'What happens if I stop paying my whole life insurance premiums?', a: "The outcome depends on the policy's payment structure and available non-forfeiture options.\n\nDepending on the contract, the policy may have options such as reduced paid-up insurance or other arrangements.\n\nYou should understand these options before discontinuing premiums." },
        { q: 'Is whole life insurance better than term life insurance?', a: 'Neither is automatically better.\n\nTerm life insurance is generally designed for temporary protection, while whole life insurance is designed for lifelong coverage and may accumulate cash value.\n\nThe appropriate choice depends on your financial needs and priorities.' },
        { q: 'What is the difference between whole life and universal life insurance?', a: 'Whole life insurance generally follows a more structured premium and cash value design with contractual guarantees.\n\nUniversal life insurance combines permanent coverage with an investment account component and may offer more flexibility in premium payments and investment choices, subject to policy requirements.' },
        { q: 'Is the whole life insurance death benefit taxable in Canada?', a: 'A death benefit paid directly to a named individual beneficiary is generally received tax-free.\n\nDifferent considerations may apply depending on ownership, beneficiary designation and other policy circumstances.' },
        { q: 'Can I purchase whole life insurance for my child?', a: 'Some insurers offer permanent life insurance products for children.\n\nEligibility, coverage amounts, ownership arrangements and product features depend on the insurer.' },
      ],
    } },
    { type: 'cards', props: {
      title: 'Explore Other Life Insurance Options',
      text: ['Whole life insurance is one of the permanent life insurance solutions available.', 'Depending on your financial objectives, you may also want to explore other coverage options.'],
      cards: [
        { icon: '⏱️', title: 'Term Life Insurance', desc: 'Explore temporary financial protection designed to help cover responsibilities such as mortgage payments, income replacement and family expenses.', to: '/financial-protection/life-insurance/term-life-insurance', linkText: 'Explore Term Life Insurance' },
        { icon: '📈', title: 'Universal Life Insurance', desc: 'Learn about permanent life insurance that combines lifelong coverage with an investment account component.', to: '/financial-protection/life-insurance/universal-life-insurance', linkText: 'Explore Universal Life Insurance' },
        { icon: '🛡️', title: 'Life Insurance', desc: 'Return to the main Life Insurance page to understand the different coverage options.', to: '/financial-protection/life-insurance', linkText: 'Explore Life Insurance' },
      ],
    } },
  ],
}
