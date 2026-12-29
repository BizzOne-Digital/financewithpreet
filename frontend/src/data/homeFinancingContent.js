// Content for all Home Financing subpages, rendered by HomeFinancingSub.jsx via the block components.
export const pages = {

  'mortgage-refinancing': {
    finalCta: {
      title: 'Before You Refinance, Let’s Look at the Numbers.',
      text: 'Your home equity is an important financial asset. Let’s make sure any refinancing decision supports your goals and makes sense beyond today’s numbers.',
    },
    sections: [
      { type: 'hero', props: {
        badge: 'Mortgage Refinancing',
        title: 'Make Your Home Equity Work With a Plan',
        text: [
          'Your home may have built significant equity over time. Mortgage refinancing can potentially allow you to restructure your mortgage or access some of that equity for specific financial goals.',
          'We’ll help you understand the numbers, costs, and options before you make a decision.',
        ],
        primaryCta: 'Start My Mortgage Application',
        secondaryCta: 'Explore My Refinancing Options',
        image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Does Mortgage Refinancing Mean?',
        text: [
          'Mortgage refinancing generally means replacing your existing mortgage with a new mortgage, potentially changing the amount you borrow, mortgage terms, amortization, or other features.',
          'If your mortgage term is simply coming to an end, you may be looking for [mortgage renewal options](/home-financing/mortgage-renewal) instead.',
          'Unlike a simple renewal, refinancing can allow you to change the structure of your mortgage and, where appropriate, access some of the equity in your home.',
        ],
        callout: 'Refinancing isn’t automatically the right choice. The benefits should be weighed against interest costs, penalties, fees, and your long-term financial goals.',
      } },
      { type: 'cards', props: {
        bg: 'beige', label: 'Why Refinance', title: 'What Are You Hoping to Accomplish?',
        text: 'People refinance for different reasons. The right strategy depends on what you’re trying to achieve and whether the long-term numbers make sense.',
        cards: [
          { icon: '🏠', title: 'Renovations', desc: 'Use home equity to help fund significant renovations or improvements, subject to lender requirements and your financial situation.' },
          { icon: '💳', title: 'Debt Consolidation', desc: 'Refinancing may allow higher-interest debt to be consolidated into your mortgage. Consider the total interest cost and repayment strategy.' },
          { icon: '💰', title: 'Access Home Equity', desc: 'If you’ve built equity, refinancing may provide a way to access a portion of it for an appropriate financial purpose.' },
          { icon: '📈', title: 'Investment Opportunities', desc: 'Some homeowners access equity to purchase an investment property.', to: '/home-financing/investment-properties', linkText: 'Learn About Investment Properties' },
          { icon: '👨‍👩‍👧', title: 'Major Life Expenses', desc: 'Refinancing may sometimes be considered for significant planned expenses, depending on your circumstances.' },
          { icon: '🔄', title: 'Restructure Your Mortgage', desc: 'Your financial situation may have changed since you obtained your mortgage — a chance to reassess the structure.' },
        ],
        closing: [
          'Some homeowners consider using home equity for investment purposes. This involves additional borrowing and investment risk and should be evaluated carefully.',
          'If you’re selling your current home and purchasing another property, refinancing may not be the right solution. Explore our guide to [buying a home](/home-financing/buying-a-home) to understand your home purchase financing options.',
        ],
      } },
      { type: 'table', props: {
        title: 'Mortgage Refinancing or a HELOC?',
        text: 'Both can provide access to home equity, but they work differently.',
        columns: ['', 'Mortgage Refinancing', 'HELOC'],
        rows: [
          ['Structure', 'New mortgage structure', 'Revolving credit facility'],
          ['Access', 'Usually arranged as part of the mortgage', 'Borrow as needed, subject to limit'],
          ['Interest', 'Mortgage rate structure', 'Typically variable'],
          ['Purpose', 'Larger planned financing needs', 'Flexible access to funds'],
          ['Best suited for', 'Planned financing strategy', 'Ongoing or flexible borrowing needs'],
        ],
        closing: 'The right option depends on how much you need, why you need it, how you plan to repay it, and your overall financial situation.',
        cta: { text: 'Not sure which option fits?', label: 'Book a Mortgage Consultation', href: 'https://meet.zoho.ca/preet/mortgage-consultation' },
      } },
      { type: 'cards', props: {
        bg: 'grey', title: 'Refinancing Comes With Costs',
        text: 'Before refinancing, look beyond the amount you can borrow — changing your mortgage may involve costs that should be included in the calculation.',
        cols: 4,
        cards: [
          { icon: '⚠️', title: 'Prepayment Penalties', desc: 'Breaking an existing closed mortgage before term end may result in a prepayment charge.' },
          { icon: '⚖️', title: 'Legal Fees', desc: 'Changing or registering a mortgage may involve legal or administrative costs.' },
          { icon: '🏠', title: 'Appraisal', desc: 'An appraisal may be required to determine the property’s current value.' },
          { icon: '💵', title: 'Higher Interest Cost', desc: 'Borrowing more or extending the repayment period can increase total interest paid.' },
        ],
        closing: 'A refinance should make financial sense after considering the costs—not just because you can access more money.',
      } },
      { type: 'steps', props: {
        title: 'Let’s Look at the Bigger Picture',
        text: 'Before recommending a refinancing strategy, we look beyond the immediate amount you could access.',
        steps: [
          { title: 'Your Goal', desc: 'What are you trying to accomplish? Renovation? Debt consolidation? Investment? Cash flow?' },
          { title: 'Your Numbers', desc: 'We look at your mortgage balance, income, debts, property value, and overall financial position.' },
          { title: 'Your Costs', desc: 'We consider potential penalties, fees, interest costs, and the impact of changing your mortgage.' },
          { title: 'Your Plan', desc: 'How does the new mortgage fit into your longer-term financial strategy?' },
        ],
      } },
      { type: 'bullets', props: {
        bg: 'beige', title: 'Refinancing Isn’t Always the Answer',
        text: 'It may be worth reconsidering if:',
        items: [
          'The penalties are significant.',
          'The additional interest cost outweighs the benefit.',
          'You’re borrowing without a clear repayment strategy.',
          'Your monthly cash flow would become uncomfortable.',
          'You’re extending your debt unnecessarily.',
          'Another financing option may better suit your needs.',
        ],
        closing: 'The goal isn’t to borrow more. The goal is to make a better financial decision.',
      } },
      { type: 'faq', props: { title: 'Mortgage Refinancing FAQ', items: [
        { q: 'What is mortgage refinancing?', a: 'Mortgage refinancing generally involves replacing your existing mortgage with a new mortgage, potentially changing the amount borrowed, term, amortization, or other features.\n\nIt may also allow eligible homeowners to access some of their home equity, subject to lender requirements and applicable borrowing limits.' },
        { q: 'Why would I refinance my mortgage?', a: 'Common reasons include funding renovations, consolidating certain higher-interest debts, accessing home equity, restructuring a mortgage, or financing another significant financial goal.' },
        { q: 'How much equity can I access?', a: 'It depends on your home’s current value, existing mortgage balance, other secured debts, income, credit profile, lender requirements, and applicable borrowing limits.\n\nHaving $200,000 of equity does not necessarily mean you can borrow $200,000.' },
        { q: 'Is refinancing the same as renewing my mortgage?', a: 'No. A renewal generally involves entering a new mortgage term when your existing term ends. Refinancing involves changing the mortgage structure and may involve increasing the amount borrowed.' },
        { q: 'Can I refinance to pay off credit card debt?', a: 'Potentially. Some homeowners consider refinancing to consolidate higher-interest debt into their mortgage. This should be evaluated carefully since you’re converting unsecured debt into debt secured against your home.' },
        { q: 'Can I refinance to renovate my home?', a: 'Potentially, subject to lender requirements, property value, income, and available borrowing capacity.' },
        { q: 'Can I refinance before my mortgage term ends?', a: 'Potentially, but breaking a mortgage before term end can result in a prepayment penalty. Compare the potential benefit against the cost.' },
        { q: 'Should I refinance or get a HELOC?', a: 'It depends on how much you need, what you’re using it for, and how you plan to repay it. A refinance may suit a larger planned need; a HELOC may offer more flexible access.' },
      ] } },
    ],
  },

  'investment-properties': {
    finalCta: { title: 'Thinking About Your Next Investment Property?', text: 'Before you make an offer, let’s look at the financing and the bigger financial picture.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Investment Properties',
        title: 'Financing Your Investment Property Starts With a Plan',
        text: 'Whether you’re purchasing your first rental property or growing an existing portfolio, investment property financing requires a different approach from financing your own home. We’ll help you understand the numbers, options, and considerations before you buy.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Explore Investment Property Financing',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'Before You Buy, Understand the Numbers',
        text: 'A rental property is more than a purchase price and a mortgage payment. Your financing strategy should fit the property’s expected cash flow, your financial position, and your investment goals.',
        cols: 4,
        cards: [
          { icon: '🏠', title: 'Property', desc: 'Location, type, purchase price, condition, and potential rental demand.' },
          { icon: '💰', title: 'Cash Flow', desc: 'Property taxes, insurance, maintenance, utilities, vacancies, management, and other expenses.' },
          { icon: '📊', title: 'Financing', desc: 'Down payment, income, existing debts, credit profile, and property details.' },
          { icon: '🎯', title: 'Investment Goal', desc: 'Rental income, long-term appreciation, diversification, or a combination.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Investment Property Financing Isn’t the Same as Your Home Mortgage',
        text: 'Lenders may assess an investment property differently from a home you occupy yourself.',
        cols: 4,
        cards: [
          { icon: '💰', title: 'Down Payment', desc: 'Different down payment and mortgage requirements from owner-occupied properties.' },
          { icon: '🧾', title: 'Rental Income', desc: 'May be considered as part of qualification, depending on lender and circumstances.' },
          { icon: '💳', title: 'Existing Debt', desc: 'Your existing mortgage, loans, lines of credit and other obligations affect borrowing capacity.' },
          { icon: '🏦', title: 'Mortgage Structure', desc: 'Different eligibility requirements, pricing, and lender criteria than owner-occupied mortgages.' },
        ],
      } },
      { type: 'steps', props: {
        title: 'Looking at the Investment From All Angles',
        text: 'Before exploring financing options, we want to understand both the property and your financial position.',
        steps: [
          { title: 'Purchase Price', desc: 'What are you paying for the property?' },
          { title: 'Down Payment', desc: 'How much capital are you comfortable committing?' },
          { title: 'Expected Rental Income', desc: 'What rent do you realistically expect the property to generate?' },
          { title: 'Property Expenses', desc: 'Taxes, insurance, maintenance, utilities, management, vacancies.' },
          { title: 'Your Financial Position', desc: 'Income, debts, credit, and existing properties.' },
          { title: 'Exit & Long-Term Plan', desc: 'How does this property fit into your broader investment strategy?' },
        ],
      } },
      { type: 'text', props: {
        bg: 'grey', title: 'Don’t Look at Rent Alone',
        text: 'A property’s rent may look attractive at first glance, but a meaningful investment analysis considers the income and the costs required to own and operate it: mortgage payment, property tax, insurance, maintenance, utilities, vacancy allowance, and management — leaving net cash flow.',
        callout: 'Positive cash flow is not guaranteed. Market conditions, vacancies, unexpected repairs, interest rates, taxes, and other costs can all affect the actual return on an investment property.',
      } },
      { type: 'steps', props: {
        title: 'Starting Your Real Estate Investment Journey?',
        text: 'Your first investment property can come with a lot of questions. The financing should be part of the plan.',
        steps: [
          { title: 'Know Your Numbers', desc: 'Understand your available capital, borrowing capacity, expected expenses and investment objectives.' },
          { title: 'Understand Your Financing', desc: 'Explore mortgage options before making an offer so you know what structure may be appropriate.' },
          { title: 'Evaluate the Property', desc: 'Consider purchase price, rental potential, operating costs and long-term strategy before committing.' },
        ],
        cta: { label: 'Discuss My Investment Property Plans', href: 'https://meet.zoho.ca/preet/mortgage-consultation' },
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Growing an Existing Property Portfolio?',
        text: 'If you already own rental properties, your next purchase may require a broader look at your existing mortgages, equity, income, and debt obligations.',
        cols: 4,
        cards: [
          { icon: '📈', title: 'Portfolio Growth', desc: 'Understand how another property may fit within your existing portfolio.' },
          { icon: '🏠', title: 'Existing Equity', desc: 'Your current properties may form part of your overall financial picture.' },
          { icon: '🔄', title: 'Refinancing', desc: 'Refinancing an existing property may be one strategy to explore.', to: '/home-financing/mortgage-refinancing', linkText: 'Learn About Refinancing' },
          { icon: '📊', title: 'Portfolio Strategy', desc: 'Consider how another property affects total debt, cash flow, risk and objectives.' },
        ],
      } },
      { type: 'faq', props: { title: 'Investment Property FAQ', items: [
        { q: 'How much down payment do I need for an investment property?', a: 'It depends on the property, intended use, financing structure, lender requirements, and applicable mortgage rules.' },
        { q: 'Can rental income help me qualify for a mortgage?', a: 'Potentially. Some lenders may consider rental income when assessing your application, but the treatment can vary. Don’t assume the full expected rent will automatically be counted.' },
        { q: 'Can I use equity from my home to buy an investment property?', a: 'Potentially, through refinancing or other financing options. This increases your borrowing and should be evaluated against the potential return, cash flow, and risks.' },
        { q: 'Is an investment property mortgage different from a regular mortgage?', a: 'It can be. Lenders may have different requirements related to down payment, rental income, property type, and debt obligations.' },
        { q: 'Can I buy an investment property through a corporation?', a: 'It depends on the property, ownership structure, lender, and circumstances. Speak with your accountant or lawyer for tax/legal implications.' },
        { q: 'Should I buy an investment property if it has negative cash flow?', a: 'Some investors accept negative cash flow based on expectations for future appreciation, but it increases the money you may need to contribute personally, and should be evaluated carefully.' },
      ] } },
    ],
  },

  'buying-a-home': {
    finalCta: { title: 'Your Next Home Starts With a Good Plan', text: 'Whether you’re buying your first home, moving up, downsizing, or purchasing an investment property, we’re here to help you understand your mortgage options.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Buying a Home',
        title: 'Buying a Home? Let’s Get the Financing Right.',
        text: 'Whether you’re buying your first home, moving into a larger property, downsizing, or purchasing your next home, the right mortgage starts with understanding your options.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Book a Mortgage Consultation',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Before You Start House Hunting',
        text: 'Understanding your budget, financing options, and cash requirements can help you shop with greater confidence.',
        cols: 4,
        cards: [
          { icon: '💰', title: 'Know Your Budget', desc: 'Consider the mortgage payment, property taxes, insurance, utilities, maintenance and other expenses.' },
          { icon: '📋', title: 'Get Mortgage-Ready', desc: 'A pre-approval can help you understand your potential borrowing range.', to: '/home-financing/mortgage-pre-approval', linkText: 'Learn About Pre-Approval' },
          { icon: '🏠', title: 'Understand Your Financing Options', desc: 'Term, amortization, payment flexibility and prepayment options can affect which mortgage is right for you.' },
          { icon: '🧾', title: 'Plan for the Full Cost', desc: 'Closing costs, legal fees, land transfer tax, moving expenses, and other costs.' },
        ],
      } },
      { type: 'steps', props: {
        title: 'From Home Search to Closing',
        text: 'Once you understand your financing, the home-buying process becomes much easier to navigate.',
        steps: [
          { title: 'Plan', desc: 'We review your income, savings, debts, credit profile, and home-buying goals.' },
          { title: 'Mortgage Pre-Approval', desc: 'We help you understand your potential borrowing range and mortgage options.' },
          { title: 'Find Your Home', desc: 'With clearer financing, focus your search on properties that fit your plan.' },
          { title: 'Make an Offer', desc: 'We help move the mortgage application forward and work through lender requirements.' },
          { title: 'Close', desc: 'Your lawyer/notary handles closing while we coordinate the mortgage side.' },
        ],
      } },
      { type: 'cards', props: {
        title: 'Choosing a Mortgage Isn’t Just About the Rate',
        text: 'The lowest advertised rate isn’t necessarily the best mortgage for every borrower.',
        cols: 4,
        cards: [
          { title: 'Fixed Rate', desc: 'Your interest rate stays the same during the term. May suit borrowers who value predictable payments.' },
          { title: 'Variable Rate', desc: 'Your rate can change with the lender’s pricing. May suit borrowers comfortable with changing rates.' },
          { title: 'Mortgage Term', desc: 'The length of time your mortgage agreement and rate conditions are in effect.' },
          { title: 'Amortization', desc: 'Total time to repay your mortgage. Longer amortization reduces payments but increases total interest.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'What Can Affect Your Mortgage Qualification?',
        text: 'Your mortgage application will generally involve a review of your overall financial picture.',
        cols: 4,
        cards: [
          { icon: '💼', title: 'Income', desc: 'Employment, income sources, and stability.' },
          { icon: '💳', title: 'Debts', desc: 'Loans, credit cards, lines of credit and other obligations.' },
          { icon: '📊', title: 'Credit', desc: 'Your credit history and overall profile.' },
          { icon: '💰', title: 'Down Payment', desc: 'Affects the amount you need to borrow and financing structure.' },
        ],
      } },
      { type: 'cards', props: {
        title: 'Different Homes Can Mean Different Financing Needs',
        text: 'The property you’re buying can influence the financing process.',
        cols: 4,
        cards: [
          { icon: '🏡', title: 'First Home', desc: 'Understand the mortgage process, affordability, down payment and next steps.', to: '/home-financing/first-time-home-buyers', linkText: 'Explore First-Time Home Buyers' },
          { icon: '💼', title: 'Self-Employed', desc: 'Your income may be assessed differently from a traditional employee’s.', to: '/home-financing/self-employed-mortgages', linkText: 'Explore Self-Employed Mortgages' },
          { icon: '🏢', title: 'Investment Property', desc: 'Different financing requirements and considerations.', to: '/home-financing/investment-properties', linkText: 'Explore Investment Properties' },
          { icon: '🏗️', title: 'Building a Home', desc: 'Construction financing works differently than a purchase mortgage.', to: '/home-financing/construction-mortgages', linkText: 'Explore Construction Mortgages' },
        ],
      } },
      { type: 'faq', props: { title: 'Buying a Home: Common Questions', items: [
        { q: 'Do I need a mortgage pre-approval before buying a home?', a: 'A pre-approval isn’t always mandatory, but it can help you understand your potential borrowing range and establish a realistic budget.' },
        { q: 'How much house can I afford?', a: 'Affordability depends on more than the maximum mortgage a lender may approve — income, debts, down payment, credit, and other expenses all matter.' },
        { q: 'What costs should I budget for when buying a home?', a: 'Land transfer tax where applicable, legal fees, title insurance, home inspection, appraisal, property tax adjustments, moving costs, home insurance, and other closing expenses.' },
        { q: 'Should I choose a fixed or variable mortgage?', a: 'There isn’t one answer for everyone — your risk tolerance, plans for the property, and preference for payment certainty all matter.' },
        { q: 'How long does the mortgage process take?', a: 'The timeline varies depending on your financial situation, the property, and lender requirements.' },
        { q: 'Can I change lenders after getting pre-approved?', a: 'Potentially, yes — a pre-approval is not a final mortgage commitment.' },
      ] } },
    ],
  },

  'first-time-home-buyers': {
    finalCta: { title: 'Ready to Take the First Step?', text: 'Let’s review your situation and help you understand your mortgage options before you start house hunting.' },
    sections: [
      { type: 'hero', props: {
        badge: 'First-Time Home Buyers',
        title: 'Buying Your First Home? Let’s Make the Mortgage Simple.',
        text: 'Your first home purchase can feel overwhelming. We help you understand your mortgage options, budget, down payment, and next steps so you can move forward with confidence.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Book a Mortgage Consultation',
        image: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1400&q=80',
      } },
      { type: 'cards', props: {
        title: 'Your First Home Starts With the Right Plan',
        text: 'Buying your first home is more than finding a property. We’ll help you look at the bigger picture, including income, savings, credit, down payment, and mortgage options.',
        cols: 4,
        cards: [
          { icon: '💰', title: 'Down Payment', desc: 'Understand how much you may need and how your savings can be used.' },
          { icon: '🏠', title: 'Affordability', desc: 'Understand what monthly housing costs may fit your budget.' },
          { icon: '📄', title: 'Mortgage Approval', desc: 'Prepare the information lenders typically need to assess your application.' },
          { icon: '🗓️', title: 'Home-Buying Timeline', desc: 'Know what to expect from pre-approval through closing.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Guidance From Pre-Approval to Closing',
        text: 'We help you understand each stage of the mortgage process, compare your options, and make informed decisions before you commit.',
        cols: 4,
        cards: [
          { icon: '📋', title: 'Mortgage Pre-Approval', desc: 'Understand how much you may be able to borrow before you shop.', to: '/home-financing/mortgage-pre-approval', linkText: 'Learn More' },
          { icon: '💰', title: 'Down Payment Planning', desc: 'We’ll help you understand your options and how savings affect your mortgage.' },
          { icon: '🏠', title: 'Mortgage Options', desc: 'Fixed and variable rates, terms, amortization, and payment features.' },
          { icon: '🔑', title: 'Closing Preparation', desc: 'Understand the financing process, documents, closing costs, and what to expect.' },
        ],
      } },
      { type: 'checklist', props: {
        bg: 'grey', title: 'What Documents Will I Need?',
        colA: { heading: 'Common Documents', items: [
          'Government-issued identification', 'Proof of employment and income', 'Recent pay statements',
          'Notice of Assessment', 'Bank or investment statements for your down payment',
          'Information about existing debts', 'Purchase agreement once you have an accepted offer',
        ] },
        note: 'Self-employed buyers may need additional documentation, such as business financial information and tax documents. We’ll let you know what’s relevant to your application.',
      } },
      { type: 'faq', props: { title: 'First-Time Home Buyer Questions', items: [
        { q: 'How much down payment do I need?', a: 'For many owner-occupied homes, the minimum starts at 5%, with higher requirements applying to portions of the purchase price above certain thresholds. Rules can change, so confirm your specific situation at time of purchase.' },
        { q: 'Should I get pre-approved before looking at homes?', a: 'In most cases, yes. A pre-approval helps you understand your potential borrowing range and shop within a realistic budget. It is not the same as a final mortgage approval.' },
        { q: 'How much mortgage can I qualify for?', a: 'It depends on income, employment, existing debts, credit history, down payment, property, and mortgage terms. We also encourage you to think about what payment is comfortable for your household.' },
        { q: 'What documents will I need?', a: 'Identification, proof of income, Notice of Assessment, bank statements, debt information, and your purchase agreement once accepted. Self-employed buyers may need additional documentation.' },
        { q: 'What happens after my offer is accepted?', a: 'Your mortgage application and property details are finalized with the lender, then your lawyer/notary coordinates the legal closing process.' },
        { q: 'What other costs should I budget for?', a: 'Land transfer tax, legal fees, home inspection, appraisal, title insurance, property tax adjustments, moving costs, home insurance, and utility setup.' },
      ] } },
    ],
  },

  'mortgage-renewal': {
    finalCta: { title: 'Your Renewal Is a Financial Decision. Let’s Review It Properly.', text: 'Before you sign your renewal, take a moment to understand your options.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Mortgage Renewal',
        title: 'Mortgage Renewal? Don’t Just Sign and Forget.',
        text: 'Your mortgage renewal is an opportunity to review whether your current mortgage still fits your financial goals. Before you automatically renew with your current lender, let’s look at your options.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Review My Mortgage',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&q=80',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Your Mortgage Has Changed. Your Needs May Have Too.',
        text: 'Your renewal is a natural time to step back and review the bigger picture.',
        cols: 4,
        cards: [
          { icon: '📉', title: 'Your Mortgage Balance', desc: 'A renewal is a good time to review how quickly you want to pay it down.' },
          { icon: '💳', title: 'Your Monthly Payment', desc: 'Your new rate and remaining amortization can affect your payment.' },
          { icon: '🎯', title: 'Your Financial Goals', desc: 'Paying off faster, improving cash flow, investing, renovating, consolidating debt.' },
          { icon: '🔄', title: 'Your Mortgage Options', desc: 'Renewing, switching lenders, or refinancing may each be worth considering.' },
        ],
      } },
      { type: 'cards', props: {
        title: 'What Are Your Options at Renewal?',
        text: 'Your best option depends on what you’re trying to accomplish with your mortgage.',
        cols: 3,
        cards: [
          { icon: '🔄', title: 'Renew With Your Current Lender', desc: 'Continue under a new term. Makes sense if your lender offers suitable terms and the mortgage still fits.' },
          { icon: '🔀', title: 'Switch to Another Lender', desc: 'Move your mortgage when your term ends if another lender’s terms better suit your needs.' },
          { icon: '💰', title: 'Refinance Your Mortgage', desc: 'Change the amount borrowed, term, or structure.', to: '/home-financing/mortgage-refinancing', linkText: 'Learn About Refinancing' },
        ],
      } },
      { type: 'steps', props: {
        bg: 'beige', title: 'Don’t Wait Until Your Renewal Date',
        text: 'Give yourself time to understand your options before you’re under pressure to decide.',
        steps: [
          { title: '6 Months Before', desc: 'Start reviewing your mortgage balance, amortization, payment, rate, and financial goals.' },
          { title: '3–4 Months Before', desc: 'Explore available options and determine whether renewing, switching, or refinancing makes sense.' },
          { title: '1–2 Months Before', desc: 'Review the specific terms, costs, payment structure, and conditions before deciding.' },
          { title: 'Renewal Date', desc: 'Your new mortgage term begins.' },
        ],
      } },
      { type: 'cards', props: {
        title: 'Don’t Compare Rates Alone',
        text: 'The interest rate matters, but it is only one part of your mortgage.',
        cols: 6,
        cards: [
          { icon: '💰', title: 'Interest Rate', desc: 'What rate is offered and for how long?' },
          { icon: '📅', title: 'Mortgage Term', desc: 'Does the term fit your expectations and plans?' },
          { icon: '🧮', title: 'Amortization', desc: 'Maintain your current amortization or pay it down faster?' },
          { icon: '🔄', title: 'Payment Flexibility', desc: 'Can you change payment frequency or increase payments?' },
          { icon: '💵', title: 'Prepayment Options', desc: 'How much can you pay early, and under what conditions?' },
          { icon: '⚠️', title: 'Penalties & Fees', desc: 'Understand the costs of changing or breaking your mortgage.' },
        ],
      } },
      { type: 'bullets', props: {
        bg: 'beige', title: 'Before You Renew: A Simple Checklist',
        items: [
          'Check your current mortgage balance.', 'Review your remaining amortization.', 'Know your current interest rate.',
          'Review your current monthly payment.', 'Think about your financial goals for the next few years.',
          'Consider whether you want to pay your mortgage down faster.', 'Review prepayment privileges and penalties.',
          'Compare renewal and switching options.', 'Consider whether refinancing may be appropriate.',
          'Review the complete mortgage terms — not just the rate.',
        ],
        closing: 'The goal isn’t simply to get a new mortgage. It’s to make sure your next mortgage still fits your life.',
      } },
      { type: 'faq', props: { title: 'Mortgage Renewal Questions', items: [
        { q: 'What happens when my mortgage comes up for renewal?', a: 'You generally need to either renew the mortgage or pay off the remaining balance. Federally regulated lenders must generally provide a renewal statement at least 21 days before term end.' },
        { q: 'Do I have to renew with my current lender?', a: 'No — you can explore other lenders and switch if their terms better suit your needs.' },
        { q: 'When should I start looking at my mortgage renewal?', a: 'A few months before your renewal date, to give yourself time to compare options without feeling rushed.' },
        { q: 'Can I negotiate my mortgage renewal rate?', a: 'You can ask your current lender about terms and compare with other options — don’t focus only on the advertised rate.' },
        { q: 'Should I renew, switch, or refinance?', a: 'It depends on your goals — renewal if your mortgage still fits, switching for better terms elsewhere, refinancing to change the amount borrowed or access equity.' },
        { q: 'Can I refinance at renewal?', a: 'Potentially — a renewal is a natural point to consider accessing equity, consolidating debt, or changing your mortgage structure.' },
      ] } },
    ],
  },

  'self-employed-mortgages': {
    finalCta: { title: 'Your Business Is Unique. Your Mortgage Should Be Too.', text: 'Let’s look beyond a single income number and understand the full financial picture behind your business.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Self-Employed',
        title: 'Self-Employed? Your Mortgage Should Understand Your Income',
        text: 'Being self-employed gives you flexibility and control, but your income may look different from a traditional paycheque. We help self-employed Canadians understand how their income may be assessed and explore mortgage options that fit.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Book a Mortgage Consultation',
        image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1400&q=80',
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'Your Taxable Income Isn’t Always the Whole Story',
        text: [
          'Self-employed Canadians often have legitimate business expenses and deductions that can reduce the income reported on their tax return.',
          'That can sometimes make your qualifying income look different from the income you actually use to run your household.',
          'CMHC’s current self-employed program recognizes alternative documentation approaches and notes that eligible self-employment income may, in certain cases, be adjusted using a gross-up or add-back approach.',
        ],
        callout: 'Your mortgage application needs to tell the complete financial story.',
      } },
      { type: 'cards', props: {
        title: 'Self-Employed Doesn’t Mean One Type of Borrower',
        text: 'Whether you run a business, work on contract, or earn commission-based income, your application may require a different approach.',
        cards: [
          { icon: '💼', title: 'Business Owners', desc: 'We’ll help you understand what income and business documentation may be relevant.' },
          { icon: '🧾', title: 'Sole Proprietors', desc: 'Your business income and expenses can affect how your income appears on your tax return.' },
          { icon: '🏢', title: 'Incorporated Professionals', desc: 'Your corporate structure and financial documentation may form part of the assessment.' },
          { icon: '🛠️', title: 'Contractors', desc: 'Contract-based income can vary year to year. We’ll help with income history and documentation.' },
          { icon: '💰', title: 'Commission-Based', desc: 'Lenders may look at income history and supporting documentation.' },
          { icon: '🚀', title: 'Recently Self-Employed', desc: 'Certain lenders and programs have specific approaches for recently self-employed borrowers.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'What Can Affect Your Mortgage Qualification?',
        cols: 4,
        cards: [
          { icon: '📊', title: 'Income History', desc: 'How consistently your business or professional income has been earned.' },
          { icon: '🧾', title: 'Business Documentation', desc: 'Tax returns, NOAs, financial statements, GST returns, business account statements.' },
          { icon: '💳', title: 'Credit Profile', desc: 'Your credit history and existing financial obligations.' },
          { icon: '💰', title: 'Down Payment & Assets', desc: 'Lenders may verify your down payment source and other assets.' },
        ],
      } },
      { type: 'checklist', props: {
        title: 'Getting Your Documents Ready',
        colA: { heading: 'Personal & Income', items: ['Government-issued identification', 'Notice of Assessment', 'T1 General tax return', 'Proof of income', 'Bank statements'] },
        colB: { heading: 'Business', items: ['T2125, where applicable', 'Business financial statements', 'Business bank statements', 'GST returns, where applicable', 'Business registration/licence', 'Corporate documents, where applicable'] },
        note: 'You may not need every document listed above. We’ll help identify what’s relevant to your situation.',
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'How Much Down Payment Will You Need?',
        text: 'The minimum down payment depends on the purchase price and your circumstances. The general minimum can start at 5%, with different requirements at higher purchase prices; self-employed borrowers may sometimes require a larger down payment depending on the application.',
      } },
      { type: 'faq', props: { title: 'Self-Employed Mortgage Questions', items: [
        { q: 'Can I get a mortgage if I’m self-employed?', a: 'Yes. The assessment may involve different income documentation and underwriting considerations than a traditional salaried employee.' },
        { q: 'How do lenders calculate self-employed income?', a: 'It depends on your business structure, income sources, documentation, and lender guidelines. Some programs may allow eligible expenses to be added back.' },
        { q: 'How long do I need to be self-employed before I can get a mortgage?', a: 'There isn’t one universal requirement. CMHC’s program recommends 24 months of business operation or experience in the same line of work.' },
        { q: 'Do I need two years of tax returns?', a: 'Not necessarily in every situation — it depends on your income structure, business history, lender and program.' },
        { q: 'Can I qualify if I write off a lot of business expenses?', a: 'Potentially — some programs may treat eligible deductions differently when calculating qualifying income.' },
        { q: 'Can I get a mortgage if I recently became self-employed?', a: 'Possibly, depending on previous industry experience, predictable earnings, cash reserves, and credit history.' },
      ] } },
    ],
  },

  'private-mortgages': {
    finalCta: { title: 'Have a Complex Mortgage Situation?', text: 'You don’t need to figure out the financing alone. Let’s review your situation and the path forward.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Private Mortgages',
        title: 'When Traditional Mortgage Financing Doesn’t Fit',
        text: 'A private mortgage may be considered when conventional mortgage financing isn’t suitable for your circumstances. We’ll help you understand the available options, costs, risks, and potential exit strategy before you decide.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Discuss My Mortgage Situation',
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Is a Private Mortgage?',
        text: [
          'A private mortgage is financing provided by a private individual or private lending company rather than a traditional bank or other conventional financial institution.',
          'Private mortgages can sometimes provide financing solutions for borrowers or properties that don’t fit conventional lender guidelines, often with different rates, fees, terms and repayment expectations.',
          'They are often designed for specific circumstances and may have different rates, fees, terms, and repayment expectations than traditional mortgages.',
        ],
        callout: 'Private financing is not automatically better or worse than conventional financing. The important question is whether it is appropriate for your situation and whether you have a realistic plan for repayment or transition.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'When Might Private Financing Be Considered?',
        cards: [
          { icon: '💼', title: 'Complex Income', desc: 'Self-employed, business-owner, or commission-based income may require a different approach.', to: '/home-financing/self-employed-mortgages', linkText: 'Explore Self-Employed Mortgages' },
          { icon: '📊', title: 'Credit Challenges', desc: 'Private financing may sometimes be considered as a short-term solution.' },
          { icon: '🏠', title: 'Property Circumstances', desc: 'The property may not fit conventional criteria due to condition, use, or location.' },
          { icon: '⏱️', title: 'Time-Sensitive Financing', desc: 'Some situations require financing within a shorter timeframe than conventional processes allow.' },
          { icon: '🔄', title: 'Transition Strategy', desc: 'Sometimes used as temporary financing while working toward a conventional mortgage.' },
          { icon: '💰', title: 'Short-Term Need', desc: 'A specific short-term financing requirement that doesn’t fit traditional products.' },
        ],
      } },
      { type: 'table', props: {
        title: 'How Is Private Financing Different?',
        columns: ['', 'Traditional Mortgage', 'Private Mortgage'],
        rows: [
          ['Lender', 'Bank / conventional lender', 'Private lender'],
          ['Qualification', 'More standardized criteria', 'May consider different factors'],
          ['Interest Rate', 'Generally lower', 'Often higher'],
          ['Term', 'Often longer', 'Frequently shorter'],
          ['Fees', 'Varies', 'May include additional lender/broker fees'],
          ['Exit Strategy', 'Less commonly central', 'Often very important'],
        ],
        note: 'The goal of private financing should usually be to solve a specific problem with a clear repayment or exit strategy — not to create long-term debt without a plan.',
      } },
      { type: 'cards', props: {
        bg: 'grey', title: 'Understand the Full Cost',
        text: 'The interest rate is only one part of the cost of private financing.',
        cols: 6,
        cards: [
          { icon: '💰', title: 'Interest', desc: 'Often higher than conventional mortgage rates.' },
          { icon: '📄', title: 'Lender Fees', desc: 'May be charged for arranging or administering the mortgage.' },
          { icon: '🤝', title: 'Brokerage Fees', desc: 'May apply depending on the transaction.' },
          { icon: '⚖️', title: 'Legal Costs', desc: 'Legal and registration costs may be involved.' },
          { icon: '🏠', title: 'Appraisal', desc: 'May be required to establish current property value.' },
          { icon: '⚠️', title: 'Penalties', desc: 'Understand what happens paying off or refinancing early.' },
        ],
        closing: 'Always look at the total cost of borrowing—not just the monthly payment or interest rate.',
      } },
      { type: 'text', props: {
        bg: 'navy', title: 'Before Taking a Private Mortgage, Know Your Exit Strategy',
        text: 'Private mortgages are often intended to solve a short- or medium-term financing need: refinance into a conventional mortgage once qualified, sell the property, improve your financial position, or repay using another planned source of funds.',
        flow: ['Private Mortgage', 'Improve / Resolve Situation', 'Financial Position Strengthens', 'Review Conventional Options', 'Refinance / Switch / Repay'],
      } },
      { type: 'cards', props: {
        title: 'Four Possible Strategies',
        cols: 4,
        cards: [
          { icon: '🔄', title: 'Refinance', desc: 'Move into a conventional mortgage if you qualify.', to: '/home-financing/mortgage-refinancing', linkText: 'Learn About Refinancing' },
          { icon: '🏠', title: 'Sell', desc: 'Sell the property and repay the mortgage from the proceeds.' },
          { icon: '📈', title: 'Improve Financial Position', desc: 'Address credit, income documentation, debt, or other factors affecting conventional qualification.' },
          { icon: '💰', title: 'Repay', desc: 'Use another planned source of funds to repay the private mortgage.' },
        ],
        closing: 'If you don’t know how you’ll repay the mortgage at the end of the term, that’s an important question to address before you proceed.',
      } },
      { type: 'faq', props: { title: 'Private Mortgage FAQ', items: [
        { q: 'What is a private mortgage?', a: 'Financing provided by a private lender rather than a traditional bank, often with different rates, fees, terms and qualification requirements.' },
        { q: 'Why would someone choose a private mortgage?', a: 'When a borrower or property doesn’t fit traditional lender requirements — complex income, credit challenges, unusual property circumstances, or time-sensitive financing.' },
        { q: 'Are private mortgage rates higher?', a: 'They can be, since the lender may be taking on a different level or type of risk.' },
        { q: 'Can I get a private mortgage with bad credit?', a: 'Credit challenges may be one reason to explore private financing, but approval isn’t guaranteed — the lender considers the property, equity, and exit strategy.' },
        { q: 'Can I refinance a private mortgage?', a: 'Potentially, once your financial circumstances improve or another suitable option becomes available.' },
        { q: 'Is a private mortgage a long-term solution?', a: 'It can be used longer-term, but many strategies are designed around a specific short- or medium-term need.' },
      ] } },
    ],
  },

  'reverse-mortgages': {
    finalCta: { title: 'Have a Complex Mortgage Situation?', text: 'Let’s review your situation, explore the available options, and make sure you understand the costs and the path forward.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Reverse Mortgages',
        title: 'Use Your Home Equity Without Selling Your Home',
        text: 'A reverse mortgage can allow eligible Canadian homeowners to access a portion of their home’s equity while continuing to live in the property. We’ll help you understand the options, costs, and long-term impact.',
        primaryCta: 'Discuss My Options', primaryHref: 'https://meet.zoho.ca/preet/mortgage-consultation', secondaryCta: 'Explore Home Equity Options', secondaryHref: '/home-financing',
        image: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Is a Reverse Mortgage?',
        text: [
          'A reverse mortgage is a loan that allows eligible homeowners to borrow against a portion of the equity in their home without selling the property.',
          'Unlike a traditional mortgage, you generally don’t make regular mortgage payments while the reverse mortgage is outstanding. Instead, interest is added to the balance over time.',
        ],
        callout: 'A reverse mortgage isn’t free money. It is a loan secured by your home, and the amount you owe generally increases as interest accumulates.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Could a Reverse Mortgage Fit Your Situation?',
        cols: 4,
        cards: [
          { icon: '👤', title: 'Homeowners 55+', desc: 'Eligibility requirements depend on the lender and the ages of all borrowers on title.' },
          { icon: '🏠', title: 'Significant Home Equity', desc: 'Depends on your age, home value/condition, and lender requirements.' },
          { icon: '❤️', title: 'Want to Stay in Your Home', desc: 'Access equity without selling your primary residence.' },
          { icon: '💰', title: 'Need Additional Funds', desc: 'For home improvements, regular expenses, healthcare, or debt repayment.' },
        ],
      } },
      { type: 'text', props: {
        title: 'How Much Could You Access?',
        text: 'FCAC says homeowners may usually borrow up to 55% of the home’s current value, although the actual amount can be lower depending on age, the age of other borrowers on title, property value/condition, and lender criteria.',
        callout: 'The 55% figure is a general maximum referenced by FCAC, not a promise of how much any individual homeowner can borrow.',
      } },
      { type: 'cards', props: {
        bg: 'grey', title: 'Choose How You Receive Your Funds',
        cards: [
          { icon: '💵', title: 'Lump Sum', desc: 'Receive a larger amount at once. Useful for a planned expense, but interest begins accumulating on the full amount.' },
          { icon: '📅', title: 'Regular Payments', desc: 'Receive funds on a scheduled basis to help supplement cash flow.' },
          { icon: '🔄', title: 'Combination', desc: 'Some products allow part upfront with additional amounts provided over time.' },
        ],
      } },
      { type: 'cards', props: {
        title: 'Your Home Equity. Your Financial Goals.',
        cols: 6,
        cards: [
          { icon: '🏠', title: 'Home Improvements', desc: 'Fund renovations, repairs, or accessibility improvements.' },
          { icon: '💳', title: 'Debt Repayment', desc: 'Repay certain existing debts, subject to your financial plan.' },
          { icon: '💰', title: 'Retirement Cash Flow', desc: 'Supplement your available retirement cash flow.' },
          { icon: '🩺', title: 'Healthcare Expenses', desc: 'Help cover healthcare-related or personal expenses.' },
          { icon: '👨‍👩‍👧', title: 'Family Support', desc: 'Provide financial assistance to family members.' },
          { icon: '🌿', title: 'Lifestyle & Personal Goals', desc: 'Use funds for other personal financial needs.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Understand the Cost Before You Borrow',
        cols: 4,
        cards: [
          { icon: '📈', title: 'Interest', desc: 'Added to the balance rather than paid regularly — the amount owed can increase over time.' },
          { icon: '🏠', title: 'Appraisal', desc: 'May be required to determine current property value.' },
          { icon: '⚖️', title: 'Legal & Closing Costs', desc: 'May apply depending on the lender and transaction.' },
          { icon: '⚠️', title: 'Prepayment Costs', desc: 'Paying off early may result in a prepayment charge.' },
        ],
      } },
      { type: 'text', props: {
        title: 'What Happens to Your Home Later?',
        text: 'A reverse mortgage is secured against your home. The loan and accumulated interest generally become due when a triggering event occurs, such as selling the home, moving out, or the death of the last borrower, subject to the mortgage agreement.',
        flow: ['You Live in Your Home', 'Access Home Equity', 'Interest Accumulates', 'Mortgage Becomes Due', 'Home Is Sold / Loan Is Repaid'],
        callout: 'If the homeowner dies, the estate generally becomes responsible for repaying the reverse mortgage and accumulated interest within the lender’s required timeframe. This can affect the amount of home equity ultimately available to beneficiaries.',
        closing: 'If leaving the home to your children or other beneficiaries is an important goal, that should be part of the conversation before choosing a reverse mortgage.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Is a Reverse Mortgage Your Only Option?',
        text: 'FCAC specifically recommends exploring alternatives before choosing a reverse mortgage.',
        cols: 4,
        cards: [
          { title: 'Traditional Mortgage', desc: 'May be appropriate if you can qualify based on income and other requirements.' },
          { title: 'HELOC', desc: 'Flexible access to home equity, subject to qualification and repayment requirements.', to: '/home-financing/heloc', linkText: 'Explore HELOC' },
          { title: 'Mortgage Refinance', desc: 'Restructure your mortgage or access equity, depending on your situation.', to: '/home-financing/mortgage-refinancing', linkText: 'Explore Refinancing' },
          { title: 'Downsizing', desc: 'Selling and moving to a less expensive property may release equity.' },
        ],
      } },
      { type: 'table', props: {
        title: 'The Pros and Cons at a Glance',
        columns: ['Potential Benefits', 'Potential Considerations'],
        rows: [
          ['Stay in your home while accessing equity', 'Higher interest costs than many alternatives'],
          ['Generally no regular mortgage payments', 'Interest accumulates and increases the balance'],
          ['Access funds without selling your home', 'Less equity may remain in the home over time'],
          ['Borrowed funds generally aren’t taxable income', 'Your estate may have less equity for beneficiaries'],
          ['Doesn’t affect OAS or GIS, per FCAC', 'There may be fees and prepayment costs'],
        ],
      } },
      { type: 'faq', props: { title: 'Reverse Mortgage Questions', items: [
        { q: 'Who qualifies for a reverse mortgage in Canada?', a: 'Generally homeowners aged 55 or older, though exact requirements vary by lender and depend on the property and other borrowers on title.' },
        { q: 'How much can I borrow with a reverse mortgage?', a: 'Up to roughly 55% of your home’s current value, though the actual amount can be lower based on age, property, and lender criteria.' },
        { q: 'Do I have to make monthly payments?', a: 'Generally no — interest is added to the balance, and the loan becomes due upon a triggering event like sale, move-out, or death.' },
        { q: 'Do I still own my home?', a: 'Yes, subject to the terms of the mortgage agreement.' },
        { q: 'Does a reverse mortgage affect OAS or GIS?', a: 'FCAC states reverse mortgage funds don’t affect OAS or GIS, though individual circumstances can be complex — consider speaking with a qualified professional.' },
        { q: 'Does a reverse mortgage reduce my inheritance?', a: 'Potentially, yes — as interest accumulates, the equity remaining for beneficiaries may decrease.' },
      ] } },
    ],
  },

  'commercial-mortgages': {
    finalCta: { title: 'Have a Commercial Property in Mind?', text: 'Let’s look at the property, the numbers, and the financing requirements before you make a major commitment.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Commercial Mortgages',
        title: 'Commercial Property Financing Built Around the Bigger Picture',
        text: 'Whether you’re purchasing a property for your business, investing in commercial real estate, refinancing, or expanding your portfolio, commercial financing requires a closer look at the property, cash flow, and overall financial position.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Discuss My Commercial Financing Needs',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Is a Commercial Mortgage?',
        text: [
          'A commercial mortgage is financing used to purchase, refinance, or otherwise finance eligible commercial real estate.',
          'Unlike a typical residential mortgage, commercial financing can place greater emphasis on the property itself, its income-producing potential, the borrower’s financial position, and the ability of the property or business to support the debt.',
          'The exact requirements vary depending on the property type, financing purpose, lender, borrower structure, and transaction.',
        ],
        callout: 'Commercial financing isn’t simply about finding the lowest rate. The property, cash flow, financing structure, and long-term plan all matter.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Commercial Financing for Different Property Types',
        cards: [
          { icon: '🏢', title: 'Office Properties', desc: 'Financing for office buildings and professional-use properties.' },
          { icon: '🛍️', title: 'Retail Properties', desc: 'Financing for retail storefronts, plazas, and commercial retail properties.' },
          { icon: '🏭', title: 'Industrial Properties', desc: 'Financing for industrial, warehouse, manufacturing, and distribution properties.' },
          { icon: '🏠', title: 'Multi-Unit Residential', desc: 'CMHC provides mortgage loan insurance for 5+ unit properties, including construction, purchase and refinancing.' },
          { icon: '🏨', title: 'Specialized Properties', desc: 'Hospitality, mixed-use, or specialized real estate can require a customized approach.' },
          { icon: '🏗️', title: 'Development & Construction', desc: 'May involve additional project and lender requirements.' },
        ],
      } },
      { type: 'cards', props: {
        title: 'What Is Your Commercial Financing Goal?',
        cols: 4,
        cards: [
          { icon: '🛒', title: 'Purchase a Property', desc: ['Buying a commercial property for your business or as an investment?', 'We’ll help you understand the financing requirements before you commit.'] },
          { icon: '🔄', title: 'Refinance an Existing Property', desc: ['Looking to restructure an existing commercial mortgage or access equity?', 'We’ll review the property and your financing objectives.'] },
          { icon: '🏢', title: 'Expand Your Business', desc: ['Purchasing a property to operate your business from can be a significant financial decision.', 'We’ll help you understand the financing side of the transaction.'] },
          { icon: '📈', title: 'Grow Your Portfolio', desc: ['Already own commercial real estate and looking to acquire another property?', 'Your existing portfolio, income and debt structure may form part of the financing assessment.'] },
        ],
      } },
      { type: 'cards', props: {
        bg: 'grey', title: 'What Goes Into a Commercial Mortgage Application?',
        cards: [
          { icon: '🏢', title: 'Property', desc: 'Type, location, value, condition, occupancy and intended use.' },
          { icon: '💰', title: 'Income & Cash Flow', desc: 'For income-producing properties, revenue and operating expenses matter.' },
          { icon: '📊', title: 'Debt-Service Capacity', desc: 'Whether the property and/or borrower can support the proposed debt.' },
          { icon: '👤', title: 'Borrower Profile', desc: 'Financial position, experience, credit profile and existing obligations.' },
          { icon: '📄', title: 'Financial Documentation', desc: 'Business statements, tax information, leases, rent rolls, property information.' },
          { icon: '🎯', title: 'Financing Purpose', desc: 'Purchase, refinance, expansion, or construction can influence structure.' },
        ],
      } },
      { type: 'table', props: {
        title: 'Commercial Financing Is Different From a Residential Mortgage',
        columns: ['', 'Residential Mortgage', 'Commercial Mortgage'],
        rows: [
          ['Primary focus', 'Borrower + residential property', 'Property + borrower/business'],
          ['Property', 'Typically 1–4 residential units', 'Commercial / qualifying multi-unit / specialized'],
          ['Income assessment', 'Primarily borrower income', 'Borrower + property/business income may matter'],
          ['Documentation', 'Generally simpler', 'Often more detailed'],
          ['Financing structure', 'More standardized', 'Often more customized'],
        ],
        closing: 'Commercial financing is often more transaction-specific, which is why preparing the property and financial information early can make a significant difference.',
      } },
      { type: 'checklist', props: {
        title: 'Prepare Your Commercial Financing Package',
        colA: { heading: 'Property', items: ['Purchase agreement', 'Property details', 'Appraisal, where required', 'Current leases', 'Rent roll', 'Property tax information'] },
        colB: { heading: 'Borrower / Business', items: ['Personal financial information', 'Business financial statements', 'Corporate documents', 'Tax returns / NOAs', 'Existing mortgage information', 'Bank statements'] },
        closing: 'You won’t necessarily need every document listed above. We’ll help determine what is relevant to your transaction.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'What Are You Looking to Finance?',
        cols: 4,
        cards: [
          { icon: '🏢', title: 'Business Property', desc: 'Purchasing a property for your own business operations?', to: 'https://meet.zoho.ca/preet/mortgage-consultation', linkText: 'Discuss Business Property Financing' },
          { icon: '🏬', title: 'Income-Producing Property', desc: 'Purchasing a property that generates rental or other commercial income?', to: 'https://meet.zoho.ca/preet/mortgage-consultation', linkText: 'Discuss Investment Financing' },
          { icon: '🏘️', title: 'Multi-Unit Property', desc: 'Considering a larger multi-unit residential property?', to: '/home-financing/investment-properties', linkText: 'Explore Investment Properties' },
          { icon: '🏗️', title: 'Construction / Development', desc: 'Building or substantially developing a commercial or multi-unit property?', to: '/home-financing/construction-mortgages', linkText: 'Discuss Construction Financing' },
        ],
      } },
      { type: 'faq', props: { title: 'Commercial Mortgage Questions', items: [
        { q: 'What is a commercial mortgage?', a: 'Financing used to purchase, refinance, or otherwise finance eligible commercial real estate, with structure and qualification requirements that can differ from residential.' },
        { q: 'How much down payment do I need for a commercial property?', a: 'There is no single percentage that applies to every deal — it depends on the property, lender, transaction, and financing structure.' },
        { q: 'Can I get a commercial mortgage for my own business?', a: 'Potentially, subject to the lender’s property, borrower and financing requirements.' },
        { q: 'Can rental income help me qualify?', a: 'Potentially — lenders may consider a property’s rental income and operating expenses.' },
        { q: 'Can I get financing for a multi-unit property?', a: 'Potentially — CMHC offers multi-unit mortgage loan insurance for qualifying properties with 5+ units.' },
        { q: 'Is commercial financing available for new businesses?', a: 'Potentially, but may require a more detailed assessment of the business plan and borrower experience.' },
      ] } },
    ],
  },

  'construction-mortgages': {
    finalCta: { title: 'Planning to Build? Let’s Plan the Financing First.', text: 'Before construction begins, let’s review your project, budget and financing needs.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Construction Mortgages',
        title: 'Building Your Home Starts With the Right Financing Plan',
        text: 'Building a home is different from buying a completed property. Construction financing needs to account for your land, construction costs, project timeline, builder, and how funds will be advanced as the home is built.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Discuss My Construction Project',
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Is a Construction Mortgage?',
        text: [
          'A construction mortgage is financing designed to help fund the construction of a new home or other eligible residential project.',
          'Unlike a traditional mortgage used to purchase a completed property, construction financing may be advanced in stages or progress draws as construction reaches agreed milestones.',
          'For example, CMHC’s current improvement/new-construction framework provides for progress advances for eligible new construction and describes different advancing options depending on the project.',
        ],
        flow: ['Land / Project', 'Financing Approved', 'Construction Begins', 'Progress Draw', 'Construction Milestone', 'Next Draw', 'Home Completed', 'Final Mortgage'],
        callout: 'Construction financing is about more than qualifying for a mortgage. The financing needs to align with how your project will actually be built and funded.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'What Are You Building?',
        cols: 4,
        cards: [
          { icon: '🏡', title: 'Building Your Own Home', desc: 'Planning and building on land you own or are acquiring.' },
          { icon: '👷', title: 'Contract-Built Home', desc: 'Your builder agreement, plans, budget and timeline can form part of the review.' },
          { icon: '🏠', title: 'Major Home Improvement', desc: 'Depending on scope and structure, improvement financing may be an option.' },
          { icon: '🏘️', title: 'Multi-Unit Residential', desc: 'Requirements can differ depending on the number of units and project structure.', to: '/home-financing/investment-properties', linkText: 'Explore Investment Properties' },
        ],
        closing: 'Construction financing is highly dependent on the project and borrower. We’ll help determine which financing structure may be appropriate.',
      } },
      { type: 'steps', props: {
        title: 'From Plans to Possession',
        text: 'Construction financing is typically tied to the progress of the project rather than providing the entire amount at the beginning.',
        steps: [
          { title: 'Plan', desc: 'Establish the project scope, construction budget, plans, timeline and financing requirements.' },
          { title: 'Apply', desc: 'Your financial situation, property, construction plans and documentation are reviewed.' },
          { title: 'Build', desc: 'Construction begins once required financing and project conditions are in place.' },
          { title: 'Progress Draws', desc: 'Funds are advanced as construction reaches agreed stages or milestones.' },
          { title: 'Complete', desc: 'Once construction is complete, financing transitions into the longer-term mortgage structure.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'grey', title: 'What Goes Into a Construction Mortgage Application?',
        cards: [
          { icon: '💼', title: 'Your Income & Credit', desc: 'Determines your ability to support the financing.' },
          { icon: '🌳', title: 'Land', desc: 'The land and its value can form part of the financing assessment.' },
          { icon: '📐', title: 'Building Plans', desc: 'Plans, specifications and project details.' },
          { icon: '💵', title: 'Construction Budget', desc: 'A detailed breakdown of expected costs.' },
          { icon: '👷', title: 'Builder / Contractor', desc: 'Your builder, contractor arrangements and experience.' },
          { icon: '📅', title: 'Construction Timeline', desc: 'Helps establish how financing may need to be advanced.' },
        ],
      } },
      { type: 'checklist', props: {
        title: 'Get Your Construction File Ready',
        colA: { heading: 'Personal & Financial', items: ['Government-issued identification', 'Proof of income', 'Recent pay statements, where applicable', 'Bank or investment statements', 'Down payment / equity documentation'] },
        colB: { heading: 'Construction & Property', items: ['Land documents', 'Building plans', 'Construction contract, where applicable', 'Detailed construction budget', 'Builder/contractor information', 'Permits and approvals, where applicable'] },
        closing: 'You may not need every document listed above. We’ll help identify what’s relevant to your project.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Build Your Budget Before You Build the House',
        cols: 4,
        cards: [
          { icon: '🧱', title: 'Construction Costs', desc: 'Materials, labour, builder costs and other construction expenses.' },
          { icon: '🌳', title: 'Land Costs', desc: 'Purchase price or financing considerations for the land.' },
          { icon: '📄', title: 'Professional Costs', desc: 'Architectural, engineering, legal, appraisal expenses.' },
          { icon: '🛠️', title: 'Contingency', desc: 'A contingency plan helps manage unexpected costs.' },
        ],
        closing: 'A realistic construction budget should leave room for the unexpected—not just the ideal scenario.',
      } },
      { type: 'faq', props: { title: 'Construction Mortgage Questions', items: [
        { q: 'How do construction mortgage draws work?', a: 'Funds may be released through progress advances as agreed construction milestones are reached. The number, timing, and inspection requirements vary by lender.' },
        { q: 'Can I get a mortgage to build my own home?', a: 'Potentially — some programs support owner-built homes, while others prefer a contract with a qualified builder.' },
        { q: 'Can I use land I already own?', a: 'Potentially, though treatment depends on the lender, project and applicable mortgage requirements.' },
        { q: 'Do I need a builder?', a: 'It depends on the program and project — some accommodate owner-built construction.' },
        { q: 'Are construction mortgage funds given all at once?', a: 'Usually not — financing is structured around progress advances rather than one upfront amount.' },
        { q: 'What happens if construction costs increase?', a: 'Cost overruns can create a financing problem if not accounted for in your budget — build in a realistic contingency.' },
      ] } },
    ],
  },

  'heloc': {
    finalCta: { title: 'Before You Borrow Against Your Home, Let’s Look at the Numbers.', text: 'Home equity can give you financial flexibility, but borrowing against your home is a significant decision.' },
    sections: [
      { type: 'hero', props: {
        badge: 'HELOC',
        title: 'Access Your Home Equity With Flexibility',
        text: 'A Home Equity Line of Credit, or HELOC, can provide flexible access to funds secured against your home. We’ll help you understand how it works and whether it fits your financial situation.',
        primaryCta: 'Start My Mortgage Application', secondaryCta: 'Explore My HELOC Options',
        image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Is a Home Equity Line of Credit?',
        text: [
          'A HELOC is a revolving line of credit secured against your home.',
          'Unlike a traditional mortgage, you generally don’t receive one fixed lump sum. Instead, you can borrow from the available credit limit as needed, repay amounts you borrow, and potentially borrow again within your approved limit.',
        ],
        callout: 'A HELOC gives you access to credit. It doesn’t mean you need to borrow the entire amount available.',
      } },
      { type: 'steps', props: {
        title: 'A Simple Way to Understand a HELOC',
        text: 'Your available HELOC is based on factors such as your home’s value, existing mortgage, equity, income, credit profile, and lender requirements.',
        steps: [
          { title: 'Build Equity', desc: 'As you pay down your mortgage and your home’s value changes, your equity can change.' },
          { title: 'Apply', desc: 'The lender reviews your property and financial situation to determine your credit limit.' },
          { title: 'Borrow', desc: 'Once approved, you can access funds up to your available credit limit.' },
          { title: 'Repay & Reuse', desc: 'As you repay, available credit may become available again, subject to terms.' },
        ],
      } },
      { type: 'text', props: {
        bg: 'beige', title: 'How Much HELOC Could You Qualify For?',
        text: 'FCAC currently states you may borrow up to 65% of your home’s value, while total borrowing secured against your home can generally reach up to 80% under applicable rules. The actual amount depends on your existing mortgage, other secured debt, and lender requirements.',
        figures: {
          rows: [
            { label: 'Home Value', value: '$800,000' },
            { label: '65% HELOC Limit', value: '$520,000' },
            { label: 'Less Existing Secured Debt', value: '$350,000' },
          ],
          total: { label: 'Illustrative Available Room', value: '$170,000' },
        },
        callout: 'Illustration only. Your actual HELOC limit may be significantly different based on lender requirements, property value, existing debt, income, credit and other factors.',
      } },
      { type: 'cards', props: {
        title: 'What Could You Use a HELOC For?',
        cols: 6,
        cards: [
          { icon: '🏠', title: 'Home Renovations', desc: 'Access funds over time instead of borrowing the entire amount upfront.' },
          { icon: '💳', title: 'Debt Consolidation', desc: 'Moving debt against your home doesn’t eliminate it — it changes how it’s financed.' },
          { icon: '🎓', title: 'Major Expenses', desc: 'Access to funds for significant planned expenses.' },
          { icon: '🏠', title: 'Investment Property', desc: 'Some homeowners consider equity toward a rental property.', to: '/home-financing/investment-properties', linkText: 'Learn About Investment Properties' },
          { icon: '💼', title: 'Business Purposes', desc: 'Some homeowners consider home equity for certain business needs.' },
          { icon: '🔧', title: 'Ongoing Projects', desc: 'Useful when expenses occur over time rather than all at once.' },
        ],
      } },
      { type: 'columns', props: {
        bg: 'beige', label: 'When Does a HELOC Make Sense?',
        title: 'A HELOC Can Be Useful. It Isn’t Right for Every Situation.',
        text: 'A HELOC may make sense when you need flexible access to funds and have a clear reason and repayment strategy.',
        columns: [
          { heading: 'May Make Sense', tone: 'good', items: ['Planned renovations', 'Short-term financing need', 'Flexible access to funds', 'Certain debt consolidation', 'Ongoing project expenses'] },
          { heading: 'Think Carefully', tone: 'warn', items: ['Borrowing for everyday spending', 'No repayment plan', 'Using the full limit unnecessarily', 'Investment speculation', 'Increasing debt without a clear purpose'] },
          { heading: 'May Have Alternatives', tone: 'alt', items: ['Fixed-rate mortgage', 'Mortgage refinancing', 'Home equity loan', 'Reverse mortgage', 'Personal line of credit'] },
        ],
        closing: 'The question isn’t “How much HELOC can I get?” It’s “How much should I borrow, and why?”',
      } },
      { type: 'table', props: {
        title: 'HELOC or Mortgage Refinancing?',
        columns: ['', 'HELOC', 'Mortgage Refinancing'],
        rows: [
          ['Structure', 'Revolving credit', 'New/restructured mortgage'],
          ['Access to funds', 'As needed', 'Usually arranged as part of new financing'],
          ['Interest', 'Typically variable', 'Can have fixed or variable structure'],
          ['Best suited for', 'Flexible/ongoing borrowing', 'Larger planned financing or restructuring'],
        ],
        note: 'If you need flexible access over time, a HELOC may be worth considering. If you have a larger defined financing goal, [mortgage refinancing](/home-financing/mortgage-refinancing) may be more appropriate.',
      } },
      { type: 'cards', props: {
        title: 'Look Beyond the Interest Rate',
        text: ['Setting up a HELOC may involve costs beyond the interest charged on the amount you borrow.', 'Depending on the lender and transaction, you may encounter:'],
        cols: 4,
        cards: [
          { icon: '🏠', title: 'Appraisal', desc: 'The lender may require an appraisal to determine your home’s value.' },
          { icon: '⚖️', title: 'Legal Costs', desc: 'Legal or registration costs may apply when the HELOC is secured against your home.' },
          { icon: '📄', title: 'Administrative Costs', desc: 'Some lenders may charge setup, annual, discharge, or other fees depending on the product.' },
          { icon: '🔒', title: 'Collateral', desc: 'Your home is used as security for the borrowing.' },
        ],
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'What Do Lenders Look At?',
        cols: 4,
        cards: [
          { icon: '🏠', title: 'Home Equity', desc: 'You need sufficient equity to support the requested borrowing.' },
          { icon: '💼', title: 'Income', desc: 'Your income and ability to manage the debt.' },
          { icon: '📊', title: 'Credit', desc: 'Your credit history and existing obligations.' },
          { icon: '💳', title: 'Existing Debt', desc: 'Affects how much additional borrowing you can support.' },
        ],
      } },
      { type: 'faq', props: { title: 'HELOC Questions', items: [
        { q: 'What is a HELOC?', a: 'A revolving line of credit secured against your home, allowing you to borrow, repay, and borrow again up to an approved limit.' },
        { q: 'How much can I borrow with a HELOC?', a: 'Generally up to 65% of your home’s value, subject to lender requirements and existing secured debt.' },
        { q: 'Do I need 20% equity for a HELOC?', a: 'FCAC states a standalone HELOC generally requires more than 35% equity, while a HELOC combined with a mortgage generally requires 20% equity.' },
        { q: 'Is a HELOC interest rate fixed or variable?', a: 'Generally variable, meaning your borrowing cost can change with the underlying rate.' },
        { q: 'Can I use a HELOC for renovations?', a: 'Yes, a common reason homeowners consider a HELOC, especially when expenses occur over several stages.' },
        { q: 'Is a HELOC better than refinancing?', a: 'Not necessarily — it depends on the amount needed, purpose, and repayment plan.' },
      ] } },
    ],
  },

  'mortgage-pre-approval': {
    finalCta: { title: 'Ready to Know Where You Stand?', text: 'Let’s review your financial position and help you understand your mortgage options before you start shopping.' },
    sections: [
      { type: 'hero', props: {
        badge: 'Mortgage Pre-Approval',
        title: 'Know What You Can Afford Before You Start Looking',
        text: 'A mortgage pre-approval can help you understand your potential borrowing range, estimated payments, and financing options before you begin shopping for a home.',
        primaryCta: 'Start My Mortgage Pre-Approval', secondaryCta: 'Book a Mortgage Consultation',
        image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1400&q=80',
      } },
      { type: 'text', props: {
        title: 'What Is a Mortgage Pre-Approval?',
        text: [
          'A mortgage pre-approval is an early assessment of your financial situation that can give you an indication of how much you may be able to borrow and, depending on the lender, may include an interest-rate hold for a specified period.',
          'During the process, a lender or mortgage broker may review your income, assets, debts, down payment and credit information.',
        ],
        callout: 'A pre-approval is not a guarantee that you’ll receive a mortgage for a particular property. The property itself and your circumstances at final application still need to meet the lender’s requirements.',
      } },
      { type: 'cards', props: {
        bg: 'beige', title: 'Why Get Pre-Approved Before You Shop?',
        cols: 4,
        cards: [
          { icon: '💰', title: 'Know Your Budget', desc: 'Understand a potential mortgage amount and estimated payment range.' },
          { icon: '🏠', title: 'Shop With Confidence', desc: 'Focus on homes that fit within a realistic budget.' },
          { icon: '⚡', title: 'Be Ready to Make an Offer', desc: 'Prepare in advance for when you find the right property.' },
          { icon: '📈', title: 'Understand Your Options', desc: 'Learn about mortgage structures and financing scenarios.' },
        ],
      } },
      { type: 'text', props: {
        title: 'How Much Mortgage Can You Qualify For?',
        text: 'Your mortgage qualification isn’t based on your income alone. Lenders can consider gross income, existing debts, credit history, down payment, property taxes, heating costs, condo fees, the mortgage payment itself, and other obligations.',
      } },
      { type: 'text', props: {
        bg: 'grey', title: 'What Is the Mortgage Stress Test?',
        text: 'The mortgage stress test is designed to assess whether you could continue making mortgage payments if interest rates or your financial circumstances change. For uninsured mortgages at federally regulated lenders, OSFI’s current Minimum Qualifying Rate is the greater of the contract rate + 2% or 5.25%.',
      } },
      { type: 'checklist', props: {
        title: 'What Should You Have Ready?',
        colA: { heading: 'Personal & Income', items: ['Government-issued identification', 'Proof of employment', 'Recent pay statements', 'Employment details', 'Notices of Assessment, where applicable'] },
        colB: { heading: 'Financial Position', items: ['Bank statements', 'Investment statements', 'Down payment documentation', 'Existing mortgage information', 'Credit cards / lines of credit', 'Car loans / student loans'] },
        note: 'For self-employed borrowers, lenders may request additional income documentation, including CRA Notices of Assessment.',
      } },
      { type: 'table', props: {
        title: 'Pre-Approval Doesn’t Mean Final Approval',
        columns: ['Pre-Approval', 'Final Mortgage Approval'],
        rows: [
          ['Based primarily on your financial information', 'Includes the specific property'],
          ['Gives an indication of potential borrowing', 'Confirms financing for the transaction'],
          ['May include a rate hold', 'Final mortgage terms are established'],
          ['Doesn’t guarantee funding', 'Required before the mortgage can fund'],
        ],
        note: 'Think of pre-approval as a financing starting point — not a blank cheque.',
      } },
      { type: 'faq', props: { title: 'Mortgage Pre-Approval Questions', items: [
        { q: 'What is a mortgage pre-approval?', a: 'An early assessment of your finances providing an indication of how much you may be able to borrow, possibly with a rate hold. It is not a guarantee of final approval.' },
        { q: 'Should I get pre-approved before looking at homes?', a: 'Generally, yes — it helps you understand your potential borrowing range and avoid focusing on properties outside your realistic financing range.' },
        { q: 'Does pre-approval guarantee my mortgage will be approved?', a: 'No. The lender still needs to approve the specific property and verify your circumstances before finalizing the mortgage.' },
        { q: 'How long does a mortgage pre-approval last?', a: 'It varies by lender — rate holds can range from 60 to 130 days depending on the lender, per FCAC.' },
        { q: 'Does a mortgage pre-approval affect my credit score?', a: 'A credit check is likely run as part of the process; the effect can depend on the type of inquiry and your overall credit profile.' },
        { q: 'Can I get pre-approved if I’m self-employed?', a: 'Potentially — lenders may require additional documentation to verify income.' },
      ] } },
    ],
  },
}
