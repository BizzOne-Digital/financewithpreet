const ZOHO = "https://meet.zoho.ca/preet/investment-wealth-planning"

export default {
  metaTitle: "Non-Registered Investments Canada | Tax & Investment Planning",
  metaDescription: "Understand non-registered investments in Canada. Explore investment options, taxation, capital gains and how taxable accounts can complement your TFSA, RRSP and broader wealth strategy.",
  finalCta: {
    title: "Your Investment Strategy Can Go Beyond Registered Accounts",
    text: "Whether you're expanding your existing portfolio or exploring non-registered investments for the first time, understanding the options and tax considerations is an important starting point. Let's discuss how different investment accounts may fit into your financial goals.",
  },
  sections: [
    { type: "hero", props: {
      badge: "Non-Registered Investments",
      title: "Explore Investment Opportunities Beyond Registered Accounts",
      text: [
        "Registered accounts such as TFSAs, RRSPs and FHSAs offer valuable tax advantages, but they aren't the only ways to invest.",
        "A non-registered investment account can provide additional flexibility for growing and managing your investments beyond registered account contribution limits.",
        "Understanding how these accounts work, including their tax implications, can help you make more informed financial decisions.",
      ],
      primaryCta: "Explore My Investment Options", primaryHref: "#content",
      secondaryCta: "Book a Wealth Planning Consultation", secondaryHref: ZOHO,
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80",
    } },
    { type: "rich", props: {
      label: "What Are Non-Registered Investments?", title: "Understanding Non-Registered Investment Accounts",
      text: [
        "A non-registered investment account is an investment account that does not have the special tax treatment associated with registered accounts such as TFSAs, RRSPs, RESPs and FHSAs.",
        "Unlike registered accounts, non-registered accounts generally do not have government-set annual contribution limits.",
        "You can use them to hold eligible investments and build a portfolio based on your financial goals and investment preferences.",
        "However, investment income and realized gains may be subject to tax.",
      ],
      parts: [
        { heading: "Key Features", items: [
          "No annual government-set contribution limit.",
          "No lifetime contribution limit.",
          "Access to a variety of eligible investment options.",
          "Investment income may be taxable.",
          "Capital gains may be taxable when investments are sold or otherwise disposed of.",
          "Withdrawals are generally flexible, subject to investment liquidity and account terms.",
          "Can complement registered investment accounts.",
        ] },
      ],
      closing: "A non-registered account can provide another way to organize your investments as your financial needs evolve.",
    } },
    { type: "steps", props: {
      label: "When Should You Consider a Non-Registered Account?",
      title: "When Your Investment Strategy Needs More Flexibility",
      text: "A non-registered account may be worth exploring when your financial goals extend beyond your available registered account contribution room.",
      steps: [
        { title: "You've Used Your Available TFSA Room", desc: "If you've contributed your available TFSA room, a non-registered account may provide another place to invest." },
        { title: "You're Looking to Invest Additional Savings", desc: "You may have savings available beyond what you currently plan to contribute to registered accounts. A non-registered account can provide additional investment capacity." },
        { title: "You're Building Wealth Outside Retirement Accounts", desc: "You may want to invest toward financial goals that do not fit neatly into an RRSP or other registered account." },
        { title: "You Want Greater Contribution Flexibility", desc: "Non-registered accounts generally do not have the annual and lifetime contribution limits associated with registered accounts." },
        { title: "You're Coordinating Multiple Financial Goals", desc: "A non-registered account may form part of a broader strategy involving homeownership, retirement, wealth accumulation and other financial priorities." },
      ],
      closing: "A non-registered account is not automatically the next step after using your TFSA. Your available registered contribution room, financial goals, tax situation and investment timeline should all be considered.",
    } },
    { type: "rich", props: {
      label: "What Can You Invest In?", title: "Explore Different Investment Options",
      text: "Depending on the account provider and account structure, non-registered accounts may offer access to different investment products.",
      parts: [
        { cols: 3, cards: [
          { title: "Stocks", text: ["Investments representing ownership in publicly traded companies.", "Their market values can fluctuate, and returns are not guaranteed."] },
          { title: "Exchange-Traded Funds (ETFs)", text: "Investment funds traded on an exchange that can provide exposure to different securities, sectors or markets." },
          { title: "Mutual Funds", text: "Investment funds that pool money from investors and are managed according to a specific investment mandate." },
          { title: "Bonds and Fixed-Income Investments", text: "Investments that may provide interest income, subject to issuer and market risks." },
          { title: "Guaranteed Investment Certificates (GICs)", text: "Deposit products that generally provide a specified interest rate for a defined term, subject to their terms and conditions." },
          { title: "Cash and Savings", text: "Certain non-registered accounts can hold cash or interest-bearing savings." },
        ] },
      ],
      closing: [
        "Choosing the Right Investments",
        "The appropriate investment selection depends on your financial objectives, time horizon, risk tolerance, investment knowledge and overall financial circumstances.",
        "An investment that is appropriate for one person may not be appropriate for another.",
      ],
    } },
    { type: "rich", props: {
      label: "Understanding Taxation", title: "How Are Non-Registered Investments Taxed in Canada?",
      text: [
        "One of the most important differences between registered and non-registered accounts is how investment income is treated for tax purposes.",
        "In a non-registered account, different types of investment income can receive different tax treatment.",
      ],
      parts: [
        { cards: [
          { title: "1. Interest Income", text: "Interest earned from investments such as savings deposits, GICs and certain bonds is generally included in your taxable income." },
          { title: "2. Dividend Income", text: ["Dividends received from eligible Canadian corporations may qualify for the dividend tax credit, subject to applicable rules.", "Foreign dividends generally do not qualify for the Canadian dividend tax credit."] },
          { title: "3. Capital Gains", text: ["When you sell an investment for more than its adjusted cost base and applicable selling expenses, you may realize a capital gain.", "Only the taxable portion of a capital gain is included in your income, based on the applicable tax rules."] },
          { title: "4. Capital Losses", text: ["If you sell an investment for less than its adjusted cost base and applicable expenses, you may realize a capital loss.", "Eligible capital losses can generally be used to offset taxable capital gains, subject to tax rules."] },
        ] },
      ],
      closing: [
        "Why Does This Matter?",
        "The type of investment you hold can affect how much tax you may owe.",
        "Understanding the tax treatment of interest, dividends and capital gains is an important part of non-registered investment planning.",
        "Tax treatment depends on the investment, transaction and your individual circumstances. Income earned through trading activity may also receive different treatment from income earned through investments held as capital property.",
      ],
    } },
    { type: "rich", props: {
      label: "Registered vs Non-Registered Accounts", title: "Understanding Where Your Investments Are Held",
      text: "Different account types offer different features and tax treatments.",
      parts: [
        { table: {
          columns: ["Feature", "TFSA", "RRSP", "FHSA", "Non-Registered"],
          rows: [
            ["Contributions tax-deductible", "No", "Generally yes", "Generally yes", "No"],
            ["Investment growth", "Generally tax-free", "Tax-deferred", "Generally tax-free", "Taxable under applicable rules"],
            ["Withdrawals", "Generally tax-free", "Generally taxable", "Qualifying home withdrawals are tax-free", "Generally no tax merely for withdrawing cash, but selling investments may trigger tax"],
            ["Annual contribution limits", "Yes", "Based on RRSP deduction limit", "Yes", "No government-set annual limit"],
            ["Main purpose", "Flexible savings and investing", "Retirement savings", "First-home savings", "Additional investment flexibility"],
          ],
        } },
        { heading: "Which Account Should You Consider?", cols: 4, cards: [
          { title: "TFSA", text: "May be useful for flexible savings and investments with generally tax-free growth and withdrawals." },
          { title: "RRSP", text: "May be useful for retirement savings through eligible tax-deductible contributions and tax-deferred investment growth." },
          { title: "FHSA", text: "Designed to help eligible first-time home buyers save toward a qualifying home." },
          { title: "Non-Registered Account", text: "May provide additional investment capacity when registered accounts and other financial priorities have been considered." },
        ] },
      ],
      closing: [
        "The Bigger Picture",
        "These accounts do not necessarily compete with one another.",
        "Depending on your circumstances, you may use several account types as part of a coordinated investment strategy.",
        "Explore: [TFSA](/wealth-planning/tfsa) | [FHSA](/wealth-planning/fhsa) | [Retirement Planning](/wealth-planning/retirement-planning)",
      ],
    } },
    { type: "rich", props: {
      label: "Understanding Adjusted Cost Base", title: "Why Investment Records Matter",
      text: [
        "When you invest through a non-registered account, keeping accurate records is important.",
        "One key concept is Adjusted Cost Base (ACB).",
        "ACB generally represents the cost of an investment for tax purposes, adjusted for certain transactions and expenses.",
        "It is used to help calculate capital gains and losses when you dispose of an investment.",
      ],
      parts: [
        { heading: "Simple Example", text: [
          "Suppose you purchase an investment for $10,000.",
          "Later, you sell it for $13,000 and incur $100 in eligible selling expenses.",
          "Your illustrative capital gain would be:",
        ], table: {
          columns: ["Description", "Amount"],
          rows: [
            ["Sale proceeds", "$13,000"],
            ["Original adjusted cost base", "$10,000"],
            ["Selling expenses", "$100"],
            ["Capital gain", "$2,900"],
          ],
        }, note: "The taxable portion of the capital gain is determined under the applicable tax rules." },
      ],
      closing: [
        "Why Is ACB Important?",
        "Your investment account statement may not always contain all the information needed to calculate your personal tax position.",
        "Reinvested distributions, return of capital, investment transfers and certain corporate actions can affect ACB.",
        "Keeping complete records can help you calculate gains and losses accurately.",
      ],
    } },
    { type: "rich", props: {
      label: "Tax-Efficient Investment Planning", title: "Consider Tax Alongside Your Investment Strategy",
      text: [
        "Investment planning should consider both the investments you hold and the accounts in which you hold them.",
        "A non-registered account introduces additional tax considerations that may influence your overall financial strategy.",
      ],
      parts: [
        { heading: "What Should You Consider?", cols: 3, cards: [
          { title: "Type of Investment Income", text: "Interest, dividends and capital gains may receive different tax treatment." },
          { title: "Investment Time Horizon", text: "Your expected holding period and withdrawal needs can influence your investment choices." },
          { title: "Taxable Income", text: "Your income and applicable marginal tax rate can affect the tax impact of investment income." },
          { title: "Investment Fees", text: "Fees and transaction costs can affect your overall investment results." },
          { title: "Record Keeping", text: "Maintaining accurate records of contributions, purchases, sales, distributions and transfers can help with tax reporting." },
        ] },
      ],
      closing: [
        "A Broader Perspective",
        "Tax efficiency should be considered alongside investment risk, diversification, liquidity and your financial goals.",
        "The lowest-tax investment is not automatically the most appropriate investment for your circumstances.",
      ],
    } },
    { type: "cards", props: {
      label: "How Finance With Preet Can Help",
      title: "Bring Your Investments Together With a Clear Strategy",
      text: [
        "A non-registered account can be an important part of a broader wealth-building strategy.",
        "We can help you understand how different investment accounts may fit together and what factors to consider when expanding your investment portfolio.",
      ],
      cards: [
        { icon: "🔍", title: "Understand Your Investment Options", desc: "Explore the differences between registered and non-registered investment accounts." },
        { icon: "🎯", title: "Review Your Financial Goals", desc: "Consider your investment timeline, available savings and financial priorities." },
        { icon: "🧾", title: "Understand Tax Considerations", desc: "Learn how interest, dividends and capital gains may affect investments held outside registered accounts." },
        { icon: "🧩", title: "Build a Diversified Strategy", desc: "Consider investment allocation and diversification in the context of your overall portfolio." },
        { icon: "🔄", title: "Review Your Progress", desc: "Revisit your strategy as your investments, income and financial goals change." },
      ],
      cta: { label: "Book a Wealth Planning Consultation", href: ZOHO },
    } },
    { type: "faq", props: {
      title: "Non-Registered Investment FAQs",
      items: [
        { q: "What is a non-registered investment account in Canada?", a: "A non-registered investment account is an account that allows you to hold investments outside registered plans such as TFSAs, RRSPs and FHSAs. Investment income and realized gains may be subject to tax." },
        { q: "When should I consider a non-registered investment account?", a: "You may consider one when you have investment savings beyond your available registered account contribution room or when your financial strategy requires additional flexibility. Your overall financial position and tax circumstances should be considered first." },
        { q: "Are non-registered investments taxable in Canada?", a: "Investment income and realized capital gains in non-registered accounts are generally subject to Canadian tax rules. The treatment depends on whether the income is interest, dividends or capital gains." },
        { q: "What investments can I hold in a non-registered account?", a: "Depending on the financial institution and account structure, eligible investments may include stocks, ETFs, mutual funds, bonds, GICs and cash." },
        { q: "What is the difference between a TFSA and a non-registered account?", a: "A TFSA provides generally tax-free investment growth and withdrawals, subject to its rules and limits. A non-registered account generally has no government-set annual contribution limit, but investment income and realized gains may be taxable." },
        { q: "How are dividends taxed in a non-registered account?", a: "Eligible dividends from Canadian corporations may qualify for the dividend gross-up and tax credit system. Other dividends and foreign dividends can receive different tax treatment." },
        { q: "How are capital gains taxed?", a: "A capital gain generally occurs when an investment is sold or otherwise disposed of for more than its adjusted cost base and applicable expenses. The taxable portion is included in income according to the rules applicable to that tax year." },
        { q: "Can I withdraw money from a non-registered account at any time?", a: "Generally, yes, subject to the liquidity of your investments and your financial institution's account terms. Withdrawing cash does not automatically create tax, but selling or disposing of an investment may result in a taxable gain or loss." },
        { q: "What is Adjusted Cost Base?", a: "Adjusted Cost Base (ACB) is the cost of an investment for tax purposes, adjusted for certain transactions and expenses. It is used to help calculate capital gains and losses when an investment is disposed of." },
        { q: "Can I hold ETFs in a non-registered account?", a: "Yes. Eligible ETFs can generally be held in non-registered investment accounts. However, distributions and sales may have tax implications that should be understood." },
        { q: "Can I use a non-registered account for retirement savings?", a: "Yes. A non-registered account can complement registered retirement savings and provide additional investment flexibility. It may be considered alongside an RRSP and TFSA as part of a broader retirement strategy." },
        { q: "Should I invest in a non-registered account before maxing out my TFSA?", a: "There is no universal answer. Consider your financial goals, available contribution room, debt, emergency savings, expected tax situation and investment timeline before deciding how to allocate your money." },
      ],
    } },
  ],
}
