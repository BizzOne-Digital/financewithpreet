const CONSULT = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'Wealth Building Canada | Investment Planning & Strategies',
  metaDescription: 'Build wealth with a financial strategy designed around your goals. Explore TFSA, non-registered investments, diversification and long-term investment planning in Canada.',
  finalCta: {
    title: 'Your Financial Future Starts With a Plan',
    text: [
      "Whether you're beginning to invest or looking to organize your existing investments, having a clear strategy can help you make more informed financial decisions.",
      "Let's discuss your goals and explore an investment approach that fits your financial circumstances.",
    ],
    primaryLabel: 'Book a Wealth Planning Consultation', primaryHref: CONSULT,
    secondaryLabel: 'Explore Wealth Planning', secondaryHref: '/wealth-planning',
  },
  journey: {
    title: 'Build a Strategy Around Your Financial Priorities',
    cols: 2,
    cards: [
      { icon: '🌱', title: 'TFSA', desc: 'Explore how a Tax-Free Savings Account can support flexible savings and investment goals.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA' },
      { icon: '🌅', title: 'Retirement Planning', desc: 'Prepare for your future by developing a retirement savings and investment strategy.', to: '/wealth-planning/retirement-planning', linkText: 'Explore Retirement Planning' },
    ],
  },
  sections: [
    { type: 'hero', props: {
      badge: 'Wealth Building',
      title: 'Build Wealth With a Strategy That Fits Your Life',
      text: [
        "Building wealth isn't simply about choosing investments. It's about understanding your financial goals, making informed decisions and developing a strategy that can evolve as your life changes.",
        "Whether you're starting your investment journey, growing an existing portfolio or planning for long-term financial security, having a clear investment strategy can help you move forward with purpose.",
      ],
      primaryCta: 'Explore Options', primaryHref: '#content',
      secondaryCta: 'Book an Investment Planning Consultation', secondaryHref: CONSULT,
      image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=1600&q=80',
    } },
    { type: 'rich', props: {
      label: 'What Does Wealth Building Mean?', title: 'Wealth Building Starts With a Clear Financial Direction',
      text: [
        'Wealth building is the process of growing and managing your financial resources over time.',
        'It involves more than putting money into investments. It requires understanding your current financial position, identifying your priorities and making decisions that support your future.',
      ],
      parts: [{ heading: 'A well-considered wealth-building strategy may include:', items: [
        'Regular savings and investments.',
        'Choosing appropriate investment accounts.',
        'Understanding your investment risk.',
        'Building a diversified portfolio.',
        'Considering tax-efficient investment opportunities.',
        'Reviewing your investments as circumstances change.',
      ] }],
      closing: 'The objective is to create a financial strategy that supports your goals while taking your personal circumstances into account.',
    } },
    { type: 'cards', props: {
      label: 'What Are You Building Wealth For?', title: 'Every Investment Should Have a Purpose',
      text: ['Your investment strategy should begin with your financial goals.', 'Different goals may require different investment timelines, account types and approaches.'],
      cols: 4,
      cards: [
        { icon: '🗓️', title: 'Short-Term Financial Goals', desc: ['You may be saving for a major purchase, a future expense or a financial milestone within the next few years.', 'Your focus may be on preserving savings and maintaining access to your money.'] },
        { icon: '🏗️', title: 'Medium-Term Financial Goals', desc: ['You may be planning for a home renovation, a future property purchase or another significant financial commitment.', 'Your strategy should consider the time available and how much investment risk may be appropriate.'] },
        { icon: '🌳', title: 'Long-Term Financial Goals', desc: ['You may want to build wealth, prepare for retirement or create financial flexibility for your family.', 'Longer investment timelines may allow you to consider a broader range of investment strategies, depending on your circumstances and risk tolerance.'] },
        { icon: '🕊️', title: 'Financial Independence', desc: ['You may want to build enough financial resources to have more choices about your lifestyle, work and future priorities.', 'Your strategy should reflect what financial independence means to you.'] },
      ],
    } },
    { type: 'cards', props: {
      label: 'Your Wealth-Building Tools', title: 'Choose the Right Investment Accounts for Your Goals',
      text: ['Different investment accounts serve different purposes.', 'Understanding how they work can help you organize your savings and investment strategy.'],
      cards: [
        { icon: '🌱', title: 'Tax-Free Savings Account (TFSA)', desc: 'A TFSA allows eligible Canadians to save and invest while investment income and growth are generally tax-free. It can support different financial goals, including homeownership, long-term wealth accumulation and retirement planning.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA' },
        { icon: '📊', title: 'Non-Registered Investments', desc: 'Non-registered investment accounts provide another way to invest after considering your available registered account opportunities. They offer flexibility but have different tax implications from registered accounts.', to: '/wealth-planning/non-registered-investments', linkText: 'Explore Non-Registered Investments' },
        { icon: '🧭', title: 'Investment Planning', desc: 'Investment planning brings together your financial goals, time horizon, risk tolerance and investment choices. It helps establish a strategy for how your money may be allocated and managed over time.', to: '/wealth-planning/investment-planning', linkText: 'Explore Investment Planning' },
      ],
    } },
    { type: 'steps', props: {
      label: 'How to Build Your Investment Strategy', title: 'A Strategy Should Come Before Investment Selection',
      text: "Choosing investments without understanding your goals can lead to decisions that don't align with your financial needs. A structured investment strategy considers several important factors.",
      steps: [
        { title: 'Understand Your Financial Position', desc: 'Review your income, expenses, savings, debts, existing investments and financial commitments.' },
        { title: 'Define Your Investment Goals', desc: "Identify what you're investing for and when you may need the money." },
        { title: 'Understand Your Risk Tolerance', desc: 'Consider how comfortable you are with investment fluctuations and how much risk you can financially afford to take.' },
        { title: 'Determine Your Investment Approach', desc: 'Consider suitable account types, asset allocation and diversification based on your circumstances.' },
        { title: 'Invest Consistently', desc: 'Develop a contribution approach that works with your income and financial priorities.' },
        { title: 'Review and Adjust', desc: 'Review your strategy periodically and when significant life or financial changes occur.' },
      ],
    } },
    { type: 'cards', props: {
      label: 'Understanding Risk and Diversification', title: 'Building Wealth Requires Understanding Investment Risk',
      text: ['Every investment involves some level of risk.', 'The value of investments can fluctuate, and different investment types may respond differently to economic and market conditions.', 'Understanding risk is an important part of developing an investment strategy.', 'What Should You Consider?'],
      cards: [
        { icon: '🎚️', title: 'Risk Tolerance', desc: 'How comfortable are you with changes in the value of your investments?' },
        { icon: '🛡️', title: 'Risk Capacity', desc: 'How much investment loss could your financial situation reasonably absorb?' },
        { icon: '⏳', title: 'Time Horizon', desc: 'When do you expect to need the money?' },
        { icon: '🌐', title: 'Diversification', desc: 'How is your money distributed across different investments, sectors, geographic regions and asset classes?' },
        { icon: '🥧', title: 'Asset Allocation', desc: 'How much of your portfolio is allocated to different types of investments?' },
      ],
      closing: ['Why Does Diversification Matter?', 'Diversification involves spreading investments across different assets rather than relying heavily on one investment or market segment.', 'It can help manage concentration risk, although it does not eliminate investment risk or guarantee positive returns.'],
    } },
    { type: 'rich', props: {
      label: 'The Importance of Starting Early and Investing Consistently', title: 'Give Your Investments Time to Grow',
      text: [
        'Time can play an important role in long-term wealth accumulation.',
        'When investment earnings are reinvested, future earnings may be generated on both your original contributions and previous investment growth. This is commonly known as compounding.',
      ],
      parts: [
        {
          heading: 'Example: Regular Monthly Investing',
          text: 'Consider the following hypothetical illustration:',
          table: { columns: ['Monthly Contribution', 'Total Contributions Over 20 Years'], rows: [['$100', '$24,000'], ['$250', '$60,000'], ['$500', '$120,000'], ['$750', '$180,000'], ['$1,000', '$240,000']] },
          after: 'These figures represent contributions only and exclude investment returns, fees and taxes.',
        },
        {
          heading: 'What Does This Tell Us?',
          text: ["You don't necessarily need to start with a large amount.", 'Consistent contributions, an appropriate investment strategy and time can all play a role in building wealth.'],
          note: 'Investment returns are not guaranteed. The value of investments may rise or fall, and actual results can differ significantly from any illustration.',
        },
      ],
    } },
    { type: 'cards', props: {
      label: 'Tax-Efficient Wealth Building', title: 'Consider How Taxes Affect Your Investment Strategy',
      text: ['Investment accounts can have different tax treatments.', 'Understanding these differences can help you make more informed decisions about where to hold your investments.'],
      cols: 4,
      cards: [
        { icon: '🌱', title: 'TFSA', desc: 'Investment income and qualifying withdrawals are generally tax-free.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA' },
        { icon: '🏦', title: 'RRSP', desc: 'Eligible contributions are generally tax-deductible, and investment growth is tax-deferred until amounts are withdrawn, subject to applicable rules.', to: '/wealth-planning/rrsp', linkText: 'Explore RRSP' },
        { icon: '🏠', title: 'FHSA', desc: 'Eligible contributions are generally tax-deductible, and qualifying home-purchase withdrawals are tax-free.', to: '/wealth-planning/fhsa', linkText: 'Explore FHSA' },
        { icon: '📊', title: 'Non-Registered Investments', desc: 'Investment income may be taxable depending on the type of income earned, the investment and your individual circumstances.', to: '/wealth-planning/non-registered-investments', linkText: 'Explore Non-Registered Investments' },
      ],
    } },
    { type: 'rich', props: {
      label: 'When Should You Review Your Investment Strategy?', title: 'Your Financial Strategy Should Evolve With Your Life',
      text: ['Your financial circumstances and priorities may change over time.', 'Reviewing your investment strategy can help ensure it continues to reflect your goals.'],
      parts: [{ heading: 'Consider reviewing your strategy when:', items: [
        'Your income or employment situation changes.',
        'You get married or start a family.',
        'You purchase a home.',
        'You receive an inheritance or significant financial amount.',
        'Your financial goals change.',
        'You are approaching retirement.',
        'Your investments become concentrated in certain areas.',
        'Your expected withdrawal timeline changes.',
      ] }],
      closing: ['Regular Reviews Matter', 'A review is an opportunity to assess whether your investment strategy remains aligned with your financial objectives, risk tolerance and time horizon.'],
    } },
    { type: 'steps', props: {
      label: 'How Finance With Preet Can Help', title: 'Build a Wealth Strategy Around Your Financial Goals',
      text: ['Building wealth is a long-term process.', 'We can help you understand your investment options and consider how different financial tools may support your objectives.'],
      cta: { label: 'Book an Investment Planning Consultation', href: CONSULT },
      steps: [
        { title: 'Understand Your Financial Position', desc: 'Review your current savings, investments, financial commitments and priorities.' },
        { title: 'Define Your Investment Goals', desc: "Identify what you're investing for and the time available to work toward each goal." },
        { title: 'Explore Investment Options', desc: 'Understand how registered and non-registered accounts may fit into your broader financial strategy.' },
        { title: 'Develop an Investment Approach', desc: 'Consider diversification, asset allocation, investment risk and regular contributions.' },
        { title: 'Review Your Progress', desc: 'Revisit your strategy as your financial situation, goals and circumstances evolve.' },
      ],
    } },
    { type: 'faq', props: { title: 'Wealth Building FAQs', items: [
      { q: 'How do I start building wealth in Canada?', a: 'Start by understanding your financial position, establishing clear goals and creating a savings and investment strategy. Consider your time horizon, risk tolerance, available registered accounts and financial priorities before choosing investments.' },
      { q: 'What is the best way to build wealth in Canada?', a: 'There is no single strategy that works for everyone. Building wealth generally involves consistent saving, appropriate investment choices, diversification, managing costs and maintaining a strategy aligned with your financial goals.' },
      { q: 'How much should I invest every month?', a: 'The right amount depends on your income, expenses, debts, emergency savings and financial goals. Choose a contribution amount that is sustainable and can be reviewed as your circumstances change.' },
      { q: 'Should I invest through a TFSA or a non-registered account?', a: 'A TFSA offers generally tax-free investment growth and withdrawals, while non-registered investments have different tax treatment. Your available contribution room, financial goals and tax situation should help determine how these accounts fit together.' },
      { q: 'What are non-registered investments?', a: 'Non-registered investments are held outside registered accounts such as TFSAs, RRSPs and FHSAs. They provide additional investment flexibility but may generate taxable interest, dividends or capital gains.' },
      { q: 'What is investment diversification?', a: 'Diversification involves spreading investments across different assets, sectors or geographic markets. It can help reduce concentration risk, but it does not eliminate the possibility of investment losses.' },
      { q: 'What is asset allocation?', a: 'Asset allocation is the way your investment portfolio is divided among different asset classes, such as equities, fixed income and cash. It should reflect your financial goals, time horizon and risk tolerance.' },
      { q: 'Is investing better than keeping money in a savings account?', a: 'They serve different purposes. Savings accounts may be appropriate for emergency funds and short-term needs, while investments may be considered for longer-term goals. Investments involve risk and can lose value.' },
      { q: 'What is compound growth?', a: 'Compound growth occurs when investment earnings are reinvested and may generate additional earnings over time. The effect can become more significant over longer periods, although investment returns are not guaranteed.' },
      { q: 'When should I review my investment portfolio?', a: 'Review your investment strategy periodically and when major life or financial changes occur. The purpose is to assess whether your investments remain aligned with your goals, risk tolerance and expected timeline.' },
      { q: 'Should I pay off debt or invest?', a: 'The decision depends on the interest rate and type of debt, your financial circumstances, available savings and investment risk. High-interest debt repayment may be an important priority, while some lower-cost debt may be considered alongside investing.' },
      { q: "Can I build wealth while saving for retirement and my children's education?", a: 'Yes. A financial plan can consider several goals at the same time. The important part is determining how to allocate your available resources without neglecting essential financial priorities.' },
    ] } },
  ],
}
