const BOOK = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'FHSA Canada | Eligibility, Contributions & Withdrawals',
  metaDescription: 'Learn how the First Home Savings Account (FHSA) works in Canada. Understand eligibility, contribution limits, tax deductions, withdrawals and how to use it toward your first home.',
  finalCta: {
    title: 'Ready to Make Your First Home Plan?',
    text: ['Whether you’re just starting to save or already have money set aside, understanding your FHSA options can help you make informed decisions.', 'Let’s discuss how the FHSA may fit into your financial goals and future home purchase.'],
    primaryLabel: 'Book a Wealth Planning Consultation', primaryHref: BOOK,
    secondaryLabel: 'Explore Home Financing', secondaryHref: '/home-financing',
  },
  sections: [
    { type: 'hero', props: {
      badge: 'FHSA — First Home Savings Account',
      title: 'Make Your First Home Goal a Financial Priority',
      text: [
        'The First Home Savings Account (FHSA) is designed to help eligible Canadians save toward their first qualifying home while benefiting from valuable tax advantages.',
        'Understand how the FHSA works, how much you can contribute, and how to make it part of your first-home savings strategy.',
      ],
      primaryCta: 'Explore My FHSA Options', primaryHref: '#content',
      secondaryCta: 'Book a Consultation', secondaryHref: BOOK,
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1400&q=80',
    } },
    { type: 'rich', props: {
      label: 'What Is an FHSA?', title: 'Understanding the First Home Savings Account',
      text: [
        'A First Home Savings Account (FHSA) is a registered savings and investment account introduced by the Government of Canada to help eligible first-time home buyers save for a qualifying home.',
        'It combines two important tax advantages:',
      ],
      parts: [
        { cards: [
          { title: 'Tax-deductible contributions', text: 'Contributions may be deducted from your taxable income, subject to CRA rules.' },
          { title: 'Tax-free qualifying withdrawals', text: 'Investment growth and qualifying withdrawals used to purchase or build a qualifying first home are generally tax-free.' },
        ], after: 'This makes the FHSA an important financial tool to consider when preparing for homeownership.' },
        { heading: 'Key FHSA limits:', table: {
          columns: ['Feature', 'Limit'],
          rows: [
            ['Annual contribution limit', '$8,000'],
            ['Lifetime contribution limit', '$40,000'],
            ['Maximum annual carry-forward', '$8,000'],
            ['Maximum participation period', '15 years, subject to CRA rules'],
          ],
        }, note: 'These are the standard limits. Your available contribution room depends on your individual FHSA history and CRA rules.' },
      ],
    } },
    { type: 'rich', props: {
      label: 'Who Can Open an FHSA?', title: 'Are You Eligible for an FHSA?',
      parts: [
        { text: 'To open an FHSA, you generally must:', items: [
          'Be a resident of Canada.',
          'Be at least 18 years old and meet the applicable provincial age-of-majority requirement.',
          'Be 71 years old or younger by December 31 of the year you open the account.',
          'Meet the CRA’s first-time home buyer eligibility requirements.',
        ] },
        { heading: 'What Does First-Time Home Buyer Mean?', text: [
          'For opening an FHSA, you generally must not have lived in a qualifying home as your principal place of residence during the current calendar year before opening the account or during the previous four calendar years, if that home was owned or jointly owned by you or your current spouse or common-law partner.',
          'There are specific rules and exceptions, so eligibility should be confirmed before opening an account.',
        ] },
      ],
      closing: ['Bottom Line', 'The eligibility test for opening an FHSA is not exactly the same as the test for making a qualifying withdrawal.'],
      cta: { label: 'Discuss My FHSA Eligibility', href: BOOK },
    } },
    { type: 'rich', props: {
      label: 'How Much Can You Contribute?', title: 'Understanding FHSA Contribution Limits',
      text: [
        'The FHSA allows eligible individuals to contribute up to $8,000 annually, subject to their available participation room, with a lifetime contribution limit of $40,000.',
        'You don’t have to contribute the full amount every year.',
      ],
      parts: [
        { cols: 3, cards: [
          { title: 'Annual Contribution Limit', text: 'You can contribute up to $8,000 in a year, provided you have sufficient available contribution room.' },
          { title: 'Lifetime Contribution Limit', text: 'You can contribute a maximum of $40,000 over the life of your FHSA.' },
          { title: 'Unused Contribution Room', text: 'You can carry forward up to $8,000 of unused participation room to a future year, but carry-forward room only begins accumulating after you open your first FHSA.' },
        ] },
        { heading: 'Example:', text: [
          'If you open your first FHSA in one year and contribute $3,000, you may be able to carry forward the remaining $5,000 of that year’s room.',
          'In the following year, your available room could be $13,000, assuming you have not made other contributions or transfers that affect your room.',
        ] },
      ],
      closing: 'Contributions and transfers from an RRSP count differently for FHSA contribution-room and deduction purposes. Always confirm your available room before contributing.',
    } },
    { type: 'rich', props: {
      label: 'How Do FHSA Tax Benefits Work?', title: 'Two Valuable Tax Advantages',
      text: 'One of the biggest advantages of an FHSA is the combination of tax-deductible contributions and tax-free qualifying withdrawals.',
      parts: [
        { cards: [
          { title: '1. Tax-Deductible Contributions', text: [
            'Contributions to your FHSA are generally deductible from your taxable income.',
            'You can claim the deduction in the year you contribute or carry it forward to a future tax year.',
            'This flexibility may allow you to claim the deduction when it is more beneficial for your tax situation.',
          ] },
          { title: '2. Tax-Free Qualifying Withdrawals', text: [
            'When you meet the CRA’s qualifying withdrawal requirements, you can withdraw funds from your FHSA without paying income tax on the withdrawal.',
            'You do not have to repay qualifying withdrawals.',
          ] },
        ] },
        { heading: 'Example: Potential Tax Deduction', text: [
          'If you contribute $8,000 to your FHSA and claim the full amount as a deduction, your taxable income may be reduced by $8,000.',
          'The actual tax savings depend on your income, province of residence and applicable tax rates.',
        ], note: 'This is an illustration, not a guaranteed tax refund or tax saving.' },
      ],
    } },
    { type: 'rich', props: {
      label: 'How Can You Invest Your FHSA?', title: 'Your FHSA Can Be More Than a Savings Account',
      text: [
        'An FHSA is a registered account, not a specific investment product.',
        'Depending on the financial institution and account type, eligible investments may include:',
      ],
      parts: [
        { itemStyle: 'chips', items: ['Savings deposits', 'Guaranteed Investment Certificates (GICs)', 'Mutual funds', 'Exchange-traded funds (ETFs)', 'Eligible stocks and bonds'] },
        { heading: 'Choosing Investments Based on Your Timeline', text: 'Your investment approach should reflect when you expect to purchase your home and how comfortable you are with investment risk.', cols: 3, cards: [
          { title: 'Short-Term Goal', text: 'If you expect to buy within the next one or two years, protecting your down payment and maintaining access to your funds may be priorities.' },
          { title: 'Medium-Term Goal', text: 'If your purchase is several years away, you may have more options, depending on your risk tolerance and financial circumstances.' },
          { title: 'Long-Term Goal', text: 'If your home purchase is further away, a broader investment approach may be considered, while recognizing that market values can rise or fall.' },
        ] },
      ],
      closing: [
        'A Key Consideration',
        'Money intended for a home purchase should not automatically be invested in higher-risk investments.',
        'The right approach depends on your timeline, financial circumstances and ability to tolerate market fluctuations.',
      ],
    } },
    { type: 'rich', props: {
      label: 'How Do You Withdraw Money From an FHSA?', title: 'Using Your FHSA to Purchase Your First Home',
      text: 'One of the main benefits of an FHSA is the ability to make qualifying withdrawals without paying income tax.',
      parts: [
        { text: 'To make a qualifying withdrawal, you generally must:', items: [
          'Meet the CRA’s first-time home buyer requirements for withdrawals.',
          'Have a written agreement to buy or build a qualifying home in Canada.',
          'Meet the applicable timing requirements for the purchase or construction.',
          'Be a resident of Canada at the required time.',
          'Intend to occupy the home as your principal place of residence within one year of buying or building it.',
          'Complete Form RC725 and provide it to your FHSA issuer.',
        ] },
        { heading: 'Can You Withdraw the Entire Amount?', text: [
          'Yes. If you meet all qualifying withdrawal conditions, you can generally withdraw all the funds from your FHSA, including investment growth, tax-free.',
          'You can make the withdrawal in one amount or through a series of withdrawals.',
        ] },
        { heading: 'Do You Have to Repay the Money?', text: [
          'No. Qualifying FHSA withdrawals do not have to be repaid.',
          'A withdrawal that does not meet the qualifying conditions may be taxable and must generally be reported as income.',
        ] },
        { heading: 'What Happens to Your FHSA If Your Plans Change?', text: [
          'Opening an FHSA does not mean you must eventually purchase a home.',
          'If you decide not to buy a qualifying home, you generally have the option to transfer your FHSA directly to your RRSP or RRIF on a tax-deferred basis, subject to applicable rules.',
          'A direct transfer generally does not require available RRSP contribution room.',
        ] },
        { heading: 'How Long Can You Keep an FHSA?', text: 'Your maximum participation period generally ends on December 31 of the earliest year in which:', items: [
          'The 15th anniversary of opening your first FHSA occurs.',
          'You turn 71.',
          'The year following your first qualifying withdrawal occurs.',
        ] },
      ],
      closing: [
        'You should plan ahead before your participation period ends.',
        'If you don’t use the account for a qualifying home purchase, a direct transfer to an RRSP or RRIF may be an option worth considering.',
      ],
    } },
    { type: 'rich', props: {
      label: 'FHSA vs TFSA vs RRSP', title: 'Which Account Should You Use to Save for Your First Home?',
      text: 'Different registered accounts offer different advantages.',
      parts: [
        { table: {
          columns: ['Feature', 'FHSA', 'TFSA', 'RRSP'],
          rows: [
            ['Contributions tax-deductible', 'Yes', 'No', 'Generally yes'],
            ['Investment growth', 'Tax-free', 'Tax-free', 'Tax-deferred'],
            ['Qualifying first-home withdrawal', 'Tax-free', 'Tax-free', 'HBP withdrawal subject to repayment rules'],
            ['Annual contribution rules', 'FHSA limits', 'TFSA limits', 'RRSP deduction limit'],
            ['Primary purpose', 'First-home savings', 'Flexible savings and investing', 'Retirement savings'],
          ],
        } },
        { heading: 'Which One Is Right for You?', cols: 3, cards: [
          { title: 'FHSA', text: 'Designed specifically for eligible first-time home buyers.' },
          { title: 'TFSA', text: 'Offers flexibility to save and invest for a variety of financial goals, including a future home purchase.' },
          { title: 'RRSP', text: 'Primarily designed for retirement savings, but eligible buyers may also access funds through the Home Buyers’ Plan (HBP), subject to its conditions and repayment requirements.' },
        ] },
      ],
      closing: 'Depending on your circumstances, you may be able to use both an FHSA qualifying withdrawal and the RRSP Home Buyers’ Plan for the same home purchase.',
      cta: { label: 'Compare My Savings Options', href: BOOK },
    } },
    { type: 'steps', props: {
      label: 'How Finance With Preet Can Help', title: 'Make Your FHSA Part of a Bigger Financial Plan',
      text: 'Opening an FHSA is only the first step. Understanding how much to contribute, where to invest and when to claim your tax deductions can help you make more informed financial decisions. We can help you:',
      steps: [
        { title: 'Understand Your Eligibility', desc: 'Review the general FHSA eligibility requirements and identify questions that may need further confirmation.' },
        { title: 'Build a Contribution Strategy', desc: 'Consider your savings timeline, available contribution room and financial priorities.' },
        { title: 'Explore Investment Options', desc: 'Understand how different investment options may fit your home-buying timeline and risk tolerance.' },
        { title: 'Connect Savings With Home Financing', desc: 'Bring your savings strategy together with your down payment, affordability and future mortgage plans.' },
      ],
      cta: { label: 'Book a Consultation', href: BOOK },
    } },
    { type: 'faq', props: {
      title: 'FHSA FAQs',
      items: [
        { q: 'What is an FHSA in Canada?', a: 'A First Home Savings Account (FHSA) is a registered account that helps eligible Canadians save for a qualifying first home. Contributions are generally tax-deductible, and qualifying withdrawals are tax-free.' },
        { q: 'Who is eligible to open an FHSA?', a: 'You generally need to be a Canadian resident, meet the applicable age requirements and qualify as a first-time home buyer under CRA rules. The eligibility test considers whether you or your current spouse or common-law partner owned and lived in a qualifying home during the relevant period.' },
        { q: 'How much can I contribute to an FHSA each year?', a: 'The standard annual FHSA contribution limit is $8,000, with a lifetime contribution limit of $40,000. You may be able to carry forward up to $8,000 of unused participation room after opening your first FHSA.' },
        { q: 'Are FHSA contributions tax-deductible?', a: 'Yes. Eligible contributions are generally tax-deductible. You can claim the deduction in the year you contribute or carry it forward to a future tax year.' },
        { q: 'Can I withdraw money from my FHSA tax-free?', a: 'Yes, provided you meet all CRA qualifying withdrawal conditions. The funds must be used toward a qualifying home purchase or construction, and the required documentation must be completed.' },
        { q: 'Can I use my FHSA to buy a home with my spouse?', a: 'Yes. If both individuals independently meet the qualifying withdrawal requirements, each can withdraw funds from their own FHSA toward the same qualifying home purchase.' },
        { q: 'What happens if I don’t buy a home?', a: 'You can generally transfer the remaining FHSA funds directly to your RRSP or RRIF on a tax-deferred basis, subject to CRA rules. This can help preserve your savings for retirement rather than making a taxable withdrawal.' },
        { q: 'Can I use both my FHSA and RRSP to buy a home?', a: 'Yes. You may be able to combine a qualifying FHSA withdrawal with a withdrawal under the RRSP Home Buyers’ Plan, provided you meet the requirements of both programs.' },
        { q: 'Can I invest my FHSA money in stocks or ETFs?', a: 'Depending on the financial institution and account structure, you may be able to hold eligible stocks, ETFs, mutual funds, GICs and other qualified investments. Your investment choices should reflect your home-buying timeline and risk tolerance.' },
        { q: 'When should I open an FHSA?', a: 'If you meet the eligibility requirements and expect to purchase a qualifying home in the future, opening an FHSA earlier may allow you to begin accumulating participation room. However, opening the account also starts your maximum participation period, so consider your timeline before opening it.' },
      ],
    } },
  ],
}
