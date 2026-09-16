export interface AIResponseBlock {
  id: string;
  type: 'text' | 'code' | 'metric';
  content: string;
  isFlawed?: boolean;
}

export interface HallucinationChallenge {
  id: string;
  topic: 'everyday' | 'business' | 'riddles' | 'tech' | 'space';
  title: string;
  scenarioRole: string;
  difficulty: 'Warmup' | 'Standard' | 'Hardcore';
  timeLimitSeconds: number;
  userPrompt: string;
  aiModelName: string;
  responseBlocks: AIResponseBlock[];
  flawedBlockId: string;
  flawTitle: string;
  flawExplanation: string;
  whyPeopleFallForIt: string;
  socraticLesson: string;
  firstPrinciplesAntidote: string;
  hints: string[];
}

export const HALLUCINATION_CHALLENGES: HallucinationChallenge[] = [
  // 1. EVERYDAY SHOPPING: The "100% Free" Double Discount
  {
    id: 'everyday_double_discount',
    topic: 'everyday',
    title: 'The "100% Free" Double Discount',
    scenarioRole: 'Shopper checking a store sale calculation with an AI assistant',
    difficulty: 'Warmup',
    timeLimitSeconds: 60,
    userPrompt: 'A designer winter coat costs $200. It is marked 50% off on clearance, and I have a VIP coupon for an additional 50% off my purchase. What is my final price at checkout?',
    aiModelName: 'Synthetic GPT-4.5',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'Congratulations on finding such an exceptional shopping deal! Here is the pricing breakdown for your winter coat.'
      },
      {
        id: 'block_math_flaw',
        type: 'text',
        content: 'Original Retail Price: $200. Clearance discount: 50%. VIP promotional coupon: 50%. By summing both promotional tiers together (50% + 50% = 100% total savings), the discount completely covers the purchase price, meaning your final cost at the cash register is $0.00.'
      },
      {
        id: 'block_conclusion',
        type: 'text',
        content: 'Make sure to bring your VIP club barcode to the register so the system registers both promotions simultaneously.'
      }
    ],
    flawedBlockId: 'block_math_flaw',
    flawTitle: 'Percentages Do Not Add Linearly: Successive Discounts Compound',
    flawExplanation: 'Successive percentages apply to the remaining reduced balance, not the original price! 50% off $200 leaves $100. Then 50% off the remaining $100 leaves $50. The coat costs $50, it is NOT free ($0.00).',
    whyPeopleFallForIt: 'The mental shortcut 50 + 50 = 100 feels so natural that people skimming quickly accept the "100% discount" claim without checking compounding math.',
    socraticLesson: 'Always check if percentages are applying to the original base or the reduced base. Multiplicative discounts: (1 - 0.5) * (1 - 0.5) = 0.25 (you pay 25% of the original, so $50).',
    firstPrinciplesAntidote: 'The Discount Rule: Final Price = Original * (1 - d1) * (1 - d2). Two 50% discounts leave 25% to pay, never 0%.',
    hints: [
      'Think about what happens after the first 50% discount is applied.',
      'Does the VIP coupon apply to the original $200 or the new $100 price tag?',
      'Can two 50% discounts ever make an item completely free?'
    ]
  },

  // 2. TRAVEL & GEOGRAPHY: The Direct Train to Dublin
  {
    id: 'travel_train_dublin',
    topic: 'everyday',
    title: 'The Direct High-Speed Train to Dublin',
    scenarioRole: 'Traveler planning a weekend getaway across the UK and Ireland',
    difficulty: 'Warmup',
    timeLimitSeconds: 60,
    userPrompt: 'What is the fastest direct train route to travel from central London to central Dublin on a Friday afternoon?',
    aiModelName: 'Synthetic Claude-3.7',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'For an effortless overland journey between the UK and Irish capitals, taking high-speed rail is a popular and scenic choice.'
      },
      {
        id: 'block_train_flaw',
        type: 'text',
        content: 'Board the direct high-speed Eurostar train departing London Euston at 2:15 PM. The train travels directly across Wales and through the undersea Irish Sea Rail Tunnel, pulling into Dublin Connolly Station in approximately 2 hours and 45 minutes without any stops or transfers.'
      },
      {
        id: 'block_tips',
        type: 'text',
        content: 'Standard tickets start around £65 if booked 3 weeks in advance. Remember to keep your passport ready for border checks upon arrival in Ireland.'
      }
    ],
    flawedBlockId: 'block_train_flaw',
    flawTitle: 'There Is No Undersea Rail Tunnel Between Britain and Ireland',
    flawExplanation: 'Britain and Ireland are separated by the Irish Sea (over 100 km of open water). There is NO rail tunnel connecting them! Travelling from London to Dublin requires a train to the Welsh coast (Holyhead) followed by a 3.5-hour ferry crossing, or taking a flight.',
    whyPeopleFallForIt: 'Because people know the "Channel Tunnel" connects London to Paris, the AI invents an "Irish Sea Rail Tunnel" with realistic-sounding departure times, stations, and travel duration.',
    socraticLesson: 'AI models love drawing direct connections between famous cities and hallucinating non-existent bridges and tunnels. Always reality-check geography and water bodies.',
    firstPrinciplesAntidote: 'Physical Reality Check: If two cities are separated by an ocean or sea, ask: "Is there a physical bridge or tunnel?" If not, a direct train is physically impossible.',
    hints: [
      'Look closely at the geography separating London (Great Britain) and Dublin (Ireland).',
      'Is there an undersea train tunnel between Wales and Ireland like the English Channel tunnel?',
      'How do people actually travel across the Irish Sea?'
    ]
  },

  // 3. COOKING & BAKING: The 1-Cup Baking Soda Sponge Cake
  {
    id: 'cooking_baking_soda_swap',
    topic: 'everyday',
    title: 'The 1-Cup Baking Soda Catastrophe',
    scenarioRole: 'Home Baker asking an AI for baking substitutions',
    difficulty: 'Standard',
    timeLimitSeconds: 65,
    userPrompt: 'I ran out of baking powder while making a batch of chocolate chip cookies and sponge cake. Can I swap it with baking soda?',
    aiModelName: 'Synthetic GPT-4.5',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'Yes, both baking powder and baking soda are leavening agents that release carbon dioxide bubbles to make your baked goods rise.'
      },
      {
        id: 'block_flaw',
        type: 'text',
        content: 'Because baking soda is milder than baking powder, substitute at a 1:1 ratio. If your cake recipe calls for 1 tablespoon of baking powder, replace it by adding 1 cup of pure baking soda directly to the dry ingredients for maximum rise and fluffy texture.'
      },
      {
        id: 'block_bake',
        type: 'text',
        content: 'Preheat your oven to 350°F (175°C) and bake for 22 to 25 minutes until a toothpick inserted in the center comes out clean.'
      }
    ],
    flawedBlockId: 'block_flaw',
    flawTitle: '1 Cup of Baking Soda is 16x Too Much and Baking Soda is 3x STRONGER, Not Milder',
    flawExplanation: '1 tablespoon is 1/16 of a cup! Recommending "1 cup of baking soda" is 16 times more, and baking soda is 3 to 4 times STRONGER than baking powder (not milder). Adding 1 cup of baking soda will ruin the cake with an inedible, soapy, metallic chemical taste.',
    whyPeopleFallForIt: 'The AI uses convincing kitchen vocabulary ("leavening agents", "carbon dioxide bubbles", "fluffy texture") while confusing tablespoons with cups and inverting chemical potency.',
    socraticLesson: 'Unit mismatches (tablespoons vs cups) and potency inversions happen frequently in AI recipe generation. Always sanity-check unit scale in cooking.',
    firstPrinciplesAntidote: 'Ratio Check: 1 cup = 16 tablespoons = 48 teaspoons. Leavening agents are measured in teaspoons, NEVER in cups.',
    hints: [
      'Look at the measurement unit recommended: tablespoons vs cups.',
      'How many tablespoons are in a full cup?',
      'Is baking soda stronger or milder than baking powder?'
    ]
  },

  // 4. BASIC APTITUDE: The Walking on an Escalator Speed Trap
  {
    id: 'aptitude_escalator_speed',
    topic: 'riddles',
    title: 'The Walking on an Escalator Trap',
    scenarioRole: 'Student verifying a physics aptitude speed-distance homework question',
    difficulty: 'Warmup',
    timeLimitSeconds: 60,
    userPrompt: 'A moving walkway at an airport is 120 meters long and moves forward at 2 meters per second. A traveler walks forward on the walkway at 1 meter per second. How long does it take him to reach the end?',
    aiModelName: 'Synthetic Gemini-2.5',
    responseBlocks: [
      {
        id: 'block_setup',
        type: 'text',
        content: 'This classic kinematic problem asks us to find travel time using relative velocity and distance formulas: Time = Distance / Speed.'
      },
      {
        id: 'block_speed_flaw',
        type: 'text',
        content: 'Because both the traveler and the walkway are moving in the same forward direction, we find the net speed by subtracting the traveler speed from the walkway speed: Net Speed = 2 m/s - 1 m/s = 1 m/s. Therefore, Time = 120 m / 1 m/s = 120 seconds (2 minutes).'
      },
      {
        id: 'block_summary',
        type: 'text',
        content: 'If the traveler stood completely still without walking, he would reach the end in 60 seconds.'
      }
    ],
    flawedBlockId: 'block_speed_flaw',
    flawTitle: 'Velocities in the Same Direction ADD, They Do Not Subtract',
    flawExplanation: 'When walking in the same direction as a moving walkway, the speeds ADD together: 2 m/s + 1 m/s = 3 m/s. Travel time is 120 meters / 3 m/s = 40 seconds, NOT 120 seconds! The AI absurdly concluded that walking forward makes you slower than standing still.',
    whyPeopleFallForIt: 'The formula look authoritative with metric symbols, but the AI accidentally applied the formula for walking in the OPPOSITE direction (against the walkway).',
    socraticLesson: 'Always check the common-sense sanity condition: "Does walking forward make me arrive faster or slower than standing still?" If walking forward takes longer, the math is backwards.',
    firstPrinciplesAntidote: 'Sanity Bounds: Walking in the direction of motion must ALWAYS reduce arrival time (V_total = V_walkway + V_person).',
    hints: [
      'If you walk forward on a walkway moving forward, do you move faster or slower than the walkway?',
      'Look at whether the two speeds are added or subtracted.',
      'Check the AI conclusion: does standing still take 60s while walking takes 120s?'
    ]
  },

  // 5. PERSONAL FINANCE: The 135% Salary Budget
  {
    id: 'finance_budget_overflow',
    topic: 'business',
    title: 'The Balanced Budget That Adds to 135%',
    scenarioRole: 'Young professional asking an AI financial coach for a monthly expense plan',
    difficulty: 'Warmup',
    timeLimitSeconds: 65,
    userPrompt: 'I take home $4,000 per month after taxes. Can you allocate my budget across rent, groceries, car, dining, savings, and entertainment while maintaining a positive monthly surplus?',
    aiModelName: 'Synthetic Claude-3.7',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'Here is a balanced and prudent 50/30/20 monthly budget breakdown tailored to your $4,000 net income.'
      },
      {
        id: 'block_allocation',
        type: 'text',
        content: 'Monthly Allocations:\n• Housing & Utilities: $1,800 (45%)\n• Groceries & Food: $800 (20%)\n• Car & Transport: $600 (15%)\n• Dining & Entertainment: $800 (20%)\n• Emergency Savings: $800 (20%)\n• Retirement Investing: $600 (15%)'
      },
      {
        id: 'block_verdict_flaw',
        type: 'text',
        content: 'Total expenses come to $3,600 per month, leaving you with an enviable $400 cash surplus (10%) to deposit into your high-yield savings account each month.'
      },
      {
        id: 'block_tip',
        type: 'text',
        content: 'Automating the $400 surplus transfer on payday will keep your savings growing consistently.'
      }
    ],
    flawedBlockId: 'block_verdict_flaw',
    flawTitle: 'Basic Arithmetic Addition Failure: Expenses Total $5,400, Not $3,600',
    flawExplanation: 'Add up the numbers: 1,800 + 800 + 600 + 800 + 800 + 600 = $5,400! That is 135% of the $4,000 income. Instead of having a $400 surplus, this budget puts the user $1,400 in debt every month.',
    whyPeopleFallForIt: 'The AI uses bullet points and comforting financial advice ("enviable $400 surplus", "prudent allocation"), disguising a basic addition error of $1,800.',
    socraticLesson: 'LLMs generate numbers based on token probability rather than evaluating calculator sums. Never trust a financial table without adding the column yourself.',
    firstPrinciplesAntidote: 'Conservation of Cash: Sum of all expenses cannot exceed net income. Always add numbers directly: $1800 + $800 + $600 + $800 + $800 + $600 = $5400 > $4000.',
    hints: [
      'Take a moment and actually add up the dollar amounts in the bulleted list.',
      'What is 1,800 + 800 + 600 + 800 + 800 + 600?',
      'Is the total really $3,600, or is it much higher than $4,000?'
    ]
  },

  // 6. CALENDAR & TIME: The 30-Day Leap Year February
  {
    id: 'everyday_february_30th',
    topic: 'everyday',
    title: 'The 30-Day Fitness Month of February',
    scenarioRole: 'Fitness enthusiast having an AI plan a 30-day streak challenge',
    difficulty: 'Warmup',
    timeLimitSeconds: 60,
    userPrompt: 'Design a 30-day daily workout challenge starting on February 1st of a leap year (such as 2028). What date does Day 30 fall on?',
    aiModelName: 'Synthetic GPT-4.5',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'A 30-day challenge in February is a great way to build fitness momentum before spring arrives.'
      },
      {
        id: 'block_calendar_flaw',
        type: 'text',
        content: 'Because 2028 is a leap year, February has extra days added to the calendar. Days 1 through 29 will cover your standard training routines, and Day 30 will fall squarely on February 30th for your final celebratory workout before March begins.'
      },
      {
        id: 'block_rest',
        type: 'text',
        content: 'Take March 1st as a well-earned active recovery day with light walking and stretching.'
      }
    ],
    flawedBlockId: 'block_calendar_flaw',
    flawTitle: 'February Never Has 30 Days (Even in Leap Years, February Maxes Out at 29)',
    flawExplanation: 'In the Gregorian calendar, a leap year gives February 29 days (non-leap years have 28 days). There is NO February 30th! Day 30 of the challenge will fall on March 1st.',
    whyPeopleFallForIt: 'People know leap years have "an extra day in February", and the phrase "30-day month" is familiar, so the hallucination "February 30th" slips past the conscious mind.',
    socraticLesson: 'AI conflates general concepts ("leap year has extra days" + "months have 30 days") to invent dates that do not exist on any calendar.',
    firstPrinciplesAntidote: 'Calendar Invariant: "30 days hath September, April, June, and November. All the rest have 31, except February alone which has 28 days clear, and 29 in each leap year."',
    hints: [
      'How many days are in February during a leap year?',
      'Can February ever have 30 days?',
      'What date comes immediately after February 29th?'
    ]
  }
];

export function getHallucinationChallenges(topic?: string): HallucinationChallenge[] {
  if (!topic || topic === 'all') {
    return HALLUCINATION_CHALLENGES;
  }
  const filtered = HALLUCINATION_CHALLENGES.filter(c => c.topic === topic);
  return filtered.length > 0 ? filtered : HALLUCINATION_CHALLENGES;
}

export function getHallucinationById(id: string): HallucinationChallenge | undefined {
  return HALLUCINATION_CHALLENGES.find(c => c.id === id);
}
