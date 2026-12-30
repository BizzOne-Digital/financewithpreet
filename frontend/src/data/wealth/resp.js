const ZOHO = "https://meet.zoho.ca/preet/investment-wealth-planning"

export default {
  metaTitle: "RESP Canada | Education Savings, Grants & Contribution Limits",
  metaDescription: "Learn how an RESP works in Canada. Explore government grants, contribution limits, investment options, withdrawal rules and ways to save for your child's education.",
  finalCta: {
    secondaryLabel: 'Explore Children Insurance', secondaryHref: '/financial-protection/children-insurance',
    title: "Give Their Future More Financial Possibilities",
    text: "Starting an education savings plan today can help you prepare for tomorrow's opportunities. Let's discuss how an RESP, government incentives and an investment strategy may fit into your family's financial plan.",
  },
  sections: [
    { type: "hero", props: {
      badge: "RESP",
      title: "Start Saving Today for Their Education Tomorrow",
      text: [
        "A child's education can be one of the most meaningful financial goals for a family.",
        "A Registered Education Savings Plan (RESP) can help you build education savings over time while taking advantage of government incentives available to eligible beneficiaries.",
        "Whether your child is a newborn or already approaching their teenage years, having an education savings strategy can help you prepare for future opportunities.",
      ],
      primaryCta: "Explore Education Savings Plan", primaryHref: "#content",
      secondaryCta: "Book a Wealth Planning Consultation", secondaryHref: ZOHO,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=80",
    } },
    { type: "rich", props: {
      label: "What Is an RESP?",
      title: "Understanding the Registered Education Savings Plan",
      text: [
        "A Registered Education Savings Plan (RESP) is a registered savings and investment arrangement designed to help individuals save for education after high school.",
        "Parents, grandparents, guardians and other eligible subscribers can open an RESP and name a beneficiary who may use the funds for qualifying post-secondary education.",
        "One of the biggest advantages is that the Government of Canada may contribute additional money through education savings incentives, depending on the beneficiary's eligibility and contributions.",
      ],
      parts: [
        { heading: "Key RESP Features", items: [
          "Contributions are not tax-deductible.",
          "Investment earnings accumulate tax-deferred while inside the plan.",
          "Eligible beneficiaries may receive government education savings grants.",
          "Eligible low-income families may qualify for the Canada Learning Bond.",
          "Funds can support qualifying education at universities, colleges, trade schools and apprenticeship programs.",
          "Contributions can generally be returned to the subscriber tax-free.",
        ] },
      ],
      closing: "An RESP can help families build an education fund while taking advantage of available government support.",
    } },
    { type: "rich", props: {
      label: "Who Can Open an RESP?",
      title: "Who Can Start an Education Savings Plan?",
      text: [
        "You do not have to be a child's parent to open an RESP.",
        "Depending on the plan structure, subscribers may include:",
      ],
      parts: [
        { items: ["Parents", "Grandparents", "Legal guardians", "Other relatives", "Friends"], itemStyle: "chips",
          after: "An RESP can be established for a child or, in certain circumstances, for an adult saving for their own education." },
        { cards: [
          { title: "Who Is the Beneficiary?", text: [
            "The beneficiary is the person whose qualifying education may be funded through the RESP.",
            "To receive contributions in a new RESP, the beneficiary generally needs a Social Insurance Number (SIN) and must be a Canadian resident, subject to applicable rules.",
          ] },
          { title: "When Should You Open an RESP?", text: [
            "Starting early gives contributions and potential investment earnings more time to accumulate.",
            "It can also provide more opportunities to receive annual Canada Education Savings Grant amounts.",
            "However, it is not necessarily too late to start saving if your child is older. Eligibility and grant rules should be reviewed based on the child's age and previous contribution history.",
          ] },
        ] },
      ],
    } },
    { type: "rich", props: {
      label: "Understanding Government Grants",
      title: "Government Support That Can Help Grow Education Savings",
      text: [
        "One of the most valuable RESP features is the opportunity to receive government education savings incentives.",
        "Two important federal programs are the Canada Education Savings Grant (CESG) and the Canada Learning Bond (CLB).",
      ],
      parts: [
        { cards: [
          { title: "1. Canada Education Savings Grant (CESG)", text: [
            "The basic CESG provides a government grant equal to 20% of eligible personal RESP contributions, up to the applicable annual and lifetime limits.",
            "For example: If you contribute $2,500 in a year, the basic CESG may add another $500 to the RESP.",
            "Key CESG limits:",
          ], items: [
            "Basic grant: 20% of eligible contributions.",
            "Maximum basic grant in a year: $500 per beneficiary.",
            "Maximum basic lifetime grant: $7,200 per beneficiary.",
            "Additional CESG may be available for eligible families based on adjusted family net income.",
            "Unused grant room may be carried forward, allowing eligible families to catch up on missed grant opportunities.",
            "With sufficient unused grant room, eligible contributions may attract up to $1,000 in basic CESG in a year, subject to the applicable rules.",
          ] },
          { title: "2. Canada Learning Bond (CLB)", text: [
            "The Canada Learning Bond is an additional government benefit designed to help eligible children from lower-income families save for post-secondary education.",
            "Eligible beneficiaries may receive:",
          ], items: [
            "An initial payment of $500.",
            "An additional $100 for each subsequent eligible year.",
            "Up to $2,000 over the eligible period.",
          ], after: "You do not need to make personal RESP contributions to receive the Canada Learning Bond." },
        ] },
      ],
      closing: [
        "Why These Grants Matter",
        "Government incentives can add to your education savings without requiring an equivalent increase in your personal contributions.",
        "Eligibility, income requirements and age-related conditions apply.",
      ],
    } },
    { type: "rich", props: {
      label: "How Much Should You Contribute?",
      title: "Building an RESP Contribution Strategy",
      text: [
        "There is no annual government-imposed contribution limit for RESPs established under the current rules.",
        "However, the lifetime contribution limit is $50,000 per beneficiary across all RESPs.",
      ],
      parts: [
        { text: "A contribution strategy should consider:", items: [
          "Your child's age.",
          "Your expected education savings goal.",
          "Your household budget.",
          "Available CESG contribution room.",
          "Other education savings.",
          "Your investment timeline.",
        ] },
        { heading: "Understanding the $2,500 Contribution Strategy", text: [
          "For many families, contributing $2,500 annually per beneficiary is a useful starting point when planning around the basic CESG.",
          "A $2,500 eligible annual contribution can attract the basic $500 CESG.",
          "Example: Annual RESP Contributions",
        ], table: {
          columns: ["Personal Contribution", "Basic CESG", "Total Added Before Investment Growth"],
          rows: [
            ["$1,000", "$200", "$1,200"],
            ["$1,500", "$300", "$1,800"],
            ["$2,000", "$400", "$2,400"],
            ["$2,500", "$500", "$3,000"],
          ],
        }, note: "Additional CESG may be available to eligible families. The example excludes additional grants and investment returns." },
        { heading: "Can You Contribute Monthly?", text: [
          "Yes. You can organize contributions around your budget.",
          "For example, contributing approximately $208.33 per month adds up to $2,500 over a year.",
        ] },
      ],
      closing: "Regular contributions can help make education savings part of your household financial routine.",
    } },
    { type: "rich", props: {
      label: "How Does an RESP Grow?",
      title: "Your Education Savings Can Be Invested for the Future",
      text: [
        "An RESP is a registered account, not a specific investment product.",
        "Depending on the plan and financial institution, the money may be invested in eligible options such as:",
      ],
      parts: [
        { items: ["Savings deposits", "Guaranteed Investment Certificates (GICs)", "Mutual funds", "Exchange-traded funds (ETFs)", "Eligible stocks and bonds"], itemStyle: "chips",
          after: "Investment earnings accumulate tax-deferred while they remain inside the RESP." },
        { heading: "Choosing Investments Based on Your Child's Age", text: "Your investment approach should reflect how long the money may remain invested and when it is likely to be needed.", cols: 3, cards: [
          { title: "Early Years", text: "When a child is young, there may be a longer investment horizon. Depending on your circumstances, a diversified growth-oriented strategy may be considered." },
          { title: "Middle Years", text: "As the education goal gets closer, it may be appropriate to review the portfolio's risk level and investment mix." },
          { title: "Approaching Post-Secondary Education", text: "When withdrawals are approaching, protecting the money needed for upcoming education expenses may become increasingly important." },
        ] },
      ],
      closing: [
        "Important Consideration",
        "Investment returns are not guaranteed.",
        "The value of investments can rise or fall, and a suitable strategy should reflect your timeline, risk tolerance and financial circumstances.",
      ],
    } },
    { type: "rich", props: {
      label: "What Can RESP Money Be Used For?",
      title: "Supporting Education Beyond High School",
      text: "An RESP is designed to help fund qualifying post-secondary education.",
      parts: [
        { cards: [
          { title: "Eligible programs may include:", items: [
            "Universities",
            "Colleges",
            "Trade schools",
            "Apprenticeship programs",
            "Other qualifying educational institutions in Canada or abroad",
          ] },
          { title: "What Expenses Can RESP Funds Help Cover?", text: "Depending on the type of withdrawal and applicable rules, education assistance payments may help cover:", items: [
            "Tuition and student fees",
            "Books and course materials",
            "Tools and equipment required for a program",
            "Rent and accommodation",
            "Transportation",
            "Other reasonable education-related expenses",
          ], after: "The funds are not limited to tuition alone." },
        ] },
        { heading: "What If Your Child Chooses a Different Path?", text: [
          "University is not the only route after high school.",
          "Eligible trade schools, colleges and apprenticeship programs may also qualify.",
        ] },
      ],
      closing: "The important consideration is whether the educational institution and program meet the applicable RESP requirements.",
    } },
    { type: "rich", props: {
      label: "How Do RESP Withdrawals Work?",
      title: "Understanding RESP Withdrawals",
      text: "RESP funds are generally accessed through two main types of payments.",
      parts: [
        { cards: [
          { title: "1. Educational Assistance Payments (EAPs)", text: [
            "EAPs consist of government grants and investment earnings paid to the beneficiary to support qualifying post-secondary education.",
            "These payments are generally included in the student's taxable income.",
            "Because many students have relatively low income while studying, the tax payable may be limited, depending on their individual circumstances.",
          ] },
          { title: "2. Withdrawal of Contributions", text: [
            "The original contributions made by the subscriber can generally be returned tax-free.",
            "These contributions have already been made with after-tax money.",
            "Depending on the plan and circumstances, the subscriber may also choose to provide these funds to the student.",
          ] },
        ] },
        { heading: "What Are the Initial Withdrawal Limits?", items: [
          "For a beneficiary enrolled in a qualifying full-time program, EAPs are generally limited to $8,000 during the first 13 consecutive weeks of enrolment.",
          "For a beneficiary in a qualifying part-time program, EAPs are generally limited to $4,000 during a 13-week period.",
        ], itemStyle: "dot", after: "Different rules may apply in specific circumstances." },
        { heading: "What Documents Are Required?", text: [
          "The RESP provider will generally request proof of enrolment and other information needed to process the payment.",
          "The provider can explain its withdrawal process and documentation requirements.",
        ] },
      ],
    } },
    { type: "rich", props: {
      label: "What Happens If Your Child Doesn't Pursue Post-Secondary Education?",
      title: "What If Your Education Plans Change?",
      text: [
        "Opening an RESP does not guarantee that your child will pursue post-secondary education.",
        "If the beneficiary does not attend an eligible program, there may still be options for handling the RESP.",
      ],
      parts: [
        { cards: [
          { title: "Option 1 — Change the Beneficiary", text: [
            "Depending on the plan type and applicable rules, you may be able to change the beneficiary.",
            "For example, a family RESP may allow funds to be used for another eligible sibling.",
          ] },
          { title: "Option 2 — Transfer to Another RESP", text: "In certain circumstances, funds may be transferred to another RESP, subject to the applicable rules and potential tax or grant consequences." },
          { title: "Option 3 — Return Your Contributions", text: [
            "Your original contributions can generally be returned to you tax-free.",
            "Government grants are generally returned to the government if they are not used for eligible education.",
          ] },
          { title: "Option 4 — Accumulated Income Payments", text: [
            "Under specific conditions, accumulated investment income may be paid to the subscriber as an accumulated income payment.",
            "These payments are generally taxable and may attract an additional tax unless an eligible transfer or other exception applies.",
          ] },
        ] },
      ],
      closing: [
        "A Helpful Reminder",
        "RESPs have rules governing how long they can remain open.",
        "Generally, contributions can be made for up to 31 years from the plan's opening, and the plan can remain open for up to 35 years, subject to exceptions.",
        "Understanding these rules before opening an RESP can help you choose a plan that fits your family's circumstances.",
      ],
    } },
    { type: "rich", props: {
      label: "Individual RESP vs Family RESP",
      title: "Which RESP Structure Should You Consider?",
      text: [
        "RESPs can be structured in different ways.",
        "Two common options are individual and family plans.",
      ],
      parts: [
        { cards: [
          { title: "Individual RESP", text: [
            "An individual RESP has one beneficiary.",
            "It may be suitable when you are saving for one child or when you want a separate plan for each beneficiary.",
          ] },
          { title: "Family RESP", text: [
            "A family RESP can have multiple beneficiaries, subject to eligibility and plan requirements.",
            "It may provide flexibility for families saving for more than one child.",
          ] },
        ] },
        { heading: "What Should You Consider?", items: [
          "Number of children.",
          "Age differences between beneficiaries.",
          "How contributions will be organized.",
          "How grants may be allocated.",
          "Flexibility if one child does not pursue post-secondary education.",
          "Plan fees and investment options.",
        ] },
      ],
      closing: "The right structure depends on your family's circumstances and the terms of the RESP contract.",
    } },
    { type: "cards", props: {
      cols: 4, label: "How Finance With Preet Can Help",
      title: "Create an Education Savings Strategy That Grows With Your Family",
      text: [
        "An RESP is more than a savings account.",
        "It is part of a longer-term financial plan that should consider your family's budget, education goals and investment timeline.",
        "We can help you:",
      ],
      cards: [
        { icon: "🔍", title: "Understand Your RESP Options", desc: "Learn about available plan structures, contribution rules and government incentives." },
        { icon: "🗓️", title: "Build a Contribution Strategy", desc: "Determine a contribution approach that fits your household budget and education savings goals." },
        { icon: "📊", title: "Explore Investment Options", desc: "Understand how investment choices may change as your child gets closer to post-secondary education." },
        { icon: "🔄", title: "Review Your Education Plan", desc: "Consider your RESP alongside other financial priorities and adjust your strategy as your circumstances change." },
      ],
      cta: { label: "Book a Wealth Planning Consultation", href: ZOHO },
    } },
    { type: "faq", props: {
      title: "RESP FAQs",
      items: [
        { q: "What is an RESP and how does it work in Canada?", a: "A Registered Education Savings Plan (RESP) is a registered savings and investment arrangement that helps families save for post-secondary education. Contributions can grow tax-deferred, and eligible beneficiaries may receive government education savings incentives." },
        { q: "Are RESP contributions tax-deductible?", a: "No. RESP contributions are made with after-tax money and are not deductible from your taxable income. However, investment earnings accumulate tax-deferred while inside the plan." },
        { q: "How much can I contribute to an RESP?", a: "There is no annual contribution limit under the current rules. However, the lifetime contribution limit is $50,000 per beneficiary across all RESPs." },
        { q: "How much government grant can an RESP receive?", a: "The basic Canada Education Savings Grant provides 20% of eligible contributions, up to $500 annually and $7,200 over the beneficiary's lifetime. Additional grant amounts may be available based on family income and unused grant room." },
        { q: "What is the Canada Learning Bond?", a: "The Canada Learning Bond is a government benefit for eligible children from lower-income families. It can provide up to $2,000 toward post-secondary education savings, and personal RESP contributions are not required to receive it." },
        { q: "Can grandparents open an RESP for their grandchildren?", a: "Yes. Grandparents can generally open an RESP and name their grandchild as the beneficiary. They should coordinate with the child's parents or guardians to avoid unnecessary duplication and contribution-limit issues." },
        { q: "Can I open an RESP for more than one child?", a: "Yes. You can establish separate individual plans or consider a family RESP where the beneficiaries meet the eligibility requirements." },
        { q: "Can RESP money be used for college or trade school?", a: "Yes. Eligible post-secondary programs can include universities, colleges, trade schools and apprenticeship programs, provided the institution and program meet the applicable requirements." },
        { q: "How are RESP withdrawals taxed?", a: "Original contributions can generally be returned tax-free. Educational Assistance Payments, which include grants and investment earnings, are generally taxable to the student when received." },
        { q: "What happens if my child doesn't attend university?", a: "Your child may still pursue another eligible education program. If they do not pursue qualifying post-secondary education, you may have options such as changing the beneficiary, returning contributions or transferring eligible amounts, subject to the applicable rules." },
        { q: "Can I withdraw RESP money whenever I want?", a: "You may generally request the return of your original contributions, subject to plan terms and applicable grant rules. Educational Assistance Payments require the beneficiary to meet the qualifying education requirements." },
        { q: "Is it too late to open an RESP for an older child?", a: "Not necessarily. You may still be able to open an RESP and contribute for an older child, but the available grant opportunities depend on age, previous contributions and eligibility requirements. Specific rules apply to CESG eligibility at ages 16 and 17." },
        { q: "Can I have more than one RESP for my child?", a: "Yes. However, the $50,000 lifetime contribution limit and CESG lifetime limit apply across all RESPs for the same beneficiary. Coordinate contributions across plans to avoid excess contributions." },
        { q: "When should I start an RESP?", a: "Starting early can provide more time for contributions, government grants and potential investment earnings to accumulate. However, families can still explore education savings options when their children are older." },
      ],
    } },
  ],
}
