const CONSULT = 'https://meet.zoho.ca/preet/investment-wealth-planning'

export default {
  metaTitle: 'RRIF Canada',
  metaDescription: 'Understand how a RRIF works in Canada. Learn about minimum withdrawals, taxation, investment options and how to turn retirement savings into income.',
  finalCta: {
    contact: true,
    title: 'Your Retirement Savings Should Support Your Retirement Lifestyle',
    text: [
      'You have spent years building your savings. The next step is understanding how to use those savings to support your retirement.',
      "Let's discuss your retirement income needs and explore the options available to you.",
    ],
    primaryLabel: 'Book a Consultation', primaryHref: CONSULT,
  },
  journey: {
    title: 'Explore More Wealth Planning Resources',
    cards: [
      { icon: '🌅', title: 'Retirement Planning', desc: 'Build a broader strategy for your retirement savings and future income.', to: '/wealth-planning/retirement-planning', linkText: 'Explore Retirement Planning' },
      { icon: '🏦', title: 'RRSP Planning', desc: 'Understand how to accumulate retirement savings and use eligible tax deductions.', to: '/wealth-planning/rrsp', linkText: 'Explore RRSP Planning' },
      { icon: '🧭', title: 'Investment Planning', desc: 'Explore investment strategies, portfolio diversification and retirement investment considerations.', to: '/wealth-planning/investment-planning', linkText: 'Explore Investment Planning' },
      { icon: '🌱', title: 'TFSA Planning', desc: 'Learn how tax-free savings can complement your retirement income strategy.', to: '/wealth-planning/tfsa', linkText: 'Explore TFSA Planning' },
      { icon: '📊', title: 'Non-Registered Investments', desc: 'Understand how taxable investment accounts can provide additional financial flexibility.', to: '/wealth-planning/non-registered-investments', linkText: 'Explore Non-Registered Investments' },
    ],
  },
  sections: [
    { type: 'hero', props: {
      badge: 'RRIF – Registered Retirement Income Fund',
      title: 'Turn Your Retirement Savings Into a Source of Income',
      text: [
        'Retirement planning does not end when you stop working. It continues as you begin using the savings you have built over the years.',
        'A Registered Retirement Income Fund (RRIF) is one way to convert your RRSP savings into a source of retirement income.',
        'Understanding how RRIF withdrawals, taxation and investment options work can help you manage your retirement savings with greater clarity.',
      ],
      primaryCta: 'Book a Retirement Planning Consultation', primaryHref: CONSULT,
      secondaryCta: 'Explore Retirement Planning', secondaryHref: '/wealth-planning/retirement-planning',
      image: 'https://images.unsplash.com/photo-1559234938-b60fff04894d?w=1600&q=80',
    } },
    { type: 'rich', props: {
      label: 'What Is a RRIF?', title: 'Understand How a RRIF Works',
      text: [
        'A Registered Retirement Income Fund (RRIF) is a government-registered account designed to provide retirement income from accumulated savings.',
        'It is commonly established by transferring funds from an RRSP.',
        'Once your RRSP savings are transferred into a RRIF, the investments can generally continue to grow on a tax-deferred basis while you receive withdrawals according to the applicable rules.',
        'Unlike an RRSP, a RRIF has a minimum annual withdrawal requirement beginning in the year after the RRIF is established.',
      ],
      parts: [{
        heading: 'Key Features of a RRIF',
        items: [
          'Provides a source of retirement income.',
          'Allows investments to remain inside a registered account.',
          'Investment income and growth are generally tax-deferred.',
          'Requires minimum annual withdrawals.',
          'Allows withdrawals above the minimum.',
          'Offers flexibility in payment frequency, subject to the RRIF contract.',
          'Can hold a range of eligible investments.',
        ],
      }],
      closing: 'A RRIF is an important consideration when planning how to use your retirement savings.',
    } },
    { type: 'rich', props: {
      label: 'RRSP vs RRIF', title: 'Understand the Difference',
      text: [
        'An RRSP and a RRIF serve different purposes during your financial journey.',
        'An RRSP is primarily designed to help you accumulate retirement savings, while a RRIF is designed to provide retirement income.',
      ],
      parts: [{
        table: {
          columns: ['Feature', 'RRSP', 'RRIF'],
          rows: [
            ['Main Purpose', 'Accumulate retirement savings', 'Generate retirement income'],
            ['Contributions', 'Permitted subject to contribution room and rules', 'Generally no new deductible contributions'],
            ['Withdrawals', 'Generally taxable', 'Generally taxable'],
            ['Minimum Withdrawals', 'No annual minimum withdrawal requirement', 'Annual minimum required beginning the year after establishment'],
            ['Investment Growth', 'Generally tax-deferred', 'Generally tax-deferred'],
            ['Age 71 Requirement', 'Must mature by December 31 of the year you turn 71', 'No requirement to close the RRIF at age 71'],
          ],
        },
      }],
      closing: 'Your RRSP can generally be transferred directly into a RRIF without immediate tax on the qualifying transfer.',
      cta: { label: 'Explore RRSP Planning', href: '/wealth-planning/rrsp' },
    } },
    { type: 'rich', props: {
      label: 'When Should You Convert an RRSP to a RRIF?', title: 'Prepare for the Transition to Retirement Income',
      text: [
        'Under Canadian tax rules, your RRSP must generally mature by December 31 of the year you turn 71.',
        'You must choose how to handle the remaining registered retirement savings by that deadline.',
        'Common options include:',
      ],
      parts: [
        {
          cols: 3,
          cards: [
            { title: 'Option 1 – Transfer to a RRIF', text: ['Transfer eligible RRSP savings into a RRIF.', 'This allows your retirement savings to remain invested while you begin receiving retirement income.'] },
            { title: 'Option 2 – Purchase an Annuity', text: ['Use eligible RRSP savings to purchase an annuity that provides payments according to the contract.', 'Depending on the annuity selected, payments may be guaranteed for a specified period or for life.'] },
            { title: 'Option 3 – Withdraw the Funds', text: ['Withdraw some or all of your RRSP savings.', 'However, withdrawals are generally included in taxable income and may create a significant tax liability.'] },
          ],
        },
        {
          heading: 'Can You Open a RRIF Before Age 71?',
          text: [
            'Yes. You can generally convert some or all of your RRSP into a RRIF before age 71.',
            'There is no requirement to wait until age 71.',
            'However, the decision should consider your retirement income needs, tax situation and other financial resources.',
          ],
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'RRIF Minimum Withdrawal Rules', title: 'How Much Must You Withdraw Each Year?',
      text: 'Once a RRIF is established, minimum annual withdrawals generally begin in the following calendar year.',
      parts: [
        {
          heading: 'The minimum amount is calculated using:',
          items: [
            'The fair market value of the RRIF at the beginning of the year.',
            'The prescribed withdrawal factor.',
            "Your age, or your spouse's or common-law partner's age if the applicable election was made when establishing the RRIF.",
          ],
          after: 'The prescribed percentage generally increases with age.',
        },
        {
          heading: 'Example – RRIF Minimum Withdrawal',
          text: 'Assume:',
          items: ['RRIF value at the beginning of the year: $300,000', "Annuitant's age: 72", 'Illustrative prescribed factor: 5.40%'],
          itemStyle: 'dot',
          table: { columns: ['Description', 'Amount'], rows: [['RRIF Value', '$300,000'], ['Minimum Withdrawal Percentage', '5.40%'], ['Required Annual Withdrawal', '$16,200']] },
          after: [
            'In this example, the minimum annual withdrawal would be $16,200.',
            "The amount is calculated using the applicable prescribed factor and the RRIF's value at the beginning of the year.",
          ],
        },
        {
          cols: 2,
          cards: [
            { title: 'Can You Withdraw More Than the Minimum?', text: ['Yes.', 'You can withdraw more than the required minimum if you need additional retirement income.', 'However, withdrawals above the minimum may be subject to withholding tax at source.', 'The entire taxable withdrawal is generally included in your income for the year.'] },
            { title: 'Can You Withdraw Less Than the Minimum?', text: ['No.', 'You must receive at least the required annual minimum from your RRIF, subject to the applicable rules.'] },
          ],
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'RRIF Withdrawal Factors', title: 'Minimum Withdrawals Generally Increase With Age',
      text: [
        'The prescribed RRIF withdrawal factor is based on age.',
        'For most RRIFs, the factor is determined using the age of the annuitant at the beginning of the year.',
        'The following examples illustrate how the prescribed percentage changes with age.',
      ],
      parts: [
        {
          table: {
            columns: ['Age', 'Illustrative Minimum Withdrawal'],
            rows: [['65', '4.00%'], ['70', '5.00%'], ['71', '5.28%'], ['72', '5.40%'], ['75', '5.82%'], ['80', '6.82%'], ['85', '8.51%'], ['90', '11.92%'], ['95 or older', '20.00%']],
          },
          note: 'These are prescribed factors under the applicable RRIF rules.',
        },
        {
          heading: "Using Your Spouse's Age",
          text: [
            "When establishing a RRIF, you may generally elect to calculate the minimum withdrawal using your spouse's or common-law partner's age instead of your own.",
            'This can result in a lower required withdrawal when your spouse or partner is younger.',
            'The election must be made when establishing the RRIF and cannot generally be changed later.',
          ],
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'How Are RRIF Withdrawals Taxed?', title: 'Understand the Tax Implications of Retirement Income',
      text: [
        'RRIF withdrawals are generally included in your taxable income for the year.',
        'However, the amount of tax withheld at source depends on the type and amount of withdrawal.',
      ],
      parts: [
        {
          cols: 2,
          cards: [
            { title: 'Minimum RRIF Withdrawals', text: ['Financial institutions are generally not required to withhold income tax at source on the annual minimum RRIF payment.', 'However, the payment remains taxable income.', 'You may still owe income tax when you file your tax return.'] },
            { title: 'Withdrawals Above the Minimum', text: ['Additional withdrawals above the annual minimum are generally subject to withholding tax at source.', 'The withholding amount is not necessarily your final tax liability.', 'Your actual tax payable depends on your total income, applicable deductions, credits and province or territory of residence.'] },
          ],
        },
        {
          heading: 'Important Tax Considerations',
          text: 'Your RRIF income may affect:',
          items: ['Your marginal income tax rate.', 'Income-tested government benefits.', 'Old Age Security recovery tax.', 'Other tax credits and benefits.'],
        },
      ],
      closing: 'Planning the amount and timing of RRIF withdrawals can be an important part of retirement income management.',
    } },
    { type: 'rich', props: {
      label: 'RRIF and Pension Income Tax Benefits', title: 'Understand Potential Tax Planning Opportunities',
      text: 'Certain RRIF payments may qualify for pension income tax benefits, depending on your age and circumstances.',
      parts: [{
        cols: 2,
        cards: [
          { title: 'Pension Income Amount', text: [
            'Eligible RRIF income may qualify for the federal pension income amount.',
            'Generally, RRIF income can qualify when you are 65 or older at the end of the tax year.',
            "Certain exceptions may apply to individuals receiving eligible income because of a spouse's or common-law partner's death.",
            'The pension income amount is a non-refundable tax credit, subject to applicable limits and eligibility requirements.',
          ] },
          { title: 'Pension Income Splitting', text: [
            'Eligible pension income may be split with a spouse or common-law partner for tax purposes.',
            'For qualifying RRIF income, this may generally be available when the recipient meets the applicable age or survivor conditions.',
            'Up to 50% of eligible pension income may be allocated to a spouse or common-law partner through the applicable tax election.',
          ] },
        ],
      }],
      closing: [
        'Why This Matters',
        'Coordinating RRIF withdrawals between spouses may help manage household taxable income.',
        'The appropriate approach depends on your income, age, other retirement benefits and tax circumstances.',
      ],
    } },
    { type: 'rich', props: {
      label: 'Investment Options Inside a RRIF', title: 'Your Retirement Savings Can Continue to Be Invested',
      text: [
        'Opening a RRIF does not mean you need to move all your savings into cash.',
        'Depending on the financial institution and RRIF arrangement, eligible investments may include:',
      ],
      parts: [
        {
          cols: 3,
          cards: [
            { title: 'Exchange-Traded Funds (ETFs)', text: 'ETFs can provide exposure to different asset classes, markets and investment strategies.' },
            { title: 'Mutual Funds', text: 'Mutual funds pool money from investors and follow a defined investment mandate.' },
            { title: 'Stocks', text: 'Eligible individual company shares may form part of a RRIF portfolio.' },
            { title: 'Bonds and Fixed-Income Investments', text: 'These investments may provide interest income and help manage portfolio risk.' },
            { title: 'Guaranteed Investment Certificates (GICs)', text: 'GICs may provide a specified interest rate for an agreed period, subject to their terms.' },
          ],
        },
        {
          heading: 'Why Investment Planning Still Matters',
          text: 'Your investment strategy during retirement should consider:',
          items: ['Regular income requirements.', 'Investment time horizon.', 'Market risk and volatility.', 'Liquidity needs.', 'Inflation.', 'The possibility of living longer than expected.'],
          after: 'Your portfolio should reflect the balance between generating retirement income and managing the risk of depleting your savings.',
          note: 'Investment returns are not guaranteed, and withdrawals can reduce the amount remaining in your RRIF.',
        },
      ],
    } },
    { type: 'rich', props: {
      label: 'What Happens to a RRIF When You Die?', title: 'Include Your Retirement Savings in Your Estate Planning',
      text: [
        'Estate planning is an important consideration when establishing and managing a RRIF.',
        'When a RRIF annuitant dies, the general tax rule is that the fair market value of the RRIF is considered to have been received immediately before death.',
        "This amount is generally included in the deceased person's final income tax return.",
        'However, certain exceptions and rollover provisions may apply.',
      ],
      parts: [
        {
          cols: 3,
          cards: [
            { title: 'Spouse or Common-Law Partner as Successor Annuitant', text: ['If your spouse or common-law partner is properly designated as the successor annuitant, the RRIF may continue under their ownership.', 'They can continue receiving payments according to the RRIF rules.'] },
            { title: 'Spouse or Common-Law Partner as Beneficiary', text: ['In certain circumstances, eligible RRIF proceeds may be transferred to a qualifying registered account or used to purchase an eligible annuity for the surviving spouse or partner.', 'Specific requirements and deadlines apply.'] },
            { title: 'Other Beneficiaries', text: ['If another individual is named as the beneficiary, the tax treatment may differ.', "The RRIF value may be included in the deceased annuitant's income, depending on the circumstances and applicable rules."] },
          ],
        },
        {
          heading: 'Important Estate Planning Considerations',
          items: [
            'Review your RRIF beneficiary designations.',
            'Understand the difference between a beneficiary and successor annuitant.',
            'Coordinate your RRIF with your will and estate plan.',
            'Consider potential tax liabilities on death.',
            'Review the implications of naming a spouse or other beneficiary.',
          ],
        },
      ],
      closing: 'The appropriate designation depends on your family circumstances, estate objectives and applicable provincial law.',
    } },
    { type: 'rich', props: {
      label: 'RRIF vs Annuity', title: 'Two Different Ways to Generate Retirement Income',
      text: 'Both a RRIF and an annuity can provide retirement income, but they operate differently.',
      parts: [
        {
          table: {
            columns: ['Feature', 'RRIF', 'Annuity'],
            rows: [
              ['Investment Control', 'Retain control over eligible investments', 'Depends on the annuity contract'],
              ['Income', 'Based on withdrawals selected within applicable rules', 'Payments determined by the contract'],
              ['Minimum Withdrawal', 'Required annually', 'Not structured around RRIF minimums'],
              ['Market Exposure', 'Depends on investments held', 'Depends on the type of annuity'],
              ['Flexibility', 'Generally allows withdrawals above the minimum', 'Usually more limited once purchased'],
              ['Lifetime Income', 'Not automatically guaranteed for life', 'Can provide guaranteed lifetime payments if selected'],
            ],
          },
        },
        {
          heading: 'Which Option Is Right for You?',
          text: [
            'A RRIF may suit individuals who want continued investment flexibility and control over withdrawals.',
            'An annuity may suit individuals who prefer predictable contractual payments, particularly when lifetime income protection is a priority.',
          ],
        },
      ],
      closing: 'Some retirement strategies may combine both approaches.',
    } },
    { type: 'cards', props: {
      label: 'Common RRIF Mistakes to Avoid', title: 'Make Your Retirement Income More Manageable',
      text: ['Understanding RRIF rules can help you avoid unnecessary complications.', 'Consider these common mistakes:'],
      cards: [
        { title: '1. Forgetting the Annual Minimum Withdrawal', desc: 'Failing to meet the required minimum can result in compliance issues.' },
        { title: '2. Withdrawing Too Much Without Considering Tax', desc: 'Larger withdrawals can increase taxable income and affect income-tested benefits.' },
        { title: '3. Assuming Minimum Withdrawals Are Tax-Free', desc: 'Minimum payments are generally taxable even when no tax is withheld at source.' },
        { title: '4. Ignoring Investment Risk', desc: 'Your retirement portfolio still needs an investment strategy.' },
        { title: '5. Overlooking Inflation', desc: 'Your retirement income may need to support rising expenses over many years.' },
        { title: '6. Not Reviewing Beneficiary Designations', desc: 'Outdated designations can create complications for your estate and intended beneficiaries.' },
        { title: '7. Treating the RRIF as a Short-Term Account', desc: 'Retirement savings may need to support you for decades, depending on your age and circumstances.' },
      ],
    } },
    { type: 'rich', props: {
      label: 'How Finance With Preet Can Help', title: 'Build a Retirement Income Strategy With Greater Clarity',
      text: [
        'Retirement planning involves more than accumulating savings.',
        'It also requires understanding how to access your investments, manage withdrawals and coordinate different sources of retirement income.',
      ],
      parts: [{
        heading: 'At Finance With Preet, retirement planning discussions may include:',
        items: [
          'Understanding the transition from RRSP to RRIF.',
          'Reviewing retirement income requirements.',
          'Exploring RRIF withdrawal rules.',
          'Understanding tax considerations.',
          'Reviewing investment allocation and risk.',
          'Coordinating RRIF income with CPP and OAS.',
          'Reviewing beneficiary and estate planning considerations.',
        ],
      }],
      closing: 'The objective is to help you understand your options and make informed financial decisions as you move into retirement.',
      cta: { label: 'Book a Retirement Planning Consultation', href: CONSULT },
    } },
    { type: 'faq', props: { title: 'RRIF FAQs', items: [
      { q: 'What does RRIF stand for?', a: 'RRIF stands for Registered Retirement Income Fund.\n\nIt is a registered account designed to provide retirement income from accumulated savings.' },
      { q: 'At what age must I convert my RRSP to a RRIF?', a: 'You must generally mature your RRSP by December 31 of the year you turn 71.\n\nYou can transfer eligible savings into a RRIF, purchase an eligible annuity or withdraw the funds.' },
      { q: 'Can I open a RRIF before age 71?', a: 'Yes. You can generally establish a RRIF before age 71.\n\nHowever, the decision should consider your retirement income needs and tax situation.' },
      { q: 'When do RRIF minimum withdrawals start?', a: 'The minimum withdrawal requirement begins in the calendar year after the RRIF is established.\n\nThere is generally no minimum withdrawal requirement in the year the RRIF is first established.' },
      { q: 'How is the RRIF minimum withdrawal calculated?', a: "The minimum is generally calculated by multiplying the RRIF's fair market value at the beginning of the year by the prescribed age-based factor." },
      { q: 'Can I withdraw more than the RRIF minimum?', a: 'Yes. You can generally withdraw more than the minimum.\n\nHowever, additional withdrawals may be subject to withholding tax and are generally included in taxable income.' },
      { q: 'Do I pay tax on RRIF withdrawals?', a: 'Yes. RRIF withdrawals are generally taxable income.\n\nThe minimum payment may not have tax withheld at source, but you may still owe tax when filing your return.' },
      { q: "Can I use my spouse's age to calculate my RRIF minimum?", a: "Yes. When establishing a RRIF, you may generally elect to use your younger spouse's or common-law partner's age when calculating the minimum withdrawal.\n\nThis election must be made when establishing the RRIF." },
      { q: 'Can I continue investing inside a RRIF?', a: 'Yes. A RRIF can generally continue holding eligible investments.\n\nYour portfolio should reflect your retirement income needs, investment timeline and comfort with risk.' },
      { q: 'Can I transfer my RRIF to another financial institution?', a: 'Generally, you can transfer a RRIF directly to another eligible RRIF arrangement, subject to applicable rules and the terms of the institutions involved.' },
      { q: 'Can RRIF income qualify for pension income splitting?', a: 'Certain eligible RRIF income may qualify for pension income splitting with a spouse or common-law partner.\n\nAge and other eligibility conditions apply.' },
      { q: 'What happens to my RRIF when I die?', a: "Generally, the RRIF's fair market value is included in the deceased annuitant's income immediately before death.\n\nHowever, certain spouse, common-law partner and qualifying survivor provisions may allow a rollover or different tax treatment." },
      { q: 'Is a RRIF better than an annuity?', a: 'Neither option is automatically better.\n\nA RRIF generally provides more investment and withdrawal flexibility, while an eligible annuity can provide contractual income payments.\n\nThe appropriate choice depends on your retirement goals and financial circumstances.' },
      { q: 'Can I hold more than one RRIF?', a: 'Yes. You can generally hold multiple RRIFs.\n\nHowever, each RRIF must meet the applicable registration and withdrawal requirements.' },
    ] } },
  ],
}
