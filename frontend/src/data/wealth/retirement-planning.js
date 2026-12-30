const CONSULT = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'Retirement Planning Canada | Prepare for Your Future',
  metaDescription: 'Plan for retirement with a strategy built around your goals, savings and future income needs. Explore RRSP, TFSA and retirement planning options in Canada.',
  finalCta: {
    contact: true,
    title: 'Your Retirement Future Starts With a Plan',
    text: [
      'Whether retirement is years away or just around the corner, understanding your financial options can help you prepare with greater confidence.',
      "Let's review your goals and explore the steps that may help you work towards the retirement lifestyle you want.",
    ],
    primaryLabel: 'Book a Consultation', primaryHref: CONSULT,
  },
  journey: {
    title: 'Explore More Wealth Planning Resources',
    cols: 4,
    cards: [
      { icon: '🏠', title: 'First Home Savings', desc: 'Explore FHSA and other strategies to prepare financially for your first home.', to: '/wealth-planning/first-home-savings', linkText: 'Explore First Home Savings' },
      { icon: '🎓', title: 'Education Planning', desc: "Understand how RESP contributions and government incentives can support your child's future education.", to: '/wealth-planning/education-planning', linkText: 'Explore Education Planning' },
      { icon: '🌱', title: 'Wealth Building', desc: 'Learn how to build and manage an investment strategy around your long-term financial goals.', to: '/wealth-planning/wealth-building', linkText: 'Explore Wealth Building' },
      { icon: '🧭', title: 'Investment Planning', desc: 'Explore investment strategies, portfolio diversification and ways to align your investments with your financial objectives.', to: '/wealth-planning/investment-planning', linkText: 'Explore Investment Planning' },
    ],
  },
  sections: [
    { type: 'hero', props: {
      badge: 'Retirement Planning',
      title: 'Prepare Today for the Retirement You Want Tomorrow',
      text: [
        'Retirement is an important financial milestone. Having a plan can help you prepare for the lifestyle you want and the financial responsibilities you may face.',
        'Whether retirement is decades away or approaching soon, a clear strategy can help you understand how much to save, where to invest and how to create income for your future.',
      ],
      primaryCta: 'Book a Retirement Planning Consultation', primaryHref: CONSULT,
      secondaryCta: 'Explore Wealth Planning', secondaryHref: '/wealth-planning',
      image: 'https://images.unsplash.com/photo-1454418747937-bd95bb945625?w=1600&q=80',
    } },
    { type: 'rich', props: {
      label: 'Why Retirement Planning Matters', title: 'Retirement Is More Than Reaching a Savings Target',
      text: [
        'Retirement planning is about preparing financially for the next stage of your life.',
        'It involves understanding your future expenses, identifying potential sources of retirement income and developing a strategy to help your savings support your lifestyle.',
      ],
      parts: [{
        heading: 'A retirement plan can help you:',
        items: [
          'Estimate how much income you may need.',
          'Establish a realistic retirement savings target.',
          'Understand available retirement savings accounts.',
          'Build an investment strategy around your timeline.',
          'Prepare for inflation and changing expenses.',
          'Understand potential government and workplace retirement benefits.',
          'Develop a strategy for accessing your savings during retirement.',
        ],
      }],
      closing: [
        'The earlier you start planning, the more time you may have to build your retirement savings.',
        'However, it is never too late to review your financial position and develop a plan.',
      ],
    } },
    { type: 'cards', props: {
      label: 'Define Your Retirement Goals', title: 'What Does Retirement Look Like to You?',
      text: [
        'Retirement means different things to different people.',
        'Some people want to travel and explore new places. Others want to spend more time with family, pursue hobbies or simply enjoy greater flexibility in their daily lives.',
        'Your retirement strategy should begin with understanding the lifestyle you want.',
        'Consider These Important Questions',
      ],
      cards: [
        { icon: '⏰', title: 'When would you like to retire?', desc: 'Consider your preferred retirement age and whether you want to transition gradually or stop working completely.' },
        { icon: '📍', title: 'Where would you like to live?', desc: 'Your housing costs and lifestyle expenses may vary depending on where you plan to spend your retirement.' },
        { icon: '🧾', title: 'What will your monthly expenses look like?', desc: 'Consider housing, groceries, transportation, healthcare, travel, insurance and other personal expenses.' },
        { icon: '🤝', title: 'Will you have other financial responsibilities?', desc: 'You may still have a mortgage, financial support obligations or other commitments during retirement.' },
        { icon: '✈️', title: 'What financial flexibility would you like?', desc: 'Consider whether you want additional savings for travel, unexpected expenses or helping family members.' },
      ],
      closing: 'Understanding these priorities can help establish a retirement savings target that reflects your expectations.',
    } },
    { type: 'rich', props: {
      label: 'How Much Do You Need to Retire?', title: 'Build a Retirement Savings Target',
      text: [
        'There is no single retirement savings amount that works for everyone.',
        'The amount you need depends on your expected lifestyle, retirement age, existing savings, income sources and how long your retirement may last.',
        'A useful starting point is to estimate your expected retirement expenses.',
      ],
      parts: [
        {
          heading: 'Consider These Expense Categories',
          cols: 3,
          cards: [
            { title: '🏠 Housing', items: ['Mortgage or rent.', 'Property taxes.', 'Utilities.', 'Home maintenance and repairs.'] },
            { title: '🛒 Daily Living', items: ['Groceries.', 'Transportation.', 'Personal expenses.', 'Clothing and household costs.'] },
            { title: '🩺 Health and Protection', items: ['Prescription medications.', 'Dental and vision care.', 'Health and travel insurance.', 'Unexpected medical expenses.'] },
            { title: '🌴 Lifestyle', items: ['Travel and vacations.', 'Entertainment.', 'Hobbies and activities.', 'Family support and gifts.'] },
            { title: '💳 Financial Commitments', items: ['Outstanding debts.', 'Insurance premiums.', 'Emergency savings.', 'Other planned expenses.'] },
          ],
        },
        {
          heading: 'Your Retirement Income Gap',
          text: ['Once you estimate your retirement expenses, compare them with your expected retirement income.', 'Your income may come from:'],
          items: [
            'Government retirement benefits.',
            'Workplace pension plans.',
            'RRSP and RRIF savings.',
            'TFSA investments.',
            'Non-registered investments.',
            'Other personal savings and income sources.',
          ],
          callout: 'The difference between your expected expenses and available income can help identify how much additional retirement savings may be required.',
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'Understand Your Retirement Income Sources', title: 'Where Will Your Retirement Income Come From?',
      text: 'A retirement income strategy often combines several sources.',
      parts: [{
        cols: 2,
        cards: [
          { title: 'Canada Pension Plan (CPP)', text: ['CPP is a contributory public pension program that provides retirement benefits based on your contribution history and the age at which you begin receiving benefits.', 'Your estimated CPP entitlement can help you understand how much income you may receive during retirement.'] },
          { title: 'Old Age Security (OAS)', text: ['OAS is a federal government pension benefit that is generally based on age and Canadian residence history.', 'Eligibility, payment amounts and income-related recovery tax rules should be considered when estimating retirement income.'] },
          { title: 'Workplace Pension Plans', text: ['If you participate in a workplace pension plan, your retirement income may include benefits from that plan.', 'Understand whether your pension is defined benefit or defined contribution, along with the applicable terms.'] },
          { title: 'Personal Retirement Savings', text: 'Your personal savings may include:', items: ['Registered Retirement Savings Plans (RRSPs).', 'Registered Retirement Income Funds (RRIFs).', 'Tax-Free Savings Accounts (TFSAs).', 'Non-registered investment accounts.', 'Other eligible savings and investments.'] },
        ],
      }],
      closing: 'Understanding how these sources work together can help you develop a more coordinated retirement income strategy.',
    } },
    { type: 'cards', props: {
      label: 'Choose the Right Retirement Savings Accounts', title: 'Make Your Savings Work Toward Your Retirement Goals',
      text: [
        'Different investment accounts offer different tax treatments, contribution rules and withdrawal considerations.',
        'Choosing the right combination depends on your income, available contribution room, financial priorities and expected retirement tax situation.',
      ],
      cols: 4,
      cards: [
        { icon: '🏦', title: 'RRSP – Registered Retirement Savings Plan', desc: ['An RRSP is one of the main retirement savings tools available to Canadians.', 'Eligible contributions may be deducted from taxable income, while investment income generally remains tax-deferred inside the plan.', 'Withdrawals are generally included in taxable income.'], to: '/wealth-planning/rrsp', linkText: 'Explore RRSP and Retirement Planning' },
        { icon: '🌱', title: 'TFSA – Tax-Free Savings Account', desc: ['A TFSA can complement your retirement savings strategy.', 'Investment income and qualifying withdrawals are generally tax-free, making it a flexible option for different financial goals.'], to: '/wealth-planning/tfsa', linkText: 'Explore TFSA Planning' },
        { icon: '📊', title: 'Non-Registered Investment Accounts', desc: ['Non-registered accounts can provide additional investment flexibility when registered account contribution room has been used or when another account is not appropriate.', 'Investment income and realized gains may be taxable.'], to: '/wealth-planning/non-registered-investments', linkText: 'Explore Non-Registered Investments' },
        { icon: '💼', title: 'Workplace Pension Plans', desc: ['If your employer offers a pension plan, understand the contribution structure, employer contributions, investment options and retirement benefits.', 'A workplace pension may form an important part of your overall retirement strategy.'] },
      ],
      closing: ['Bottom Line', 'The right combination of accounts depends on your individual circumstances. No single account is automatically the best option for everyone.'],
    } },
    { type: 'rich', props: {
      label: 'Build Your Retirement Investment Strategy', title: 'Invest With Your Retirement Timeline in Mind',
      text: 'Your investment strategy should reflect how many years remain before retirement and how you expect to use your savings.',
      parts: [{
        cols: 3,
        cards: [
          { title: 'Early Career', text: ['If retirement is many years away, you may have more time to build savings and manage market fluctuations.', 'Consider:'], items: ['Establishing a regular savings habit.', 'Taking advantage of available employer pension contributions.', 'Understanding your RRSP and TFSA options.', 'Building a diversified investment portfolio.'] },
          { title: 'Mid-Career', text: ['As your income and financial responsibilities change, it may be appropriate to review your retirement savings strategy.', 'Consider:'], items: ['Increasing regular contributions where practical.', 'Reviewing your investment allocation.', 'Assessing your retirement savings progress.', 'Coordinating retirement savings with mortgage and family commitments.'] },
          { title: 'Approaching Retirement', text: ['As retirement gets closer, your focus may shift towards protecting your retirement income and preparing for withdrawals.', 'Consider:'], items: ['Reviewing your expected retirement expenses.', 'Understanding your CPP and OAS estimates.', 'Reviewing your investment risk and liquidity needs.', 'Planning how to access your registered and non-registered savings.'] },
        ],
      }],
      closing: 'Your investment strategy should evolve as your retirement timeline changes.',
    } },
    { type: 'rich', props: {
      label: 'Turning Retirement Savings Into Retirement Income', title: 'Saving for Retirement Is Only Part of the Plan',
      text: [
        'Once you reach retirement, your financial priorities may change from accumulating savings to generating sustainable income.',
        'This stage requires careful consideration of withdrawals, taxes, investment risk and how long your savings may need to last.',
      ],
      parts: [{
        cols: 2,
        cards: [
          { title: 'RRSP to RRIF', text: ['An RRSP generally needs to mature by the end of the year you turn 71.', 'One option is to transfer the funds to a Registered Retirement Income Fund (RRIF), which provides retirement income through scheduled withdrawals.', 'RRIF minimum withdrawal requirements generally begin in the year after the RRIF is established.', '[Explore RRIF](/wealth-planning/rrif)'] },
          { title: 'TFSA Withdrawals', text: ['Qualifying TFSA withdrawals are generally tax-free.', 'A TFSA can provide flexibility when managing retirement expenses and taxable income.'] },
          { title: 'Non-Registered Investments', text: ['Non-registered investments may provide another source of retirement income.', 'However, the tax treatment depends on the type of income or gains realized.'] },
          { title: 'Retirement Income Coordination', text: ['A retirement income strategy should consider how different income sources interact.', 'The timing and amount of withdrawals can affect taxable income and may influence income-tested benefits.'] },
        ],
      }],
      closing: 'Planning ahead can help you understand these considerations before retirement begins.',
    } },
    { type: 'cards', props: {
      label: 'Protect Your Retirement Plan', title: 'Prepare for the Unexpected',
      text: [
        'A retirement strategy should consider more than investment returns and savings targets.',
        'Unexpected expenses, inflation, market fluctuations and changes in family circumstances can affect your retirement plans.',
        'Consider these important areas:',
      ],
      cards: [
        { icon: '🛟', title: 'Emergency Savings', desc: 'Maintain accessible savings for unexpected expenses.' },
        { icon: '🛡️', title: 'Insurance Protection', desc: 'Review whether your life, health, critical illness or other insurance coverage remains appropriate as your financial responsibilities change.' },
        { icon: '💳', title: 'Debt Management', desc: 'Consider how outstanding mortgages, loans and other debts may affect your retirement cash flow.' },
        { icon: '📜', title: 'Estate Planning', desc: 'Review your will, powers of attorney, beneficiary designations and plans for transferring assets.' },
        { icon: '📈', title: 'Inflation', desc: 'Account for the possibility that everyday expenses may increase over the course of your retirement.' },
      ],
      closing: ['Bottom Line', 'A well-rounded retirement plan should consider both your future income and the financial risks that could affect it.'],
    } },
    { type: 'rich', props: {
      label: 'How Finance With Preet Can Help', title: 'A Retirement Strategy Built Around Your Financial Priorities',
      text: [
        'Retirement planning is not just about reaching a particular savings amount.',
        'It is about understanding your financial position, identifying your future income needs and developing a strategy that reflects the retirement lifestyle you want.',
      ],
      parts: [{
        heading: 'At Finance With Preet, retirement planning discussions may include:',
        items: [
          'Reviewing your current savings and investments.',
          'Understanding your retirement goals and preferred timeline.',
          'Exploring RRSP, TFSA and other investment account options.',
          'Reviewing your investment approach and risk profile.',
          'Understanding potential retirement income sources.',
          'Identifying areas that may require additional planning.',
          'Reviewing your strategy as your circumstances change.',
        ],
      }],
      closing: 'The objective is to help you make informed financial decisions as you prepare for retirement.',
      cta: { label: 'Book a Retirement Planning Consultation', href: CONSULT },
    } },
    { type: 'faq', props: { title: 'Retirement Planning FAQs', items: [
      { q: 'When should I start planning for retirement?', a: 'Ideally, retirement planning should begin early in your working life.\n\nStarting early provides more time to save, invest and adjust your strategy as your financial circumstances change.\n\nHowever, reviewing your retirement plan at any stage can help you identify your next steps.' },
      { q: 'How much money do I need to retire in Canada?', a: 'There is no universal retirement savings target.\n\nYour required savings depend on your desired lifestyle, expected expenses, retirement age, existing savings and available income sources.' },
      { q: 'What is the difference between an RRSP and a TFSA for retirement?', a: 'An RRSP generally provides a tax deduction for eligible contributions, with withdrawals normally included in taxable income.\n\nA TFSA provides tax-free growth and generally tax-free qualifying withdrawals.\n\nBoth can play different roles in a retirement savings strategy.' },
      { q: 'What happens to my RRSP when I turn 71?', a: 'Generally, your RRSP must mature by December 31 of the year you turn 71.\n\nYou can transfer eligible funds to a RRIF, purchase an eligible annuity or withdraw the funds, subject to applicable tax rules.' },
      { q: 'What is a RRIF?', a: 'A Registered Retirement Income Fund is an account designed to provide retirement income from accumulated registered savings.\n\nYou generally transfer eligible funds from an RRSP to a RRIF and receive payments according to the applicable withdrawal rules.' },
      { q: 'Can I receive CPP and OAS at the same time?', a: 'Yes. If you meet the eligibility requirements, you may receive both CPP retirement benefits and OAS payments.\n\nThe amounts and eligibility requirements are determined separately.' },
      { q: 'At what age should I start receiving CPP?', a: 'The appropriate starting age depends on your financial circumstances, health, expected retirement income and personal preferences.\n\nCPP can generally begin as early as age 60, with adjustments depending on when you start receiving it.' },
      { q: 'Is my retirement income taxable?', a: 'Some retirement income is taxable, while other income may be tax-free.\n\nFor example, RRSP and RRIF withdrawals are generally taxable, while qualifying TFSA withdrawals are generally tax-free.\n\nThe tax treatment of CPP, OAS, workplace pensions and non-registered investments also needs to be considered.' },
      { q: 'Should I pay off my mortgage before retirement?', a: 'This depends on your interest rate, savings, investment strategy, cash flow and retirement timeline.\n\nReducing debt before retirement may lower future expenses, but the decision should be evaluated within your broader financial plan.' },
      { q: 'What if I have a workplace pension?', a: 'A workplace pension can provide an important source of retirement income.\n\nYou should understand the pension type, estimated benefit, retirement options, survivor provisions and how it coordinates with your personal savings.' },
      { q: 'Can I retire early in Canada?', a: 'Yes. You may retire before traditional retirement ages if your savings, investments and other income sources can support your expected expenses.\n\nEarly retirement planning should also consider the timing of CPP, OAS and any workplace pension benefits.' },
      { q: 'Should I continue investing after retirement?', a: 'Depending on your circumstances, you may continue to hold investments during retirement.\n\nYour investment strategy should reflect your income requirements, time horizon, liquidity needs and ability to manage market fluctuations.' },
    ] } },
  ],
}
