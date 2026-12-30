const BOOK = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'Education Planning Canada | Save for Your Child’s Future',
  metaDescription: 'Plan for your child’s future education with a clear savings strategy. Explore RESP contributions, government grants, investment options and education planning in Canada.',
  finalCta: {
    title: 'Start Planning for Their Future Today',
    text: ['Your child’s education may be years away, but preparing financially can start now.', 'Let’s discuss your family’s education savings goals and build a strategy that fits your financial priorities.'],
    primaryLabel: 'Book a Wealth Planning Consultation', primaryHref: BOOK,
    secondaryLabel: 'Explore Wealth Planning', secondaryHref: '/wealth-planning',
  },
  sections: [
    { type: 'hero', props: {
      badge: 'Education Planning',
      title: 'Plan Today for Your Child’s Education Tomorrow',
      text: [
        'Your child’s education can be one of the most important financial goals you’ll prepare for as a family.',
        'Starting early with a thoughtful savings strategy can help you build an education fund, take advantage of available government incentives and prepare for future education expenses.',
        'Whether your child is a newborn, in elementary school or approaching university, having a plan can make the journey more manageable.',
      ],
      primaryCta: 'Explore Education Plans', primaryHref: '#content',
      secondaryCta: 'Learn About RESP', secondaryHref: '/wealth-planning/resp',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1400&q=80',
    } },
    { type: 'cards', props: {
      label: 'Why Education Planning Matters', title: 'Give Their Future a Financial Head Start',
      text: [
        'The cost of post-secondary education can include much more than tuition. Books, accommodation, transportation, food and other living expenses can add to the overall financial commitment.',
        'Planning ahead gives you more time to prepare for these costs rather than relying entirely on savings when your child is ready to pursue further education.',
      ],
      cols: 4,
      cards: [
        { icon: '⏰', title: 'Start Early', desc: 'Starting sooner gives you more time to contribute and allows potential investment earnings to accumulate.' },
        { icon: '📅', title: 'Build Consistently', desc: 'Regular contributions can help make education savings a manageable part of your household budget.' },
        { icon: '🎁', title: 'Take Advantage of Government Incentives', desc: 'Eligible families may receive government grants and benefits that add to their education savings.' },
        { icon: '🎓', title: 'Prepare With Confidence', desc: 'A clear savings target can help you understand what you may need and how to work toward it.' },
      ],
    } },
    { type: 'cards', props: {
      label: 'How Much Should You Save?', title: 'Start With Your Child’s Future Education Goals',
      text: [
        'Before deciding how much to contribute, consider the type of education your child may pursue and the expenses you may need to cover.',
        'Education costs will vary depending on the institution, program, location and whether your child lives at home or away from home.',
        'What Should Your Education Savings Plan Consider?',
      ],
      cards: [
        { icon: '🏫', title: 'Tuition and Fees', desc: 'Estimate the potential cost of tuition and other institutional fees.' },
        { icon: '🏠', title: 'Accommodation', desc: 'Consider residence, rent and other housing expenses if your child studies away from home.' },
        { icon: '📚', title: 'Books and Supplies', desc: 'Allow for textbooks, technology, equipment and other course-related materials.' },
        { icon: '🚌', title: 'Transportation', desc: 'Consider commuting, public transit or travel between home and school.' },
        { icon: '🍎', title: 'Living Expenses', desc: 'Include food, personal expenses and other day-to-day costs.' },
        { icon: '🗓️', title: 'Education Timeline', desc: 'Estimate when your child may begin post-secondary education and how long you have to save.' },
      ],
      closing: 'You don’t need to have the entire education cost figured out today. Start with a reasonable savings target and review it as your child grows and your family’s circumstances change.',
    } },
    { type: 'rich', props: {
      label: 'The RESP: A Foundation for Education Savings', title: 'Understand the Registered Education Savings Plan',
      text: [
        'An RESP is one of the main financial tools available to Canadian families saving for post-secondary education.',
        'It allows contributions to grow tax-deferred inside the plan, while eligible beneficiaries may receive government education savings incentives.',
      ],
      parts: [
        { heading: 'Why Consider an RESP?', items: [
          'Access to the Canada Education Savings Grant (CESG).',
          'Potential eligibility for the Canada Learning Bond (CLB).',
          'Tax-deferred investment growth within the plan.',
          'Education savings for qualifying post-secondary programs.',
          'Options for individual and family RESP arrangements.',
        ] },
      ],
      closing: [
        'Understanding Government Support',
        'The basic Canada Education Savings Grant generally matches 20% of eligible contributions, up to $500 per year and $7,200 over the beneficiary’s lifetime.',
        'Eligible families may also qualify for additional grant amounts and the Canada Learning Bond.',
      ],
      cta: { label: 'Understand How an RESP Works →', href: '/wealth-planning/resp' },
    } },
    { type: 'rich', props: {
      label: 'How Much Should You Contribute?', title: 'Build a Contribution Strategy That Fits Your Family',
      text: [
        'Your education savings plan should be realistic and sustainable.',
        'The amount you contribute will depend on your household budget, your child’s age, your savings target and the government incentives available.',
      ],
      parts: [
        { heading: 'Example: Regular RESP Contributions', table: {
          columns: ['Monthly Contribution', 'Annual Contribution', 'Basic CESG at 20%', 'Total Annual Addition'],
          rows: [
            ['$50', '$600', '$120', '$720'],
            ['$100', '$1,200', '$240', '$1,440'],
            ['$150', '$1,800', '$360', '$2,160'],
            ['$208.33', '$2,500', '$500', '$3,000'],
            ['$250', '$3,000', '$500', '$3,500'],
          ],
        }, note: 'Illustrations assume the beneficiary is eligible for the basic CESG and has sufficient grant room. They exclude additional grants and investment returns.' },
      ],
      closing: [
        'A Consistent Approach Can Help',
        'You don’t necessarily need to make a large contribution all at once.',
        'Monthly, biweekly or annual contributions can help you establish a savings routine that works with your income.',
      ],
      cta: { label: 'Explore RESP Contribution Options →', href: '/wealth-planning/resp' },
    } },
    { type: 'rich', props: {
      label: 'Investing for Your Child’s Education', title: 'Give Your Education Savings a Strategy',
      text: [
        'An education savings plan should consider not only how much you contribute, but also how the money is invested.',
        'Your investment approach should reflect your child’s age, the expected withdrawal timeline and your comfort with investment risk.',
      ],
      parts: [
        { heading: 'Different Stages of Education Investing', cols: 3, cards: [
          { title: 'Early Childhood', text: 'When your child is young, you may have a longer investment horizon. Depending on your circumstances, a diversified growth-oriented portfolio may be considered.' },
          { title: 'School Years', text: 'As your child gets older, review the investment mix and consider whether the level of risk remains appropriate.' },
          { title: 'Approaching Post-Secondary Education', text: 'As withdrawals get closer, protecting funds needed for upcoming education expenses may become increasingly important.' },
        ] },
        { heading: 'Investment Considerations', itemStyle: 'chips', items: ['Time horizon', 'Risk tolerance', 'Diversification', 'Asset allocation', 'Investment fees', 'Liquidity requirements', 'Expected withdrawal schedule'] },
      ],
      closing: 'Investment returns are not guaranteed. The value of investments can rise or fall, and an appropriate investment strategy should be reviewed as your circumstances change.',
    } },
    { type: 'cards', props: {
      label: 'Planning for More Than One Child', title: 'Build an Education Strategy for Your Growing Family',
      text: [
        'If you have more than one child, education planning may require additional coordination.',
        'You may need to consider different ages, education timelines and savings requirements.',
        'What Should You Consider?',
      ],
      cards: [
        { icon: '👶', title: 'Different Starting Ages', desc: 'A younger child may have more time for contributions and investment growth than an older child.' },
        { icon: '⚖️', title: 'Contribution Allocation', desc: 'Decide how much of your household savings should be allocated toward each child’s education.' },
        { icon: '🗂️', title: 'RESP Structure', desc: 'Consider whether individual RESP accounts or a family RESP may be appropriate.' },
        { icon: '🎁', title: 'Grant Opportunities', desc: 'Review how available government grants may apply to each beneficiary.' },
        { icon: '👨‍👩‍👧', title: 'Balancing Family Goals', desc: 'Make sure education savings fit alongside your mortgage, emergency savings, retirement and other financial priorities.' },
      ],
      closing: 'An education savings strategy should support your family as a whole. It should not place unnecessary pressure on your current financial needs or other long-term goals.',
    } },
    { type: 'rich', props: {
      label: 'What If Your Child Doesn’t Attend University?', title: 'Education Planning Should Allow for Different Paths',
      text: [
        'Post-secondary education does not always mean attending university.',
        'Your child may choose a college, trade school, apprenticeship or another qualifying educational program.',
        'An RESP may support a range of eligible post-secondary education pathways, subject to applicable program and institution requirements.',
        'If your child does not pursue an eligible program, there may be other options for managing the RESP, including changing the beneficiary or transferring eligible amounts, depending on the circumstances.',
      ],
      closing: [
        'Education Planning Is About Possibilities',
        'Your savings strategy should provide flexibility while respecting the rules of the accounts and investments you use.',
      ],
      cta: { label: 'Learn About RESP Withdrawal Options →', href: '/wealth-planning/resp' },
    } },
    { type: 'cards', props: {
      label: 'Balancing Education Savings With Other Financial Goals', title: 'Your Child’s Education Is Important. So Is Your Family’s Financial Future.',
      text: [
        'Education savings are one part of your overall financial picture.',
        'While preparing for your child’s education, it’s also important to consider your own financial security.',
      ],
      cols: 4,
      cards: [
        { icon: '🏠', title: 'First Home Savings', desc: 'If you’re preparing to purchase a home, balance your down payment savings with your education savings goals.', to: '/wealth-planning/first-home-savings', linkText: 'Explore First Home Savings' },
        { icon: '📈', title: 'Wealth Building', desc: 'Consider how your broader savings and investment strategy supports your family’s financial future.', to: '/wealth-planning/wealth-building', linkText: 'Explore Wealth Building' },
        { icon: '🌅', title: 'Retirement Planning', desc: 'Avoid sacrificing your retirement preparation entirely to fund future education expenses.', to: '/wealth-planning/retirement-planning', linkText: 'Explore Retirement Planning' },
        { icon: '💰', title: 'TFSA Planning', desc: 'A TFSA may provide additional flexibility for savings and investments beyond your RESP.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA' },
      ],
      closing: 'A well-rounded financial plan considers your child’s future while also protecting your family’s financial well-being today.',
    } },
    { type: 'steps', props: {
      label: 'How Finance With Preet Can Help', title: 'Turn Your Education Savings Goal Into a Plan',
      text: 'Every family has different financial priorities, timelines and savings capabilities. We can help you understand your education savings options and build a strategy that considers your family’s circumstances.',
      steps: [
        { title: 'Understand Your Options', desc: 'Learn about RESPs, government education savings incentives and other savings tools.' },
        { title: 'Create a Contribution Strategy', desc: 'Explore contribution amounts and schedules that fit your household budget.' },
        { title: 'Review Investment Options', desc: 'Understand how investment choices may align with your child’s education timeline and your risk tolerance.' },
        { title: 'Coordinate Your Financial Goals', desc: 'Consider education savings alongside homeownership, wealth building and retirement planning.' },
        { title: 'Review Your Progress', desc: 'Revisit your strategy as your child grows and your family’s financial circumstances change.' },
      ],
      cta: { label: 'Book a Wealth Planning Consultation', href: BOOK },
    } },
    { type: 'faq', props: {
      title: 'Education Planning FAQs',
      items: [
        { q: 'When should I start saving for my child’s education?', a: 'Starting early can provide more time for contributions, potential investment growth and government grants to accumulate. However, it is not too late to explore education savings options if your child is already older.' },
        { q: 'How much should I save for my child’s education in Canada?', a: 'The amount depends on your child’s expected education path, tuition, accommodation, living expenses and the number of years until post-secondary education. Start with an estimated target and develop a contribution strategy that fits your household budget.' },
        { q: 'What is the best way to save for a child’s education in Canada?', a: 'An RESP is a common starting point because eligible contributions may receive government grants and investment earnings accumulate tax-deferred. Other savings options, such as a TFSA, may complement your education savings strategy.' },
        { q: 'How does an RESP help pay for education?', a: 'An RESP allows you to save and invest for a beneficiary’s post-secondary education. Eligible beneficiaries can receive Educational Assistance Payments consisting of government grants and investment earnings, while original contributions can generally be withdrawn tax-free.' },
        { q: 'How much government grant can I receive for my child’s education?', a: 'The basic Canada Education Savings Grant provides 20% of eligible contributions, up to $500 annually and $7,200 over the beneficiary’s lifetime. Additional grant amounts may be available depending on family income and unused grant room.' },
        { q: 'Can I save for my child’s education without an RESP?', a: 'Yes. You can use other savings and investment accounts, including a TFSA or non-registered investments. However, these accounts do not provide the same RESP-specific government grants.' },
        { q: 'How much should I contribute to an RESP every month?', a: 'The contribution amount depends on your savings goal and household budget. For example, contributing approximately $208.33 per month adds up to $2,500 annually, which may attract the full $500 basic CESG if the beneficiary is eligible and sufficient grant room is available.' },
        { q: 'Can grandparents contribute toward a child’s education savings?', a: 'Yes. Grandparents can contribute to an RESP, subject to the plan’s terms and the beneficiary’s overall contribution limits. Coordinating contributions with parents can help avoid exceeding the lifetime contribution limit.' },
        { q: 'What if my child doesn’t attend university?', a: 'Your child may still qualify for RESP support if they attend another eligible post-secondary institution or program. If they do not pursue qualifying education, other options may be available under RESP rules, such as changing the beneficiary or transferring eligible amounts.' },
        { q: 'Should I prioritize education savings or retirement savings?', a: 'Both are important, but the right balance depends on your family’s circumstances. Education savings may benefit from starting early, while retirement planning is also important because retirement generally has fewer alternative funding options.' },
        { q: 'Can I use a TFSA alongside an RESP for education savings?', a: 'Yes. A TFSA can complement an RESP by providing additional flexibility for education-related expenses or other family financial goals. The two accounts have different tax treatment and contribution rules.' },
        { q: 'Is it possible to catch up on missed RESP contributions?', a: 'Yes, eligible families may be able to catch up on unused Canada Education Savings Grant room. The amount of grant available depends on the beneficiary’s age, previous contributions and applicable program rules.' },
      ],
    } },
  ],
}
