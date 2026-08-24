// Content for the Financial Protection subpages, rendered by InsuranceSub.jsx via the shared block components.
export const insurancePages = {

  'life-insurance': {
    finalCta: { title: 'Protect What Matters Most', text: 'Let’s build a life insurance strategy that gives your family confidence, whatever happens.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Life Insurance',
        title: 'Protect Your Family’s Financial Future',
        text: 'Life insurance can help ensure your loved ones have the financial support to maintain their lifestyle, pay off debts, and work toward their future goals if you’re no longer there to provide for them.',
        primaryCta: 'Book a Protection Review', primaryHref: '/booking',
        secondaryCta: 'Start My Protection Assessment', secondaryHref: '/protection-assessment',
        image: 'https://images.unsplash.com/photo-1591382696684-3407a19d7c15?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'What Can Life Insurance Help Cover?',
        cols: 4,
        cards: [
          { icon: '🏠', title: 'Mortgage & Debt', desc: 'Help ensure your family isn’t left carrying your mortgage or other debts.' },
          { icon: '👨‍👩‍👧', title: 'Income Replacement', desc: 'Replace your income so your family can maintain their lifestyle.' },
          { icon: '🎓', title: 'Children’s Education', desc: 'Help protect funding for your children’s future education.' },
          { icon: '🕯️', title: 'Final Expenses', desc: 'Cover funeral costs and other final expenses without added financial stress.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Types of Life Insurance',
        text: 'The right structure depends on your goals, budget, and how long you need coverage.',
        cards: [
          { title: 'Term Life Insurance', desc: 'Coverage for a specific period (10, 20, 30 years) — often the most cost-effective option for pure protection.' },
          { title: 'Whole Life Insurance', desc: 'Permanent coverage that lasts your lifetime, often with a cash value component.' },
          { title: 'Universal Life Insurance', desc: 'Permanent coverage with flexible premiums and an investment component.' },
        ],
      } },
      { type: 'faq', props: { title: 'Life Insurance FAQ', items: [
        { q: 'How much life insurance do I need?', a: 'It depends on your debts, income, number of dependents, and long-term goals. A needs analysis helps identify the right amount — not simply the maximum you could buy.' },
        { q: 'Term or permanent — which is right for me?', a: 'Term insurance is generally more affordable and suits most families protecting income and debt during specific years. Permanent insurance may suit estate planning or lifelong needs.' },
        { q: 'Can I get coverage if I already have a policy elsewhere?', a: 'Yes — we offer free policy reviews to check whether your existing coverage is adequate and competitively priced.' },
      ] } },
    ],
  },

  'critical-illness-insurance': {
    finalCta: { title: 'Prepare for Life’s Unexpected Moments', text: 'Critical illness coverage can help reduce the financial pressure so you can focus on recovery.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Critical Illness Insurance',
        title: 'Help Manage the Financial Impact of a Serious Illness',
        text: 'A serious illness can create financial challenges on top of emotional ones. Critical illness insurance provides a lump-sum payment upon diagnosis of a covered condition, giving you the flexibility to focus on recovery rather than finances.',
        primaryCta: 'Book a Protection Review', primaryHref: '/booking',
        secondaryCta: 'Start My Protection Assessment', secondaryHref: '/protection-assessment',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'How the Payout Can Help',
        cols: 4,
        cards: [
          { icon: '💵', title: 'Replace Lost Income', desc: 'Cover expenses while you’re unable to work during treatment and recovery.' },
          { icon: '🏥', title: 'Medical & Treatment Costs', desc: 'Help pay for treatments or care not covered by provincial health plans.' },
          { icon: '🏠', title: 'Keep Up With Bills', desc: 'Continue mortgage and everyday household payments without added stress.' },
          { icon: '✈️', title: 'Flexibility', desc: 'Use the lump sum however you need — travel for treatment, home modifications, or family support.' },
        ],
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'What Conditions Are Typically Covered?',
        text: 'Policies commonly cover conditions such as cancer, heart attack, and stroke, along with a range of other serious illnesses depending on the insurer. Coverage details, definitions, and waiting periods vary by policy — we’ll walk you through exactly what’s included before you decide.',
      } },
      { type: 'faq', props: { title: 'Critical Illness Insurance FAQ', items: [
        { q: 'How is critical illness insurance different from disability insurance?', a: 'Critical illness pays a lump sum upon diagnosis of a covered condition, while disability insurance replaces a portion of your income while you’re unable to work.' },
        { q: 'Can I have both critical illness and life insurance?', a: 'Yes — many families combine both for more complete protection against different types of risk.' },
      ] } },
    ],
  },

  'disability-insurance': {
    finalCta: { title: 'Protect Your Income When You Need It Most', text: 'Let’s make sure your family’s financial foundation stays steady if you’re unable to work.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Disability Insurance',
        title: 'Protect Your Income When You’re Unable to Work',
        text: 'Your income powers your family’s everyday life — mortgage payments, groceries, education, and retirement savings. Disability insurance helps replace a portion of your income if illness or injury prevents you from working.',
        primaryCta: 'Book a Protection Review', primaryHref: '/booking',
        secondaryCta: 'Start My Protection Assessment', secondaryHref: '/protection-assessment',
        image: 'https://images.unsplash.com/photo-1576765607924-3f7b1c9ce13f?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'Why Disability Insurance Matters',
        cols: 3,
        cards: [
          { icon: '📊', title: 'The Risk Is Real', desc: 'A disability lasting more than 90 days can happen to anyone at any age — often with little warning.' },
          { icon: '🏛️', title: 'Government Benefits Aren’t Enough', desc: 'Programs like EI sickness benefits or CPP disability typically cover only a fraction of lost income, for a limited time.' },
          { icon: '💼', title: 'Your Employer Plan May Fall Short', desc: 'Group coverage through work often ends if you leave your job, and may not fully replace your income.' },
        ],
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'Employee, Business Owner, or Self-Employed?',
        text: 'The right disability insurance strategy can look different depending on your employment situation. Employees may top up group coverage; business owners and the self-employed often need a personal policy since there’s no employer plan to fall back on. We’ll help you understand what fits your circumstances.',
      } },
      { type: 'faq', props: { title: 'Disability Insurance FAQ', items: [
        { q: 'How much of my income can be covered?', a: 'Policies typically cover a percentage of your income (often up to 60–70%), subject to the insurer’s limits and your application.' },
        { q: 'Does disability insurance cover mental health conditions?', a: 'Many policies do provide coverage for mental health–related disabilities, though terms vary by insurer — we’ll review the details with you.' },
      ] } },
    ],
  },

  'super-visa-insurance': {
    finalCta: { title: 'Bringing Family to Canada?', text: 'Let’s make sure your visiting parents or grandparents are properly protected.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Super Visa & Visitors Insurance',
        title: 'Meet Super Visa Requirements While Protecting Your Family',
        text: 'If you’re inviting parents or grandparents to Canada, Super Visa insurance is a program requirement — and visitors insurance provides important protection for other guests. We’ll help you find coverage that meets the requirements and gives real peace of mind.',
        primaryCta: 'Book a Protection Review', primaryHref: '/booking',
        secondaryCta: 'Start My Protection Assessment', secondaryHref: '/protection-assessment',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'What Super Visa Insurance Must Include',
        cols: 3,
        cards: [
          { icon: '💰', title: 'Minimum Coverage', desc: 'Must provide at least $100,000 in emergency medical coverage, per current program requirements.' },
          { icon: '🇨🇦', title: 'Valid in Canada', desc: 'Purchased from a Canadian insurance company and valid for at least one year from entry.' },
          { icon: '✅', title: 'Proof of Payment', desc: 'The visa applicant must show it has already been paid for — not just quoted.' },
        ],
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'Visitors to Canada Insurance',
        text: 'For visiting family or friends who don’t require a Super Visa, visitors insurance still provides important protection against unexpected medical costs while they’re in Canada — since provincial health plans generally don’t cover visitors. We’ll help you compare coverage levels and deductibles to find the right fit for their trip.',
      } },
      { type: 'faq', props: { title: 'Super Visa & Visitors Insurance FAQ', items: [
        { q: 'How long does Super Visa insurance need to last?', a: 'It must be valid for a minimum of one year from the date of entry into Canada, per current program rules.' },
        { q: 'Can pre-existing medical conditions be covered?', a: 'Some plans offer coverage for stable pre-existing conditions — this affects pricing and should be reviewed carefully before purchase.' },
      ] } },
    ],
  },

  'childrens-insurance': {
    finalCta: { title: 'Give Your Child a Head Start', text: 'A small policy today can provide lifelong protection and lower future costs.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Children’s Insurance',
        title: 'Help Provide Lifelong Financial Protection From an Early Age',
        text: 'Children’s life insurance can lock in low rates while your child is young and healthy, provide a foundation of coverage that grows with them, and offer protection against the unexpected — all while typically costing far less than adult coverage.',
        primaryCta: 'Book a Protection Review', primaryHref: '/booking',
        secondaryCta: 'Start My Protection Assessment', secondaryHref: '/protection-assessment',
        image: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'Why Consider Coverage Early',
        cols: 3,
        cards: [
          { icon: '💰', title: 'Lower, Locked-In Rates', desc: 'Premiums are typically much lower when purchased young, and can be locked in for life.' },
          { icon: '🩺', title: 'Coverage Regardless of Future Health', desc: 'Once approved, coverage generally continues even if your child later develops a health condition.' },
          { icon: '📈', title: 'Potential Cash Value Growth', desc: 'Certain permanent policies can build cash value your child could access later in life.' },
        ],
      } },
      { type: 'faq', props: { title: 'Children’s Insurance FAQ', items: [
        { q: 'At what age can I get insurance for my child?', a: 'Many insurers offer coverage starting as young as a few weeks old, depending on the product.' },
        { q: 'Can my child take over the policy as an adult?', a: 'Yes — most children’s policies are designed to transfer ownership to your child once they reach adulthood.' },
      ] } },
    ],
  },

  'health-dental-insurance': {
    finalCta: { title: 'Cover the Gaps Government Plans Leave Behind', text: 'Let’s find health and dental coverage that fits your family and budget.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Health & Dental Insurance',
        title: 'Help Cover Essential Healthcare Expenses',
        text: 'Provincial health plans don’t cover everything — prescription drugs, dental care, vision, physiotherapy, and more can add up quickly. Health and dental insurance helps fill those gaps so an unexpected expense doesn’t become a financial burden.',
        primaryCta: 'Book a Protection Review', primaryHref: '/booking',
        secondaryCta: 'Start My Protection Assessment', secondaryHref: '/protection-assessment',
        image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'What Can Be Covered',
        cols: 4,
        cards: [
          { icon: '💊', title: 'Prescription Drugs', desc: 'Help cover the cost of medications not fully covered by provincial plans.' },
          { icon: '🦷', title: 'Dental Care', desc: 'Cleanings, fillings, and other dental procedures for you and your family.' },
          { icon: '👓', title: 'Vision Care', desc: 'Eye exams, glasses, and contact lenses.' },
          { icon: '🧘', title: 'Paramedical Services', desc: 'Physiotherapy, massage therapy, chiropractic care, and more.' },
        ],
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'Who Is This For?',
        text: 'Health and dental insurance is especially valuable for self-employed individuals and business owners without employer coverage, families between jobs, and retirees who’ve lost workplace benefits. We’ll help you compare plans and find one that fits your household’s needs and budget.',
      } },
      { type: 'faq', props: { title: 'Health & Dental Insurance FAQ', items: [
        { q: 'I’m self-employed — can I still get coverage?', a: 'Yes — there are individual and business-owner health and dental plans designed specifically for those without employer coverage.' },
        { q: 'Are pre-existing conditions covered?', a: 'It depends on the plan and condition — we’ll walk through the details with you before you commit to a policy.' },
      ] } },
    ],
  },
}
