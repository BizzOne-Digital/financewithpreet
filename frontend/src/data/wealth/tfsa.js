const CONSULT = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'TFSA Canada | Contribution Limits, Investing & Tax Benefits',
  metaDescription: 'Learn how a Tax-Free Savings Account (TFSA) works in Canada. Understand contribution limits, withdrawals, investment options and how a TFSA can support your financial goals.',
  finalCta: {
    contact: true,
    title: 'Make Your TFSA Work Toward Your Goals',
    text: [
      "Whether you're saving for a home, investing for the future or preparing for retirement, a well-considered TFSA strategy can provide flexibility and tax-efficient growth.",
      "Let's discuss how a TFSA may fit into your overall financial plan.",
    ],
    primaryLabel: 'Book a Wealth Planning Consultation', primaryHref: CONSULT,
  },
  journey: {
    title: 'Build a Strategy Around Your Financial Goals',
    cols: 4,
    cards: [
      { icon: '🏠', title: 'First Home Savings', desc: 'Explore how an FHSA, TFSA and other savings strategies can support your future home purchase.', to: '/wealth-planning/first-home-savings', linkText: 'Explore First Home Savings' },
      { icon: '🌱', title: 'Wealth Building', desc: 'Learn how different investment accounts and strategies can help you work toward long-term financial goals.', to: '/wealth-planning/wealth-building', linkText: 'Explore Wealth Building' },
      { icon: '🌅', title: 'Retirement Planning', desc: 'Understand how RRSP, TFSA and other savings strategies can support retirement.', to: '/wealth-planning/retirement-planning', linkText: 'Explore Retirement Planning' },
      { icon: '🧭', title: 'Investment Planning', desc: 'Explore investment strategies, diversification and portfolio planning.', to: '/wealth-planning/investment-planning', linkText: 'Explore Investment Planning' },
    ],
  },
  sections: [
    { type: 'hero', props: {
      badge: 'TFSA — Tax-Free Savings Account',
      title: 'Make Your Money Work Toward Your Financial Goals',
      text: [
        'A Tax-Free Savings Account (TFSA) is a flexible way to save and invest while allowing your investment income and growth to remain tax-free.',
        "Whether you're saving for a home, building long-term wealth or preparing for retirement, a TFSA can play an important role in your financial plan.",
      ],
      primaryCta: 'Book a Wealth Planning Consultation', primaryHref: CONSULT,
      secondaryCta: 'Explore Wealth Planning', secondaryHref: '/wealth-planning',
      image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1400&q=80',
    } },
    { type: 'rich', props: {
      label: 'What Is a TFSA?', title: 'Understanding the Tax-Free Savings Account',
      text: [
        'A Tax-Free Savings Account (TFSA) is a registered account introduced by the Government of Canada to help Canadians save and invest.',
        'Despite its name, a TFSA is not limited to holding cash. Depending on the account type and financial institution, you can hold eligible investments such as GICs, mutual funds, stocks, bonds and exchange-traded funds (ETFs).',
        'The key advantage is that investment income and growth are generally tax-free, including when you withdraw your money.',
      ],
      parts: [{
        heading: 'Key TFSA Features',
        items: [
          'Contributions are made with after-tax money.',
          'Contributions are not tax-deductible.',
          'Interest, dividends and capital gains are generally tax-free.',
          'Withdrawals are generally tax-free.',
          'Withdrawals can be used for different financial goals.',
          'Available contribution room accumulates over time.',
        ],
      }],
      closing: 'A TFSA can be used for short-term savings, long-term investing and a variety of financial priorities.',
    } },
    { type: 'rich', props: {
      label: 'Who Can Open a TFSA?', title: 'Are You Eligible for a TFSA?',
      parts: [{
        heading: 'You can generally open a TFSA if you:',
        items: ['Are a resident of Canada.', 'Are at least 18 years old.', 'Have a valid Social Insurance Number (SIN).'],
        after: [
          'Your TFSA contribution room begins accumulating when you turn 18 and are a Canadian resident, even if you do not open an account immediately.',
          'The rules for opening an account can vary by financial institution and province. Some institutions may require you to meet the provincial age of majority before opening an account.',
        ],
      }],
      closing: 'Non-residents of Canada should understand the special tax rules before contributing to a TFSA.',
    } },
    { type: 'rich', props: {
      label: 'Understanding TFSA Contribution Limits', title: 'How Much Can You Contribute to Your TFSA?',
      text: [
        'Your TFSA contribution room is the total amount you are allowed to contribute across all your TFSAs.',
        'The annual contribution limit is set by the Government of Canada and may change over time.',
      ],
      parts: [
        {
          cols: 2,
          cards: [
            { title: 'Your available contribution room may be higher because it can include:', items: ['Unused contribution room from previous years.', "The current year's annual contribution limit.", 'Withdrawals made during the previous calendar year.'], itemStyle: 'check' },
            { title: 'How Is Your Contribution Room Calculated?', text: 'Your available contribution room generally includes:', items: ["The current year's annual TFSA dollar limit.", 'Unused contribution room from previous years.', 'Withdrawals made during the previous calendar year.', 'Less contributions already made during the current year.'], itemStyle: 'check' },
          ],
        },
        {
          heading: 'Example',
          text: 'Assume you have:',
          items: [
            '$5,000 in unused contribution room from previous years.',
            'A $7,500 annual limit for 2027.',
            '$2,000 in withdrawals made during 2026.',
            '$3,000 in contributions already made during 2027.',
          ],
          itemStyle: 'dot',
        },
        {
          text: 'Your illustrative available contribution room would be:',
          table: {
            columns: ['Description', 'Amount'],
            rows: [['Previous Unused Contribution Room', '$5,000'], ['2027 Annual TFSA Limit', '$7,500'], ['2026 Withdrawals', '$2,000'], ['2027 Contributions', '-$3,000'], ['Available Contribution Room', '$11,500']],
          },
          note: 'This assumes there are no other contributions or adjustments affecting your room.',
        },
        {
          heading: 'Important: Your Investment Growth Does Not Use Contribution Room',
          text: [
            'If your TFSA investments increase in value, the growth does not reduce your contribution room.',
            'Similarly, investment losses do not create additional contribution room.',
            "The CRA's online records may not reflect your most recent transactions immediately. Always compare your CRA information with your own financial institution statements and contribution records before making a deposit.",
          ],
          callout: 'Over-contributions are generally subject to a tax of 1% per month on the highest excess amount for that month.',
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'How Does TFSA Taxation Work?', title: 'Grow and Withdraw Your Money Tax-Free',
      text: 'One of the main benefits of a TFSA is that investment income and qualifying investment growth are generally not subject to Canadian income tax.',
      parts: [
        {
          cols: 3,
          cards: [
            { title: 'Contributions', text: ['You contribute money that has already been taxed.', 'Unlike an RRSP, a TFSA contribution does not reduce your taxable income.'] },
            { title: 'Investment Growth', text: ['Interest, dividends and capital gains earned inside your TFSA are generally tax-free.', 'You do not have to report ordinary TFSA investment income on your annual income tax return.'] },
            { title: 'Withdrawals', text: 'You can generally withdraw money from your TFSA at any time, for any purpose, without paying Canadian income tax on the withdrawal.' },
          ],
        },
        {
          heading: 'Example',
          text: [
            'Suppose you contribute $10,000 to your TFSA and your investments grow to $13,000.',
            'If you withdraw the full $13,000, the withdrawal is generally tax-free.',
            'The $3,000 investment gain does not use additional contribution room.',
          ],
          note: 'Foreign withholding taxes, prohibited investments and certain other special tax rules may apply in specific circumstances.',
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'What Can You Invest in Through a TFSA?', title: 'Your TFSA Can Be More Than a Savings Account',
      text: ['A TFSA can hold different types of eligible investments, depending on the account and financial institution.', 'Common options include:'],
      parts: [
        {
          cols: 3,
          cards: [
            { title: 'Cash and Savings', text: 'A savings-based TFSA can be suitable for money you may need in the short term.' },
            { title: 'Guaranteed Investment Certificates (GICs)', text: 'GICs can provide a predetermined interest rate for a specified period, subject to the terms of the product.' },
            { title: 'Mutual Funds', text: 'Professionally managed investment funds that pool money from multiple investors.' },
            { title: 'Exchange-Traded Funds (ETFs)', text: 'Investment funds that trade on an exchange and can provide exposure to a range of securities.' },
            { title: 'Stocks and Bonds', text: 'Eligible individual securities can be held in certain self-directed TFSAs.' },
          ],
        },
        {
          heading: 'Choosing Investments Based on Your Goals',
          text: 'The right investment approach depends on your time horizon, financial goals, risk tolerance and need for access to your money.',
          cols: 3,
          cards: [
            { title: 'Short-Term Savings', text: 'If you need the money soon, protecting your savings and maintaining liquidity may be priorities.' },
            { title: 'Medium-Term Goals', text: 'For goals several years away, you may consider an investment approach that balances potential growth with risk.' },
            { title: 'Long-Term Investing', text: 'For longer-term goals, a diversified investment portfolio may be considered, depending on your risk tolerance and financial circumstances.' },
          ],
          note: 'Investment values can rise or fall. Tax-free growth does not mean guaranteed returns or protection from investment losses.',
        },
      ],
    } },
    { type: 'cards', props: {
      label: 'When Should You Use a TFSA?', title: 'One Account, Multiple Financial Goals',
      text: 'A TFSA is flexible and can support different stages of your financial journey.',
      cols: 4,
      cards: [
        { icon: '🏠', title: '1. Saving for Your First Home', desc: ['You can use TFSA savings toward a future down payment, closing costs or other home-buying expenses.', 'A TFSA may complement an FHSA as part of your first-home savings strategy.'], to: '/wealth-planning/first-home-savings', linkText: 'Explore First Home Savings' },
        { icon: '🌱', title: '2. Building Long-Term Wealth', desc: ['A TFSA can provide a tax-efficient environment for investments intended to grow over time.', 'Your investment strategy should reflect your goals, time horizon and risk tolerance.'], to: '/wealth-planning/wealth-building', linkText: 'Explore Wealth Building' },
        { icon: '🎓', title: '3. Supporting Education Goals', desc: 'A TFSA may complement an RESP or provide additional flexibility when saving for future education-related expenses.', to: '/wealth-planning/education-planning', linkText: 'Explore Education Planning' },
        { icon: '🌅', title: '4. Preparing for Retirement', desc: ['A TFSA can complement an RRSP and other retirement income sources.', 'Because qualifying withdrawals are generally tax-free, a TFSA may provide flexibility when planning retirement withdrawals.'], to: '/wealth-planning/retirement-planning', linkText: 'Explore Retirement Planning' },
      ],
    } },
    { type: 'rich', props: {
      label: 'TFSA vs FHSA vs RRSP', title: 'Which Registered Account Should You Consider?',
      text: 'Each registered account serves a different purpose.',
      parts: [
        {
          table: {
            columns: ['Feature', 'TFSA', 'FHSA', 'RRSP'],
            rows: [
              ['Contributions tax-deductible', 'No', 'Generally yes', 'Generally yes'],
              ['Investment growth', 'Generally tax-free', 'Generally tax-free', 'Tax-deferred'],
              ['Withdrawals', 'Generally tax-free', 'Qualifying home withdrawals are tax-free', 'Generally taxable, subject to exceptions'],
              ['Contribution limits', 'Annual limits and accumulated room', '$8,000 annual, $40,000 lifetime', 'Based on individual RRSP deduction limit'],
              ['Main purpose', 'Flexible savings and investing', 'Saving for a qualifying first home', 'Retirement savings'],
            ],
          },
        },
        {
          heading: 'Which Account May Fit Your Goals?',
          cols: 3,
          cards: [
            { title: 'TFSA', text: 'Useful for flexible savings and investing across different financial goals.' },
            { title: 'FHSA', text: 'Designed for eligible first-time home buyers saving toward a qualifying home.' },
            { title: 'RRSP', text: 'Primarily designed for retirement savings, with potential tax deductions and tax-deferred investment growth.' },
          ],
        },
      ],
      closing: 'These accounts are not necessarily alternatives to one another. Depending on your circumstances, you may be able to use more than one as part of your financial strategy.',
      cta: { label: 'Explore My Wealth Planning Options', href: CONSULT },
    } },
    { type: 'rich', props: {
      label: 'Understanding TFSA Withdrawals', title: 'Access Your Money When You Need It',
      text: [
        'One of the key advantages of a TFSA is its withdrawal flexibility.',
        'You can generally withdraw funds at any time without paying Canadian income tax on the withdrawal.',
      ],
      parts: [{
        cols: 3,
        cards: [
          { title: 'Do TFSA Withdrawals Create New Contribution Room?', text: [
            'Yes, but not immediately.',
            'The amount you withdraw is generally added back to your available contribution room on January 1 of the following calendar year.',
          ], after: [
            'Example: Suppose you withdraw $5,000 from your TFSA in June 2026.',
            'That $5,000 is generally added back to your contribution room on January 1, 2027.',
            'You should not automatically contribute that amount again during 2026 unless you have enough unused contribution room.',
          ] },
          { title: 'Can You Have Multiple TFSAs?', text: [
            'Yes. You can hold more than one TFSA with different financial institutions.',
            'However, all contributions across your TFSAs count toward your personal contribution limit.',
          ] },
          { title: 'What Happens If You Over-Contribute?', text: [
            'Excess contributions are generally subject to a 1% monthly tax on the highest excess amount during each month the excess remains.',
            'Keep accurate records and check your contribution room before contributing.',
          ] },
        ],
      }],
    } },
    { type: 'cards', props: {
      label: 'How Finance With Preet Can Help', title: 'Make Your TFSA Part of a Bigger Financial Plan',
      text: [
        'A TFSA is a useful financial tool, but choosing the account is only one part of the decision.',
        'The bigger question is how to use it in a way that supports your financial priorities.',
        'We can help you:',
      ],
      cols: 4,
      cards: [
        { icon: '🔍', title: 'Understand Your Options', desc: 'Learn how a TFSA works and what account types may be available.' },
        { icon: '🎯', title: 'Set Your Financial Goals', desc: "Identify whether you're saving for a home, building wealth, preparing for education costs or planning for retirement." },
        { icon: '📈', title: 'Explore Investment Strategies', desc: 'Understand how time horizon, diversification and risk tolerance can influence your investment approach.' },
        { icon: '🔗', title: 'Connect Your Financial Priorities', desc: 'Consider how your TFSA may work alongside your FHSA, RESP, RRSP and other financial resources.' },
      ],
      cta: { label: 'Book a Wealth Planning Consultation', href: CONSULT },
    } },
    { type: 'faq', props: { title: 'TFSA FAQs', items: [
      { q: 'What is a TFSA and how does it work in Canada?', a: 'A Tax-Free Savings Account (TFSA) is a registered account that allows Canadians to save and invest while earning interest, dividends and capital gains generally tax-free. Contributions are not tax-deductible, but withdrawals are generally tax-free.' },
      { q: 'What is the TFSA contribution limit for 2027?', a: 'The annual TFSA dollar limit for 2027 is $7,500. Your personal contribution room may be higher if you have unused room from previous years or withdrawals from the previous calendar year.' },
      { q: 'Are TFSA contributions tax-deductible?', a: 'No. TFSA contributions are made with after-tax money and do not reduce your taxable income. However, investment income and qualifying withdrawals are generally tax-free.' },
      { q: 'Can I withdraw money from my TFSA at any time?', a: 'Generally, yes. You can withdraw money from your TFSA at any time, subject to the terms of your financial institution and the liquidity of your investments. Withdrawals are generally tax-free.' },
      { q: 'When can I contribute money back after a TFSA withdrawal?', a: 'The amount withdrawn is generally added back to your available contribution room on January 1 of the following calendar year. You can contribute it sooner only if you have enough unused contribution room available.' },
      { q: 'Can I have more than one TFSA?', a: 'Yes. You can have multiple TFSAs with different financial institutions. However, your total contributions across all accounts must remain within your personal contribution room.' },
      { q: 'What happens if I contribute more than my TFSA limit?', a: 'An excess TFSA amount is generally subject to a 1% monthly tax on the highest excess amount for each month it remains in the account. You should monitor your contributions and correct an excess amount promptly.' },
      { q: 'What investments can I hold in a TFSA?', a: 'Depending on the account type and financial institution, eligible investments may include cash, GICs, mutual funds, ETFs, stocks and bonds. Not every investment is permitted, so check the qualified investment rules.' },
      { q: 'Is a TFSA better than an RRSP?', a: 'Neither account is automatically better. A TFSA offers tax-free withdrawals and flexibility, while an RRSP generally offers tax-deductible contributions and tax-deferred growth. The right choice depends on your income, tax situation, financial goals and withdrawal timeline.' },
      { q: 'Can I use my TFSA for a home down payment?', a: "Yes. You can generally withdraw TFSA funds tax-free and use them toward a home down payment or other purchase expenses. If you're eligible, an FHSA may also be worth considering." },
      { q: 'Is a TFSA good for retirement savings?', a: 'A TFSA can complement other retirement savings accounts. Its tax-free withdrawals may provide flexibility when managing retirement income alongside RRSP withdrawals, pensions and government benefits.' },
      { q: 'Does investment growth use up my TFSA contribution room?', a: 'No. Interest, dividends and capital gains earned inside your TFSA do not reduce your contribution room. Investment losses also do not create additional contribution room.' },
    ] } },
  ],
}
