const CONSULT = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'RRSP Canada',
  metaDescription: 'Understand how an RRSP works in Canada. Learn about contribution limits, tax deductions, spousal RRSPs, withdrawals and retirement planning strategies.',
  finalCta: {
    contact: true,
    title: 'Your Retirement Savings Deserve a Strategy',
    text: [
      'Whether you are starting your first RRSP or reviewing your existing retirement savings, understanding your options is an important step.',
      "Let's discuss how RRSP planning may fit into your broader financial goals.",
    ],
    primaryLabel: 'Book a Consultation', primaryHref: CONSULT,
  },
  journey: {
    title: 'Explore More Wealth Planning Resources',
    cards: [
      { icon: '🌅', title: 'Retirement Planning', desc: 'Build a broader strategy for your retirement savings and future income.', to: '/wealth-planning/retirement-planning', linkText: 'Explore Retirement Planning' },
      { icon: '🧭', title: 'Investment Planning', desc: 'Understand investment strategies, diversification and portfolio planning.', to: '/wealth-planning/investment-planning', linkText: 'Explore Investment Planning' },
      { icon: '🌱', title: 'TFSA Planning', desc: 'Explore tax-free savings and investment opportunities.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA Planning' },
      { icon: '🏠', title: 'First Home Savings', desc: 'Learn how FHSA and other savings strategies can support your first home purchase.', to: '/wealth-planning/first-home-savings', linkText: 'Explore First Home Savings' },
      { icon: '📊', title: 'Non-Registered Investments', desc: 'Understand how taxable investment accounts can complement your registered accounts.', to: '/wealth-planning/non-registered-investments', linkText: 'Explore Non-Registered Investments' },
    ],
  },
  sections: [
    { type: 'hero', props: {
      badge: 'RRSP',
      title: 'Make Your Retirement Savings Work Towards Your Future',
      text: [
        'Planning for retirement starts with understanding the savings options available to you.',
        'A Registered Retirement Savings Plan (RRSP) can help you save for retirement while potentially reducing your taxable income through eligible contributions.',
        'Whether you are starting your retirement savings journey or looking to make better use of your existing RRSP, understanding how the account works can help you make informed financial decisions.',
      ],
      primaryCta: 'Book a Retirement Planning Consultation', primaryHref: CONSULT,
      secondaryCta: 'Explore Retirement Planning', secondaryHref: '/wealth-planning/retirement-planning',
      image: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=1400&q=80',
    } },
    { type: 'rich', props: {
      label: 'What Is an RRSP?', title: "Understand One of Canada's Main Retirement Savings Accounts",
      text: [
        'A Registered Retirement Savings Plan (RRSP) is a government-registered account designed primarily to help Canadians save and invest for retirement.',
        'You can contribute money to your RRSP, subject to your available contribution room.',
        'Eligible contributions may be deducted from your taxable income. Investment income earned inside the RRSP is generally tax-deferred while it remains in the plan.',
        'When you withdraw money, the amount is generally included in your taxable income.',
      ],
      parts: [{
        heading: 'Key RRSP Benefits',
        items: [
          'Potential tax deductions on eligible contributions.',
          'Tax-deferred investment growth within the plan.',
          'A variety of investment options.',
          'The ability to carry forward unused contribution room.',
          'Options for contributing to a spousal RRSP.',
          "Access to specific programs such as the Home Buyers' Plan, subject to eligibility.",
        ],
      }],
      closing: 'An RRSP can be an important part of your retirement savings strategy, particularly when coordinated with your other financial accounts.',
    } },
    { type: 'rich', props: {
      label: 'How Does an RRSP Work?', title: 'Contribute Today. Plan for Tomorrow.',
      text: ['An RRSP allows you to contribute money towards your retirement and potentially receive a tax deduction.', 'Here is how the process generally works:'],
      parts: [{
        cols: 1,
        cards: [
          { title: 'Step 1 – Determine Your Contribution Room', text: ['Review your RRSP deduction limit through your latest CRA Notice of Assessment or CRA My Account.', 'Your available room depends on factors such as earned income, unused contribution room and pension adjustments.'] },
          { title: 'Step 2 – Make Your Contributions', text: ['Contribute to your RRSP based on your financial situation and available contribution room.', 'You can generally contribute regularly or make larger contributions when you have additional savings.'] },
          { title: 'Step 3 – Invest Your Contributions', text: 'Depending on the financial institution and RRSP arrangement, you may be able to invest in:', items: ['Mutual funds.', 'Exchange-traded funds (ETFs).', 'Stocks.', 'Bonds and fixed-income investments.', 'Guaranteed Investment Certificates (GICs).', 'Other eligible qualified investments.'], after: 'Your investment choices should reflect your goals, investment timeline and comfort with risk.' },
          { title: 'Step 4 – Claim Your Eligible Tax Deduction', text: ['Eligible RRSP contributions can generally be claimed as a deduction on your income tax return.', 'You may also choose to carry forward an eligible contribution deduction to a future tax year.'] },
          { title: 'Step 5 – Withdraw During Retirement', text: ['When you need retirement income, you can withdraw money from your RRSP or transfer eligible savings into a Registered Retirement Income Fund (RRIF).', 'RRSP withdrawals are generally taxable.'] },
        ],
      }],
    } },
    { type: 'rich', props: {
      label: 'RRSP Contribution Limits', title: 'How Much Can You Contribute?',
      text: 'Your RRSP contribution room determines how much you can contribute without triggering excess-contribution tax.',
      parts: [
        {
          heading: 'Generally, your new RRSP contribution room is based on:',
          items: [
            "18% of your previous year's earned income.",
            'The annual RRSP dollar limit.',
            'Adjustments for pension benefits and other applicable factors.',
            'Unused contribution room carried forward from previous years.',
          ],
        },
        {
          cols: 2,
          cards: [
            { title: 'Annual RRSP Dollar Limits', table: { columns: ['Tax Year', 'Annual RRSP Dollar Limit'], rows: [['2024', '$31,560'], ['2025', '$32,490'], ['2026', '$33,810']] }, after: ['These are annual maximum dollar limits, not automatic contribution allowances for every individual.', 'Your actual contribution room may be lower or higher depending on your circumstances and unused room.'] },
            { title: 'Where Can You Find Your RRSP Contribution Room?', text: 'You can check your RRSP deduction limit through:', items: ['Your latest CRA Notice of Assessment.', 'Your CRA My Account.', 'Your Form T1028, if applicable.'], itemStyle: 'check' },
          ],
        },
      ],
      closing: [
        'Always verify your available contribution room before making a contribution.',
        'Generally, an excess contribution tax of 1% per month applies to contributions exceeding your RRSP deduction limit by more than the permitted $2,000 buffer, subject to applicable rules.',
      ],
    } },
    { type: 'rich', props: {
      label: 'RRSP Tax Benefits', title: 'Understand the Tax Advantages of an RRSP',
      text: 'One of the main benefits of an RRSP is the potential tax deduction available for eligible contributions.',
      parts: [
        {
          cols: 3,
          cards: [
            { title: '1. Tax Deduction', text: 'Eligible RRSP contributions can reduce your taxable income.' },
            { title: '2. Tax-Deferred Investment Growth', text: ['Investment income earned within an RRSP is generally not taxed annually while it remains in the plan.', 'This allows investments to grow without annual Canadian income tax being charged within the account.'] },
            { title: '3. Taxable Withdrawals', text: ['When you withdraw funds from an RRSP, the amount is generally included in your taxable income for that year.', 'This means your retirement income strategy should consider when and how much you withdraw.'] },
          ],
        },
        {
          heading: 'For example:',
          text: 'Assume your annual taxable income is $100,000 and you make an eligible RRSP contribution of $10,000.',
          table: { columns: ['Description', 'Amount'], rows: [['Annual Taxable Income', '$100,000'], ['Eligible RRSP Contribution', '$10,000'], ['Illustrative Taxable Income After Deduction', '$90,000']] },
          note: 'This is a simplified illustration. The actual tax savings depend on your province or territory, income, applicable tax rates and other deductions and credits.',
        },
      ],
      closing: 'The objective is to understand how RRSP contributions and withdrawals fit into your broader tax and retirement planning.',
    } },
    { type: 'rich', props: {
      label: 'Spousal RRSP', title: 'Plan for Retirement Together',
      text: [
        'A spousal RRSP allows one spouse or common-law partner to contribute to an RRSP for the other spouse or partner.',
        'The contributing spouse generally claims the eligible tax deduction using their own RRSP contribution room.',
        'The receiving spouse owns the account and is generally the person entitled to withdraw the funds.',
      ],
      parts: [
        {
          cols: 2,
          cards: [
            { title: 'Why Consider a Spousal RRSP?', text: ['A spousal RRSP may help couples plan for retirement when there is a significant difference in their incomes.', 'It can potentially help distribute retirement income more evenly between spouses.'] },
            { title: 'Example', text: ['Imagine one spouse earns $120,000 annually, while the other earns $55,000.', 'The higher-income spouse may contribute to a spousal RRSP using their own available contribution room.', "This may provide an eligible deduction to the contributing spouse while building retirement savings in the receiving spouse's account."] },
          ],
        },
        {
          heading: 'Important Spousal RRSP Rules',
          items: [
            "The contribution uses the contributor's RRSP deduction room.",
            'The receiving spouse owns the account.',
            'Special attribution rules may apply if withdrawals are made within certain periods after contributions.',
            'The contributor cannot claim a deduction beyond their own available RRSP deduction limit.',
          ],
        },
      ],
      closing: 'Spousal RRSP contributions should be considered as part of a coordinated household retirement strategy.',
    } },
    { type: 'rich', props: {
      label: 'RRSP vs TFSA', title: 'Which Account Should You Use?',
      text: 'Both RRSPs and TFSAs can support long-term financial goals, but their tax treatment is different.',
      parts: [
        {
          table: {
            columns: ['Feature', 'RRSP', 'TFSA'],
            rows: [
              ['Contribution Deduction', 'Eligible contributions may be deductible', 'Contributions are not deductible'],
              ['Investment Growth', 'Generally tax-deferred', 'Generally tax-free'],
              ['Withdrawals', 'Generally taxable', 'Qualifying withdrawals generally tax-free'],
              ['Contribution Room', 'Based partly on earned income and annual limits', 'Based on annual TFSA limits and personal room'],
              ['Unused Room', 'Generally carries forward', 'Carries forward'],
              ['Primary Purpose', 'Primarily retirement savings', 'Flexible savings and investment goals'],
            ],
          },
        },
        {
          cols: 2,
          cards: [
            { title: 'When Might an RRSP Be Worth Considering?', items: ['You have available RRSP contribution room.', 'You want to reduce your taxable income.', 'You expect your retirement tax rate may be lower than your current tax rate.', 'You want to build long-term retirement savings.'], itemStyle: 'check' },
            { title: 'When Might a TFSA Be Worth Considering?', items: ['You want flexibility to withdraw money.', 'You are saving for multiple financial goals.', 'You expect to need access to your savings.', 'You want qualifying investment growth and withdrawals to remain tax-free.'], itemStyle: 'check' },
          ],
        },
      ],
      closing: 'The right choice depends on your current income, future income expectations, available contribution room and financial priorities.',
      cta: { label: 'Explore TFSA Planning', href: '/wealth-planning/tfsa' },
    } },
    { type: 'rich', props: {
      label: 'RRSP Withdrawals', title: 'Understand the Tax Implications Before Withdrawing',
      text: ['RRSPs are designed primarily for retirement savings, but withdrawals can generally be made before retirement.', 'However, withdrawals normally have tax consequences.'],
      parts: [
        {
          heading: 'How RRSP Withdrawals Are Taxed',
          text: 'When you withdraw money from an RRSP:',
          items: [
            'The financial institution generally withholds tax at source.',
            'The withdrawal is reported as taxable income.',
            'The amount is included in your income tax calculation for the year.',
            'Additional tax may be payable depending on your total annual income.',
          ],
          after: 'The withholding tax is not necessarily your final tax liability.',
        },
        {
          heading: 'Can You Withdraw From an RRSP Before Retirement?',
          text: [
            'Yes. You can generally withdraw funds before retirement, subject to the terms of the account.',
            'However, the withdrawal is normally taxable and the contribution room is not restored.',
            'This is different from a TFSA, where qualifying withdrawals generally restore contribution room in the following calendar year.',
          ],
        },
      ],
      closing: 'Before withdrawing, consider the impact on your taxes and long-term retirement savings.',
    } },
    { type: 'rich', props: {
      label: "Home Buyers' Plan (HBP)", title: 'Use Eligible RRSP Savings Towards Your First Home',
      text: [
        "The Home Buyers' Plan is a federal program that allows eligible individuals to withdraw money from their RRSPs to purchase or build a qualifying home.",
        'Under current rules, eligible participants can withdraw up to $60,000 from their RRSPs.',
      ],
      parts: [{
        cols: 2,
        cards: [
          { title: "How the Home Buyers' Plan Works", items: [
            'You must meet the applicable eligibility requirements.',
            'You must complete the required withdrawal process.',
            'Eligible withdrawals are not included in income at the time of withdrawal.',
            'You must repay the amount withdrawn according to the applicable repayment schedule.',
          ], itemStyle: 'check' },
          { title: 'HBP Repayment', items: [
            'Generally, the amount withdrawn must be repaid over 15 years.',
            'Temporary repayment relief applies to qualifying first withdrawals made between January 1, 2022 and December 31, 2028.',
            'Under the current extended relief, the repayment period begins in the fifth year following the year of the first withdrawal.',
            'For example, an eligible first withdrawal made in 2026 would have its first repayment year in 2031.',
          ], itemStyle: 'check' },
        ],
      }],
      closing: ['RRSP and FHSA Together', 'Eligible individuals may use both the Home Buyers\' Plan and a qualifying FHSA withdrawal towards the same qualifying home purchase, provided all applicable conditions are met.'],
      cta: { label: 'Explore First Home Savings', href: '/wealth-planning/first-home-savings' },
    } },
    { type: 'rich', props: {
      label: 'What Happens to Your RRSP at Age 71?', title: 'Prepare for the Transition to Retirement Income',
      text: [
        'An RRSP cannot continue indefinitely in its regular form.',
        'By December 31 of the year you turn 71, you must choose an option for your RRSP savings.',
        'Generally, your options include:',
      ],
      parts: [{
        cols: 3,
        cards: [
          { title: 'Option 1 – Transfer to a RRIF', text: ['A Registered Retirement Income Fund allows you to convert your retirement savings into a source of retirement income.', 'Minimum annual withdrawal requirements generally apply beginning in the year after the RRIF is established.', '[Explore RRIF](/wealth-planning/rrif)'] },
          { title: 'Option 2 – Purchase an Annuity', text: 'You may use eligible RRSP funds to purchase an annuity that provides payments according to the contract.' },
          { title: 'Option 3 – Withdraw the Funds', text: ['You may withdraw the funds, but the withdrawal is generally included in your taxable income.', 'A large withdrawal could result in significant tax consequences.'] },
        ],
      }],
      closing: 'Planning this transition ahead of time can help you understand your retirement income options.',
    } },
    { type: 'cards', props: {
      label: 'Common RRSP Mistakes to Avoid', title: 'Make Informed Decisions With Your Retirement Savings',
      text: ['An RRSP can be a useful financial tool, but it is important to understand the rules.', 'Consider avoiding these common mistakes:'],
      cards: [
        { title: '1. Contributing Without Checking Your Room', desc: 'Excess contributions can result in tax consequences.' },
        { title: '2. Assuming Every Contribution Must Be Deducted Immediately', desc: 'Eligible contributions may be carried forward for a future deduction, subject to CRA rules.' },
        { title: '3. Withdrawing Without Considering Tax', desc: 'RRSP withdrawals are generally taxable and may affect your overall income tax position.' },
        { title: '4. Ignoring Investment Risk', desc: 'An RRSP is an account, not an investment product. The investments held inside it can fluctuate in value.' },
        { title: '5. Forgetting About Retirement Income Planning', desc: 'Accumulating savings is only one part of retirement planning. You also need to consider how you will access those savings.' },
        { title: '6. Overlooking Spousal RRSP Opportunities', desc: 'Couples with different income levels may benefit from reviewing whether a spousal RRSP fits their retirement strategy.' },
      ],
    } },
    { type: 'rich', props: {
      label: 'How Finance With Preet Can Help', title: 'Understand How an RRSP Fits Into Your Financial Plan',
      text: [
        'An RRSP should not be considered in isolation.',
        'Your contribution strategy should reflect your income, tax situation, other registered accounts and retirement goals.',
      ],
      parts: [{
        heading: 'At Finance With Preet, retirement planning discussions may include:',
        items: [
          'Understanding your current RRSP contribution room.',
          'Reviewing your retirement savings objectives.',
          'Exploring RRSP and TFSA strategies.',
          'Understanding spousal RRSP considerations.',
          'Reviewing investment options and risk.',
          'Understanding withdrawal and retirement income considerations.',
          'Coordinating your RRSP with other financial goals.',
        ],
      }],
      closing: 'The objective is to help you understand your options and make informed financial decisions.',
      cta: { label: 'Book a Retirement Planning Consultation', href: CONSULT },
    } },
    { type: 'faq', props: { title: 'RRSP FAQs', items: [
      { q: 'What does RRSP stand for?', a: 'RRSP stands for Registered Retirement Savings Plan.\n\nIt is a Canadian registered account designed primarily to help individuals save and invest for retirement.' },
      { q: 'How much can I contribute to my RRSP?', a: "Your contribution room is generally based on 18% of your previous year's earned income, up to the annual RRSP dollar limit, adjusted for pension-related amounts and unused contribution room.\n\nAlways check your CRA Notice of Assessment or CRA My Account for your personal limit." },
      { q: 'Do I get a tax refund when I contribute to an RRSP?', a: 'An eligible RRSP contribution may reduce your taxable income.\n\nDepending on your tax situation, this may result in a tax refund or a lower tax balance payable.' },
      { q: 'Can I carry forward unused RRSP contribution room?', a: 'Yes. Unused RRSP deduction room generally carries forward indefinitely.\n\nYou can use it in a future year, subject to the applicable rules.' },
      { q: 'Can I contribute to an RRSP without claiming the deduction immediately?', a: 'Yes. Eligible contributions that you do not deduct in the current year may generally be carried forward and deducted in a future year.' },
      { q: 'Can I withdraw money from my RRSP at any time?', a: 'Generally, yes, subject to the account terms and any applicable restrictions.\n\nHowever, regular RRSP withdrawals are generally taxable and the contribution room is not restored.' },
      { q: 'What is a spousal RRSP?', a: 'A spousal RRSP allows one spouse or common-law partner to contribute to an RRSP owned by the other.\n\nThe contributing spouse generally claims the eligible deduction using their own contribution room.' },
      { q: 'What happens if I overcontribute to my RRSP?', a: 'Generally, excess contributions exceeding your deduction limit by more than the permitted $2,000 buffer may be subject to a 1% monthly tax.\n\nSpecial rules and exceptions may apply.' },
      { q: 'Can I use my RRSP to buy a home?', a: "Eligible individuals may use the Home Buyers' Plan to withdraw up to $60,000 from their RRSPs towards a qualifying home purchase.\n\nThe withdrawal must meet the program's eligibility and repayment requirements." },
      { q: 'What is the difference between an RRSP and a RRIF?', a: 'An RRSP is primarily designed for accumulating retirement savings.\n\nA RRIF is designed to provide retirement income through withdrawals, subject to minimum withdrawal requirements.' },
      { q: 'At what age must I convert my RRSP?', a: 'By December 31 of the year you turn 71, you must generally withdraw your RRSP funds, transfer them to a RRIF or use them to purchase an eligible annuity.' },
      { q: 'Is an RRSP better than a TFSA?', a: 'Neither account is automatically better for everyone.\n\nThe appropriate choice depends on your income, tax situation, financial goals, contribution room and expected future withdrawals.' },
    ] } },
  ],
}
