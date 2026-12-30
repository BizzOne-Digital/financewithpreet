const ZOHO = "https://meet.zoho.ca/preet/investment-wealth-planning"

export default {
  metaTitle: "Investment Planning Canada | Build a Strategy Around Your Goals",
  metaDescription: "Create an investment strategy aligned with your financial goals, timeline and comfort with risk. Explore investment options and planning strategies for Canadians.",
  finalCta: {
    contact: true,
    title: "Your Financial Goals Deserve a Clear Investment Strategy",
    text: ["Whether you are just getting started or reviewing an existing portfolio, understanding your investment options is an important step towards making informed financial decisions.", "Let's discuss your goals and explore an investment strategy that reflects your financial priorities."],
  },
  sections: [
    { type: "hero", props: {
      badge: "Investment Planning",
      title: "Build an Investment Strategy Around Your Goals",
      text: [
        "Investing is more than choosing stocks or funds. It is about having a clear strategy that connects your money with the goals you want to achieve.",
        "Whether you are investing for retirement, your child's education, a future home or long-term wealth, the right investment approach starts with understanding your financial situation.",
      ],
      primaryCta: "Book a Consultation", primaryHref: ZOHO,
      secondaryCta: "Explore Wealth Planning", secondaryHref: "/wealth-planning",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1400&q=80",
    } },
    { type: "rich", props: {
      label: "What Is Investment Planning?", title: "Give Your Investments a Clear Direction",
      text: [
        "Investment planning is the process of creating a structured approach to growing and managing your money over time.",
        "It considers your financial goals, investment timeline, comfort with risk and overall financial situation to help determine an appropriate investment strategy.",
      ],
      parts: [
        { text: "A well-structured investment plan can help you:", items: [
          "Establish clear financial objectives.",
          "Choose suitable investment accounts and products.",
          "Understand the relationship between risk and potential returns.",
          "Build a diversified investment portfolio.",
          "Develop a consistent contribution strategy.",
          "Review and adjust your investments as your circumstances change.",
        ] },
      ],
      closing: "The objective is not simply to invest more. It is to invest with purpose and direction.",
    } },
    { type: "rich", props: {
      label: "Start With Your Financial Goals", title: "Every Investment Should Have a Purpose",
      text: [
        "Before selecting investments, it is important to understand what you are investing for.",
        "Different goals may require different investment strategies.",
      ],
      parts: [
        { cols: 3, cards: [
          { title: "Short-Term Goals", text: ["Timeline: Generally within 1–3 years.", "Examples:"],
            items: ["Saving for a planned purchase.", "Building funds for an upcoming expense.", "Setting aside money for a major life event."],
            after: "Your priority may be preserving your savings and maintaining access to your money." },
          { title: "Medium-Term Goals", text: ["Timeline: Generally 3–10 years.", "Examples:"],
            items: ["Saving for a home purchase.", "Preparing for a major family expense.", "Building funds for future financial commitments."],
            after: "Your investment approach should consider the balance between growth potential, risk and when you will need the money." },
          { title: "Long-Term Goals", text: ["Timeline: Generally 10 years or more.", "Examples:"],
            items: ["Retirement planning.", "Long-term wealth accumulation.", "Building financial resources for future generations."],
            after: "A longer investment horizon may provide more flexibility to manage market fluctuations, depending on your financial situation and risk capacity." },
        ] },
      ],
    } },
    { type: "rich", props: {
      label: "Understand Your Investment Risk", title: "Choose an Investment Approach That Reflects Your Comfort With Risk",
      text: [
        "Every investment involves some level of risk.",
        "Understanding how much risk you can accept and financially manage is an important part of investment planning.",
        "Two important considerations are:",
      ],
      parts: [
        { cards: [
          { title: "Risk Tolerance", text: ["Risk tolerance is how comfortable you feel when the value of your investments fluctuates.", "For example:"], items: [
            "Are you comfortable seeing temporary declines in your portfolio?",
            "Would market volatility cause you to sell your investments?",
            "Do you prefer a more stable investment experience?",
          ] },
          { title: "Risk Capacity", text: ["Risk capacity is your financial ability to withstand investment losses without compromising your financial goals.", "It may depend on:"], items: [
            "Your income and financial stability.",
            "Your existing savings and emergency funds.",
            "Your investment timeline.",
            "Your debt and financial obligations.",
            "How soon you need access to your money.",
          ] },
        ] },
      ],
      closing: "Your investment strategy should consider both your emotional comfort and your financial ability to manage risk.",
    } },
    { type: "rich", props: {
      label: "Build a Diversified Investment Portfolio", title: "Avoid Depending on a Single Investment",
      text: [
        "A diversified portfolio spreads investments across different asset classes, industries, geographic regions and investment types.",
        "This can help reduce the impact of relying too heavily on one investment or market segment.",
      ],
      parts: [
        { cols: 3, cards: [
          { title: "Equities", text: "Investments in companies that offer potential for long-term growth but can experience significant market fluctuations." },
          { title: "Fixed-Income Investments", text: ["Examples include bonds and certain fixed-income funds.", "These may provide income and help balance portfolio risk, although they also carry risks."] },
          { title: "Exchange-Traded Funds (ETFs)", text: "Funds that trade on stock exchanges and can provide exposure to a collection of investments through a single holding." },
          { title: "Mutual Funds", text: "Investment funds that pool money from multiple investors and invest according to a defined mandate." },
          { title: "Guaranteed Investment Certificates (GICs)", text: "Deposits that generally provide a specified interest rate for an agreed period, subject to the terms and conditions of the institution and product." },
        ] },
        { heading: "Why Diversification Matters", text: "A diversified portfolio can help:", items: [
          "Spread investment exposure.",
          "Reduce concentration in individual companies or sectors.",
          "Access different markets and asset classes.",
          "Align portfolio construction with your investment objectives.",
        ] },
      ],
      closing: "Diversification does not eliminate investment risk or guarantee a profit.",
    } },
    { type: "cards", props: {
      label: "Choose the Right Investment Account",
      title: "The Account You Choose Matters",
      text: [
        "In Canada, different investment accounts have different tax treatments, contribution rules and purposes.",
        "Choosing the appropriate account is an important part of your overall investment strategy.",
      ],
      cards: [
        { icon: "💰", title: "TFSA – Tax-Free Savings Account", desc: ["A TFSA can support short-term and long-term financial goals.", "Investment income and qualifying withdrawals are generally tax-free."], to: "/wealth-planning/tfsa", linkText: "Explore TFSA Planning" },
        { icon: "🧓", title: "RRSP – Registered Retirement Savings Plan", desc: ["An RRSP is designed primarily to support retirement savings.", "Contributions may be tax-deductible, and investment income is generally tax-deferred until withdrawn."], to: "/wealth-planning/retirement-planning", linkText: "Explore Retirement Planning" },
        { icon: "🏠", title: "FHSA – First Home Savings Account", desc: ["An FHSA is designed to help eligible Canadians save towards purchasing their first qualifying home.", "Eligible contributions may be tax-deductible, and qualifying withdrawals are tax-free."], to: "/wealth-planning/fhsa", linkText: "Explore FHSA Planning" },
        { icon: "🎓", title: "RESP – Registered Education Savings Plan", desc: ["An RESP helps families save for a child's post-secondary education.", "Eligible contributions may attract government education savings incentives."], to: "/wealth-planning/resp", linkText: "Explore RESP Planning" },
        { icon: "📂", title: "Non-Registered Investment Account", desc: ["A non-registered account provides additional investment flexibility without the contribution limits associated with registered accounts.", "However, investment income and realized gains may be taxable."], to: "/wealth-planning/non-registered-investments", linkText: "Explore Non-Registered Investments" },
      ],
      closing: "The appropriate account depends on your goals, eligibility, available contribution room, tax situation and investment timeline.",
    } },
    { type: "rich", props: {
      label: "Develop a Consistent Investment Strategy", title: "Small, Consistent Contributions Can Support Long-Term Goals",
      text: [
        "Building an investment portfolio does not always require a large initial investment.",
        "A regular contribution strategy can help make investing part of your financial routine.",
      ],
      parts: [
        { heading: "For example:", table: {
          columns: ["Monthly Contribution", "Annual Contribution", "Contribution Over 10 Years"],
          rows: [
            ["$100", "$1,200", "$12,000"],
            ["$250", "$3,000", "$30,000"],
            ["$500", "$6,000", "$60,000"],
            ["$750", "$9,000", "$90,000"],
            ["$1,000", "$12,000", "$120,000"],
          ],
        }, note: "Illustrative contribution amounts only. Investment growth, fees, taxes and market fluctuations are not included." },
        { heading: "Benefits of Regular Investing", items: [
          "Encourages financial discipline.",
          "Helps make investing part of your monthly budget.",
          "Reduces the pressure to identify one perfect time to invest.",
          "Allows you to build your portfolio gradually.",
        ] },
      ],
      closing: "Consistency does not remove market risk, but it can help you follow a structured investment approach.",
    } },
    { type: "rich", props: {
      label: "Review and Monitor Your Investments", title: "Your Investment Strategy Should Evolve With Your Life",
      text: [
        "Your financial goals and circumstances may change over time.",
        "An investment strategy that was suitable several years ago may need to be reviewed as you approach a major financial milestone.",
      ],
      parts: [
        { text: "Consider reviewing your investment plan when:", items: [
          "Your income or employment situation changes.",
          "You purchase a home or take on significant debt.",
          "You start a family.",
          "Your retirement timeline changes.",
          "Your investment goals or risk tolerance change.",
          "Your portfolio moves away from its intended asset allocation.",
        ] },
      ],
      closing: "Regular reviews can help assess whether your investment strategy continues to reflect your financial objectives.",
    } },
    { type: "cards", props: {
      label: "Connect Your Investments With Your Life Goals", cols: 4,
      title: "One Financial Plan. Multiple Goals.",
      text: [
        "Investment planning should work alongside your broader financial plan.",
        "Explore how different investment strategies can support the milestones that matter to you.",
      ],
      cards: [
        { icon: "🏠", title: "Planning for Your First Home", desc: "Understand how FHSA and TFSA strategies may support your down payment savings.", to: "/wealth-planning/first-home-savings", linkText: "Explore First Home Savings" },
        { icon: "🎓", title: "Planning for Your Child's Education", desc: "Learn how an RESP and eligible government incentives can support future education expenses.", to: "/wealth-planning/education-planning", linkText: "Explore Education Planning" },
        { icon: "📈", title: "Building Long-Term Wealth", desc: "Create a structured approach to growing your investments and managing your financial resources.", to: "/wealth-planning/wealth-building", linkText: "Explore Wealth Building" },
        { icon: "🌅", title: "Preparing for Retirement", desc: "Understand how RRSP, TFSA and other investment strategies can support your retirement objectives.", to: "/wealth-planning/retirement-planning", linkText: "Explore Retirement Planning" },
      ],
    } },
    { type: "rich", props: {
      label: "How Finance With Preet Can Help", title: "Investment Planning That Starts With Understanding Your Goals",
      text: [
        "Every financial situation is different. Your investment strategy should reflect your priorities, financial circumstances and comfort with risk.",
        "At Finance With Preet, the focus is on helping you understand your options and make informed financial decisions.",
      ],
      parts: [
        { text: "Our investment planning discussions may include:", items: [
          "Understanding your current financial position.",
          "Identifying short-term and long-term investment goals.",
          "Reviewing your investment timeline and risk profile.",
          "Exploring suitable investment account options.",
          "Understanding diversification and portfolio structure.",
          "Establishing a contribution and review strategy.",
        ] },
      ],
      closing: "The goal is to help you approach investing with greater clarity and a plan that reflects your financial priorities.",
      cta: { label: "Book an Investment Planning Consultation", href: ZOHO },
    } },
    { type: "faq", props: {
      title: "Investment Planning FAQs",
      items: [
        { q: "What is investment planning?", a: "Investment planning is the process of developing a strategy for investing your money based on your financial goals, time horizon, risk tolerance and financial circumstances." },
        { q: "How do I start investing in Canada?", a: "Start by reviewing your financial situation, establishing an emergency savings plan, identifying your goals and understanding your investment timeline and risk tolerance.\n\nYou can then explore suitable investment accounts and products based on your circumstances." },
        { q: "How much money do I need to start investing?", a: "The amount depends on the investment account and product you choose.\n\nSome investment platforms and products allow you to start with relatively small amounts. Regular contributions can help you build your portfolio over time." },
        { q: "What is the difference between saving and investing?", a: "Saving generally focuses on preserving money and maintaining access to funds.\n\nInvesting involves putting money into financial assets with the potential for growth or income, while accepting the associated investment risks." },
        { q: "What is diversification in investing?", a: "Diversification means spreading investments across different asset classes, industries, geographic regions or investment types.\n\nIt can help reduce concentration risk, although it does not eliminate the possibility of losses." },
        { q: "What is asset allocation?", a: "Asset allocation refers to how your investment portfolio is divided among different asset classes, such as equities, fixed income and cash or cash equivalents.\n\nIt is an important factor in determining the overall risk and characteristics of a portfolio." },
        { q: "Should I invest in a TFSA or RRSP?", a: "The right account depends on your income, tax situation, financial goals, available contribution room and expected future tax circumstances.\n\nBoth accounts have different benefits and withdrawal rules." },
        { q: "Are ETFs a good investment option?", a: "ETFs can provide exposure to a diversified collection of investments and are available in many different investment categories.\n\nHowever, their suitability depends on their holdings, costs, risks and how they fit into your overall portfolio." },
        { q: "What is dollar-cost averaging?", a: "Dollar-cost averaging involves investing a fixed amount at regular intervals, regardless of market conditions.\n\nIt can help establish a consistent investing routine, but it does not guarantee profits or protect against losses." },
        { q: "How often should I review my investment portfolio?", a: "Your portfolio should be reviewed periodically and when significant changes occur in your financial situation, investment goals or risk tolerance.\n\nThe appropriate review frequency depends on your circumstances and investment strategy." },
        { q: "Can I lose money when investing?", a: "Yes. Investments can decline in value, and you may receive less than the amount you originally invested.\n\nUnderstanding the risks associated with each investment is essential before making an investment decision." },
        { q: "Do I need a financial plan before investing?", a: "A financial plan can help establish priorities, identify financial obligations and determine how investing fits into your broader financial objectives.\n\nIt can also help you avoid investing money that may be needed for immediate expenses or upcoming financial commitments." },
      ],
    } },
  ],
}
