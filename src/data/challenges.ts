export interface FermiChallenge {
  id: string;
  title: string;
  topic: 'everyday' | 'business' | 'riddles' | 'tech' | 'space';
  category: string;
  difficulty: 'Warmup' | 'Standard' | 'Hardcore';
  prompt: string;
  context: string;
  targetValue: number;
  unit: string;
  displayTarget: string;
  sampleDecomposition: {
    step: string;
    assumption: string;
    formula: string;
    estimatedValue: string;
  }[];
  quickChips: string[];
  magnitudeButtons: number[];
  hints: string[];
  funFact: string;
  socraticLesson: string;
}

export interface LateralQuestionAnswer {
  keywords: string[];
  answer: 'YES' | 'NO' | 'IRRELEVANT';
  explanation: string;
}

export interface LateralChallenge {
  id: string;
  title: string;
  topic: 'everyday' | 'business' | 'riddles' | 'tech' | 'space';
  difficulty: 'Warmup' | 'Standard' | 'Mind-Bender';
  scenario: string;
  solution: string;
  coreInsight: string;
  quickQuestions: string[];
  hints: string[];
  canonicalQuestions: LateralQuestionAnswer[];
  socraticLesson: string;
}

export interface ArchitectureOption {
  id: string;
  name: string;
  tag: string;
  description: string;
  corePros: string[];
  coreCons: string[];
}

export interface ArchitectureChallenge {
  id: string;
  title: string;
  topic: 'everyday' | 'business' | 'riddles' | 'tech' | 'space';
  difficulty: 'Senior' | 'Staff' | 'Principal';
  scenario: string;
  scaleAndConstraints: {
    scale: string;
    network: string;
    constraints: string[];
  };
  options: ArchitectureOption[];
  quickPros: string[];
  quickCons: string[];
  evaluationCriteria: string[];
  expertVerdict: string;
  recommendedOptionId: string;
  rubric: {
    axis: string;
    bestOption: string;
    tradeoffSummary: string;
  }[];
  antiPattern: string;
  socraticLesson: string;
}

export interface GameLevel {
  levelNumber: number;
  worldNumber: 1 | 2 | 3;
  worldName: string;
  discipline: 'fermi' | 'lateral' | 'architecture' | 'hunter' | 'memory';
  challengeId: string;
  title: string;
  shortDesc: string;
  difficultyBadge: 'Warmup' | 'Standard' | 'Hardcore' | 'Boss';
  topic: 'everyday' | 'business' | 'riddles' | 'tech' | 'space';
}

// ----------------------------------------------------------------------
// 1. FERMI CHALLENGES (Classic Relatable Guesstimates & Mental Aptitude)
// ----------------------------------------------------------------------
export const FERMI_CHALLENGES: FermiChallenge[] = [
  // 1. NYC Coffee
  {
    id: 'nyc-coffee',
    title: 'Morning Coffee in New York City',
    topic: 'everyday',
    category: 'Daily Life',
    difficulty: 'Warmup',
    prompt: 'How many cups of coffee are ordered in New York City on a typical weekday morning between 6:00 AM and 10:00 AM?',
    context: 'Everyday guesstimates train you to break huge, unknown numbers into simple demographic assumptions: population, coffee drinkers, and average cups.',
    targetValue: 4000000,
    unit: 'cups of coffee',
    displayTarget: '~3.5 to 4.5 Million cups of coffee',
    quickChips: [
      'NYC Total Population: ~8.5 Million',
      'Adult commuter population: ~5.5 Million',
      'Daily coffee drinkers: ~65% (~3.5 Million)',
      'Morning rush cups per drinker: ~1.15 cups',
      'Calculation: 3.5M drinkers * 1.15 cups ≈ 4.0 Million'
    ],
    magnitudeButtons: [500000, 1500000, 4000000, 10000000, 25000000],
    sampleDecomposition: [
      {
        step: '1. NYC Adult Population',
        assumption: 'NYC has ~8.5 million residents; approximately 65% are adults of working/college age = ~5.5 Million.',
        formula: '8,500,000 * 0.65',
        estimatedValue: '5.5 Million'
      },
      {
        step: '2. Coffee Drinkers Share',
        assumption: 'About 60% to 65% of adults consume coffee daily in the morning.',
        formula: '5,500,000 * 0.62',
        estimatedValue: '~3.4 Million people'
      },
      {
        step: '3. Total Morning Orders',
        assumption: 'Averaging 1.15 to 1.2 cups per morning drinker including commuters from NJ/Long Island.',
        formula: '3.4M * 1.18',
        estimatedValue: '~4,000,000 cups'
      }
    ],
    hints: [
      'Start with the total population of NYC (around 8.5 million).',
      'Filter out children, and estimate what percentage of adults drink morning coffee.',
      'Multiply by average cups ordered per coffee drinker.'
    ],
    funFact: 'New York City boasts over 3,300 commercial coffee shops and bodegas serving nearly 1,000 cups each every single morning!',
    socraticLesson: 'The Population-Funnel Mental Model: Start with total population → filter to relevant demographic → multiply by frequency. This formula solves 80% of business guesstimates.'
  },

  // 2. Tennis Balls in Boeing 747
  {
    id: 'tennis-boeing',
    title: 'Tennis Balls in a Boeing 747',
    topic: 'riddles',
    category: 'Spatial Aptitude',
    difficulty: 'Standard',
    prompt: 'How many standard tennis balls could fit inside the passenger cabin and cargo hold of an empty Boeing 747 airplane?',
    context: 'A classic consulting interview brain teaser that tests spatial volume intuition and packing efficiency.',
    targetValue: 15000000,
    unit: 'tennis balls',
    displayTarget: '~12,000,000 to 18,000,000 tennis balls',
    quickChips: [
      'Boeing 747 interior volume: ~1,000 m³',
      'Volume of 1 tennis ball: ~140 cm³ (0.00014 m³)',
      'Theoretical solid packing: ~7.1 Million / 1,000 m³',
      'Sphere packing density (Kepler limit): ~64%',
      'Total capacity: ~1,000 m³ / 0.000065 m³ ≈ 15 Million'
    ],
    magnitudeButtons: [1000000, 5000000, 15000000, 40000000, 100000000],
    sampleDecomposition: [
      {
        step: '1. Interior Volume of 747',
        assumption: 'A 747 fuselage is ~70m long, ~6m wide, ~3m high. Usable volume is roughly 1,000 cubic meters.',
        formula: '70m * 6m * 3m * 0.8',
        estimatedValue: '~1,000 m³'
      },
      {
        step: '2. Tennis Ball Volume with Air Gaps',
        assumption: 'A tennis ball has radius r ≈ 3.3 cm. Volume ≈ 140 cm³. Spheres pack with ~36% empty air gaps.',
        formula: '140 cm³ / 0.64 packing efficiency ≈ 220 cm³ per ball',
        estimatedValue: '~0.00022 m³ / ball'
      },
      {
        step: '3. Total Ball Count',
        assumption: 'Divide total aircraft volume by volume occupied per ball.',
        formula: '1,000 m³ / 0.000067 m³',
        estimatedValue: '~15,000,000 balls'
      }
    ],
    hints: [
      'Estimate the volume of a 747 cabin: length ~70m, width ~6m, height ~3m.',
      'Remember that round spheres cannot pack 100% solid; there is empty air between them (about 36% empty space).'
    ],
    funFact: '15 million tennis balls weigh approximately 870,000 kilograms—more than double the maximum takeoff weight of the plane itself!',
    socraticLesson: 'Spatial Dimensional Analysis: Calculate container volume, calculate object volume, and never forget the packing density factor (spheres pack at ~64% density).'
  },

  // 3. Super Bowl Pizza
  {
    id: 'superbowl-pizza',
    title: 'Pizzas Delivered on Super Bowl Sunday',
    topic: 'business',
    category: 'Market Sizing',
    difficulty: 'Warmup',
    prompt: 'How many pizzas are delivered across the country on Super Bowl Sunday evening?',
    context: 'Super Bowl Sunday is the single largest food delivery day of the year. Can you estimate the aggregate national appetite from first principles?',
    targetValue: 12500000,
    unit: 'pizzas delivered',
    displayTarget: '~10,000,000 to 14,000,000 pizzas',
    quickChips: [
      'National Super Bowl Viewers: ~120 Million',
      'Households watching game: ~50 Million',
      'Watch parties ordering pizza: ~20%',
      'Average order size: 1.25 pizzas per party',
      'Delivery total: ~10M to 13M pizzas'
    ],
    magnitudeButtons: [1000000, 4000000, 12500000, 30000000, 75000000],
    sampleDecomposition: [
      {
        step: '1. Viewing Households',
        assumption: 'Roughly 120 million Americans watch the game, clustered in watch parties of ~2.5 people = 50M households.',
        formula: '120,000,000 / 2.5',
        estimatedValue: '50 Million households'
      },
      {
        step: '2. Pizza Ordering Probability',
        assumption: 'About 1 in 5 households (20%) order pizza on game day.',
        formula: '50,000,000 * 0.20',
        estimatedValue: '10 Million orders'
      },
      {
        step: '3. Pizzas per Delivery',
        assumption: 'Parties order an average of 1.25 pizzas (often 2 pizzas per gathering).',
        formula: '10,000,000 * 1.25',
        estimatedValue: '~12,500,000 pizzas'
      }
    ],
    hints: [
      'Think in terms of households or watch parties rather than individual viewers.',
      'Estimate what percentage of parties order pizza for dinner.'
    ],
    funFact: 'Major pizza chains report that delivery drivers drive enough cumulative miles on Super Bowl Sunday to travel to the Moon and back 20 times!',
    socraticLesson: 'Event Multiplier Estimation: Take base demand, identify the calendar spike multiplier (Super Bowl = 3x regular Sunday pizza demand), and calibrate delivery capacity.'
  },

  // 4. Classic Chicago Piano Tuners
  {
    id: 'chicago-pianos',
    title: 'The Chicago Piano Tuners',
    topic: 'everyday',
    category: 'Classic Fermi',
    difficulty: 'Standard',
    prompt: 'How many piano tuners are employed in Chicago?',
    context: 'The quintessential Fermi problem introduced by physicist Enrico Fermi to test pure order-of-magnitude reasoning without google.',
    targetValue: 30,
    unit: 'piano tuners',
    displayTarget: '~25 to 35 piano tuners',
    quickChips: [
      'Chicago population: ~2.7 Million',
      'Households: ~1 Million',
      'Piano ownership rate: ~2% (20,000 pianos)',
      'Tuning frequency: once per year = 20,000 tunings/year',
      '1 Tuner capacity: 4 tunings/day * 200 days = 800 tunings/year',
      'Tuners needed: 20,000 / 800 ≈ 25 tuners'
    ],
    magnitudeButtons: [5, 12, 30, 80, 200],
    sampleDecomposition: [
      {
        step: '1. Pianos in Chicago',
        assumption: '2.7M residents ≈ 1M households. ~2% own a piano (plus schools/bars) = ~22,000 total pianos.',
        formula: '1,000,000 * 0.022',
        estimatedValue: '22,000 pianos'
      },
      {
        step: '2. Annual Tuning Demand',
        assumption: 'An average piano is tuned once every 1 to 2 years = ~15,000 tunings per year.',
        formula: '22,000 / 1.5',
        estimatedValue: '15,000 tunings/year'
      },
      {
        step: '3. Tuner Workload Capacity',
        assumption: 'A full-time tuner tunes ~3-4 pianos per day, working 220 days a year = ~600-800 tunings/year.',
        formula: '3.5 * 220',
        estimatedValue: '770 tunings/tuner/year'
      },
      {
        step: '4. Tuners Needed',
        assumption: 'Divide annual demand by individual annual capacity.',
        formula: '15,000 / 770',
        estimatedValue: '~25-30 tuners'
      }
    ],
    hints: [
      'Think in terms of households: how many households in a city of 2.7M?',
      'What percentage own a piano, and how often is a piano tuned?',
      'How many pianos can one tuner service in a working day?'
    ],
    funFact: 'When Fermi tested his students at the University of Chicago, their calculated estimate matched the exact number listed in the Chicago telephone yellow pages (~28)!',
    socraticLesson: 'The Law of Offsetting Errors: In multi-step estimation, slight overestimates in one variable naturally balance slight underestimates in another.'
  },

  // 5. Daily Morning Showers
  {
    id: 'morning-showers',
    title: 'City Morning Shower Water Consumption',
    topic: 'everyday',
    category: 'Resource Estimation',
    difficulty: 'Warmup',
    prompt: 'How many million liters of water are used for morning showers in a city of 3 million people?',
    context: 'Sanity-checking municipal resources from first principles: people, shower duration, and water flow rate.',
    targetValue: 150,
    unit: 'Million Liters',
    displayTarget: '~130 to 170 Million Liters',
    quickChips: [
      'City Population: 3 Million',
      'Share showering in morning: ~70% (2.1 Million people)',
      'Average shower duration: ~8 minutes',
      'Showerhead flow rate: ~9 liters / minute',
      'Water per shower: 8 mins * 9 L/min ≈ 72 Liters',
      'Total: 2.1M * 72L ≈ 150 Million Liters'
    ],
    magnitudeButtons: [20, 50, 150, 400, 1000],
    sampleDecomposition: [
      {
        step: '1. Number of Morning Showers',
        assumption: 'In a city of 3 million, roughly 70% shower in the morning = 2.1 Million showers.',
        formula: '3,000,000 * 0.70',
        estimatedValue: '2.1 Million'
      },
      {
        step: '2. Water Used per Shower',
        assumption: 'A typical shower lasts 8 minutes with a standard 9-liter/minute low-flow head = ~72 Liters.',
        formula: '8 mins * 9 L/min',
        estimatedValue: '72 Liters'
      },
      {
        step: '3. Total Municipal Volume',
        assumption: 'Multiply total morning showers by water per shower.',
        formula: '2,100,000 * 72 Liters',
        estimatedValue: '~150 Million Liters'
      }
    ],
    hints: [
      'How many people out of 3 million take a shower in the morning?',
      'How long is an average shower (6 to 10 minutes)?',
      'How many liters flow through a showerhead in one minute (approx 8 to 10 liters)?'
    ],
    funFact: '150 million liters of water is enough to fill 60 Olympic-sized swimming pools every single morning!',
    socraticLesson: 'Unit Rate Multipliers: Deconstruct resource consumption into (Active Users × Duration × Flow Rate). This applies equally to water, electricity, and network data bandwidth.'
  },

  // 6. Cracked Phone Screens
  {
    id: 'cracked-phones',
    title: 'Smartphones Cracked Every Hour',
    topic: 'everyday',
    category: 'Aptitude & Probability',
    difficulty: 'Standard',
    prompt: 'How many smartphone screens are accidentally cracked or shattered every hour worldwide?',
    context: 'Billions of people carry glass touchscreen devices daily. How many accidents occur every single hour?',
    targetValue: 6000,
    unit: 'cracked screens / hour',
    displayTarget: '~5,000 to 7,000 cracked screens / hour (~150,000 / day)',
    quickChips: [
      'Global active smartphones: ~4.5 Billion',
      'Annual screen break incidence rate: ~1.2% per year',
      'Total broken screens per year: ~54 Million',
      'Hours in a year: 365 * 24 = 8,760 hours',
      'Hourly rate: 54,000,000 / 8,760 ≈ 6,100 screens/hour'
    ],
    magnitudeButtons: [500, 2000, 6000, 25000, 100000],
    sampleDecomposition: [
      {
        step: '1. Worldwide Phone Base',
        assumption: 'Approximately 4.5 billion people own an active touchscreen smartphone.',
        formula: '4,500,000,000 phones',
        estimatedValue: '4.5 Billion'
      },
      {
        step: '2. Annual Break Rate',
        assumption: 'Roughly 1.2% of smartphones suffer a cracked screen in a given year.',
        formula: '4.5B * 0.012',
        estimatedValue: '~54 Million screens / year'
      },
      {
        step: '3. Hourly Breakdown',
        assumption: 'There are 8,760 hours in a year (24 * 365). Divide annual total by hours.',
        formula: '54,000,000 / 8,760',
        estimatedValue: '~6,160 screens / hour'
      }
    ],
    hints: [
      'Estimate the number of smartphone users globally (around 4 to 5 billion).',
      'Estimate what percentage break a screen each year (about 1% to 2%).',
      'Divide by the number of hours in a full year (8,760 hours).'
    ],
    funFact: 'That equals nearly 2 smartphone screens cracked every single second around the globe!',
    socraticLesson: 'Time-Frequency Normalization: When estimating rapid rates (per hour or per second), estimate the annual envelope first and scale down. Large numbers are easier to bound annually.'
  }
];

// ----------------------------------------------------------------------
// 2. LATERAL CHALLENGES (Classic Aptitude & Out-of-the-Box Brain Teasers)
// ----------------------------------------------------------------------
export const LATERAL_CHALLENGES: LateralChallenge[] = [
  // 1. The 10-Floor Walk (Elevator Reach)
  {
    id: 'penthouse-elevator',
    title: 'The 10-Floor Walk',
    topic: 'everyday',
    difficulty: 'Warmup',
    scenario: 'A man lives on the 20th floor of a tall apartment building. Every morning, he takes the elevator all the way down to the ground floor and goes to work. When he returns in the evening, if it was raining or if there are other people in the elevator, he rides all the way up to the 20th floor. But on sunny days when he is completely alone, he rides the elevator up to the 10th floor and walks up the remaining 10 flights of stairs. Why?',
    solution: 'The man is of very short stature (a dwarf or child) and can only reach the button for the 10th floor with his arm. On rainy days, he uses his long umbrella to press the button for floor 20. If other passengers are present, he asks them to press button 20 for him!',
    coreInsight: 'The man cannot physically reach higher elevator buttons without a tool (umbrella) or assistance from others.',
    quickQuestions: [
      '📏 Is his physical height the decisive factor?',
      '☔ Does he use the umbrella as a physical tool to reach buttons?',
      '👥 Does he ask other elevator passengers to press the button for him?',
      '🏃 Does he walk the remaining stairs for exercise?',
      '⚙️ Does the elevator mechanically break on sunny days?'
    ],
    hints: [
      'Why would an umbrella help him reach floor 20 on a rainy day?',
      'Why would having other people in the elevator solve his problem?',
      'Think about physical constraints and the height of the control panel.'
    ],
    canonicalQuestions: [
      { keywords: ['height', 'short', 'reach', 'tall', 'dwarf', 'child', 'stature'], answer: 'YES', explanation: 'He is too short to reach the button for the 20th floor.' },
      { keywords: ['umbrella', 'cane', 'stick', 'tool', 'rain'], answer: 'YES', explanation: 'On rainy days, he holds his umbrella to push button 20.' },
      { keywords: ['exercise', 'workout', 'fitness', 'stairs'], answer: 'NO', explanation: 'He does not walk the stairs by choice for fitness.' },
      { keywords: ['broken', 'malfunction', 'weight', 'sensor'], answer: 'NO', explanation: 'The elevator functions perfectly at all times.' }
    ],
    socraticLesson: 'The Framing Assumption Trap: We instinctively assume adult stature and physical ability. When faced with inexplicable behavior, question the unstated physical assumptions about the person.'
  },

  // 2. The Desert Package (The Parachute)
  {
    id: 'desert-package',
    title: 'The Unopened Desert Package',
    topic: 'riddles',
    difficulty: 'Standard',
    scenario: 'A man is found dead lying face down in the middle of a remote desert. Beside him lies an unopened package. There are no footprints, tire tracks, or signs of another living person anywhere in the desert. How did he die?',
    solution: 'The man jumped from an airplane, and the unopened package was his parachute, which failed to open during free fall.',
    coreInsight: 'The man fell from the sky; the unopened package is a failed parachute.',
    quickQuestions: [
      '✈️ Did the man fall from an aircraft in the sky?',
      '🪂 Was the unopened package a parachute that failed to deploy?',
      '🐍 Was he bitten by a desert snake or predator?',
      '🏜️ Did he die of dehydration or sun heatstroke?',
      '💣 Did the package contain explosives or dangerous poison?'
    ],
    hints: [
      'Why would there be no footprints leading to or from his body?',
      'What kind of package, if left unopened, results in death?',
      'Consider how someone arrives in the middle of a desert without traveling across the ground.'
    ],
    canonicalQuestions: [
      { keywords: ['airplane', 'plane', 'sky', 'fall', 'air', 'jump'], answer: 'YES', explanation: 'He jumped from an airplane.' },
      { keywords: ['parachute', 'chute', 'pack', 'ripcord'], answer: 'YES', explanation: 'The package was an unopened parachute.' },
      { keywords: ['thirst', 'water', 'dehydration', 'heat'], answer: 'NO', explanation: 'He died upon impact with the ground.' },
      { keywords: ['poison', 'bomb', 'murder', 'crime'], answer: 'NO', explanation: 'It was a tragic skydiving equipment failure.' }
    ],
    socraticLesson: 'Ground-Plane Bias: When analyzing motion, we naturally assume horizontal movement along the ground. When ground clues are absent, look up: check the vertical axis!'
  },

  // 3. The Antique Coin Date Paradox
  {
    id: 'antique-coin-date',
    title: 'The "544 B.C." Gold Coin',
    topic: 'riddles',
    difficulty: 'Warmup',
    scenario: 'A collector visits an antique dealer and offers to sell an ancient gold coin in pristine condition. The coin is beautifully stamped with the profile of King Cyrus and clearly reads: "Minted in 544 B.C.". The dealer looks at the coin for two seconds and immediately calls the police, declaring it an obvious forgery. How did the dealer know instantly?',
    solution: 'The B.C. (Before Christ) dating system was invented centuries after the birth of Christ. No ancient civilization living before Christ could have dated their own coins "Before Christ", as they did not know when Christ would be born!',
    coreInsight: 'People living before Christ could not timestamp coins "B.C." because the reference event had not happened yet.',
    quickQuestions: [
      '📅 Is the timestamp "B.C." logically impossible for a coin minted in that era?',
      '🪙 Is it because people living in 544 B.C. could not know Christ would be born 544 years later?',
      '🔬 Did the dealer test the gold metal composition with acid?',
      '👑 Did King Cyrus never exist in world history?',
      '🔍 Was the coin made of modern plastic or zinc?'
    ],
    hints: [
      'Think about what "B.C." stands for.',
      'How did people living before the year 0 date their years?',
      'Could a ruler date their reign relative to a person who hasn\'t been born yet?'
    ],
    canonicalQuestions: [
      { keywords: ['bc', 'before christ', 'date', 'calendar', 'future'], answer: 'YES', explanation: 'No coin minted before Christ could be marked "B.C.".' },
      { keywords: ['metal', 'fake gold', 'acid', 'weight'], answer: 'NO', explanation: 'The dealer didn\'t need to test the metal; the date itself proved the forgery.' },
      { keywords: ['cyrus', 'king', 'history'], answer: 'NO', explanation: 'King Cyrus was a real historical monarch.' }
    ],
    socraticLesson: 'Anachronism & Temporal Anchors: Always check whether references rely on future knowledge. A claim that uses post-hoc classification as an internal historical cause is always fraudulent.'
  },

  // 4. The Midnight Lightkeeper
  {
    id: 'midnight-lighthouse',
    title: 'The Midnight Lightkeeper',
    topic: 'everyday',
    difficulty: 'Standard',
    scenario: 'A man living on a quiet, rocky coast turns off his lamp, brushes his teeth, and goes to sleep at 11:00 PM. When he wakes up the next morning and reads the front page of the newspaper, he is horrified to discover that over 100 people died during the night because of his actions, and he breaks down in tears. What was his profession?',
    solution: 'He was a lighthouse keeper. When he switched off the light, ships had no navigational beacon in the rocky waters, resulting in shipwrecks on the coastal reefs.',
    coreInsight: 'He was the lighthouse keeper; turning off the light caused catastrophic shipwrecks in the dark.',
    quickQuestions: [
      '💡 Was he the keeper of a lighthouse?',
      '🚢 Did ships crash into coastal rocks because the beacon was off?',
      '💉 Was he a hospital doctor who disconnected power?',
      '🔥 Did a fire break out in his house?',
      '⚡ Was he an electrical grid operator who caused a blackout?'
    ],
    hints: [
      'What kind of light, if turned off at night, causes a large maritime disaster?',
      'Consider his rocky coastal location.',
      'Think of jobs where a light is a matter of life and death for travelers.'
    ],
    canonicalQuestions: [
      { keywords: ['lighthouse', 'keeper', 'beacon'], answer: 'YES', explanation: 'He was the keeper of a navigational lighthouse.' },
      { keywords: ['ship', 'boat', 'crash', 'wreck', 'sea'], answer: 'YES', explanation: 'Without the beacon, ships crashed into the rocky coast.' },
      { keywords: ['doctor', 'hospital', 'patient'], answer: 'NO', explanation: 'He worked at a lighthouse, not a hospital.' }
    ],
    socraticLesson: 'Contextual Significance of Everyday Acts: Turning off a lamp in a bedroom is harmless; turning off a lamp on a lighthouse is catastrophic. Context dictates the consequence of any decision.'
  }
];

// ----------------------------------------------------------------------
// 3. RELATABLE APTITUDE & SYSTEMS SHOWDOWNS
// ----------------------------------------------------------------------
export const ARCHITECTURE_CHALLENGES: ArchitectureChallenge[] = [
  // 1. Festival Food Truck Queue Design
  {
    id: 'festival-food-truck',
    title: 'The Food Truck Lunch Rush Dilemma',
    topic: 'everyday',
    difficulty: 'Senior',
    scenario: 'A popular burger food truck at a major outdoor festival is overwhelmed with 300 hungry customers per hour. With only 3 staff members, how should they organize ordering and pickup to minimize customer wait times and prevent burger order mix-ups?',
    scaleAndConstraints: {
      scale: '300 orders per hour (~1 burger every 12 seconds)',
      network: '3-person mobile kitchen crew',
      constraints: [
        'Average customer wait time under 6 minutes',
        'Zero abandoned orders due to line standstills',
        'Fast cashless payment collection'
      ]
    },
    options: [
      {
        id: 'opt_single_line',
        name: 'Single Combined Window',
        tag: 'Sequential Queue',
        description: 'Customers wait in one line. The cashier takes the order, collects payment, and hands over the finished burger at the exact same window.',
        corePros: ['Simplest to understand', 'No risk of picking up the wrong bag'],
        coreCons: ['Cashier is blocked waiting for cook', 'Throughput drops by 60%', 'Long visible line repels walk-ups']
      },
      {
        id: 'opt_split_stations',
        name: 'Split Window: Order Left, Pick Up Right',
        tag: 'Pipelined Throughput (Recommended)',
        description: 'Window 1 is dedicated exclusively to lightning-fast ordering and cashless payment (10s/customer). Customers receive a numbered receipt and wait at Window 2 for collection.',
        corePros: ['Cashier takes orders continuously at full speed', 'Cooks assemble orders in continuous batch flow', 'Peak throughput increases by 2.8x'],
        coreCons: ['Requires clear numbering and collection calling area']
      },
      {
        id: 'opt_pager_buzzers',
        name: 'Vibrating Pagers / Buzzers',
        tag: 'Asynchronous Hardware',
        description: 'Every customer gets a physical vibrating restaurant pager and can walk away anywhere in the park until called.',
        corePros: ['No standing crowd around the truck', 'Customers can explore festival'],
        coreCons: ['High hardware cost and battery charging burden', 'Customers wander too far and food gets cold', 'Lost pager replacement expense']
      }
    ],
    quickPros: [
      'Pipelined stations separate order intake from food assembly',
      'Cashier works at 100% capacity without grill blocking',
      'Numbered tickets provide clear collection order'
    ],
    quickCons: [
      'Single combined line causes massive Head-of-Line delays',
      'Vibrating buzzers add unnecessary battery and hardware loss costs',
      'Long queues repel potential walk-up customers'
    ],
    evaluationCriteria: [
      'Queue Throughput & Wait Time',
      'Hardware Simplicity & Cost',
      'Customer Experience & Flow'
    ],
    expertVerdict: 'Split Window (Pipelining) separates high-speed ordering from batch food prep, increasing customer service capacity by 2.8x without expensive hardware.',
    recommendedOptionId: 'opt_split_stations',
    rubric: [
      {
        axis: 'Throughput Bottleneck',
        bestOption: 'Split Window',
        tradeoffSummary: 'Decoupling payment taking from food assembly doubles order rate.'
      },
      {
        axis: 'Operational Simplicity',
        bestOption: 'Split Window',
        tradeoffSummary: 'Simple numbered tickets are cheap, zero-hardware, and keep customers nearby.'
      }
    ],
    antiPattern: 'Single Combined Window creates Head-of-Line blocking: when one customer\'s burger takes 4 minutes on the grill, the cashier sits idle and 50 people wait in line.',
    socraticLesson: 'Pipelining & Head-of-Line Blocking: Separating intake (ordering) from fulfillment (cooking) turns a serial bottleneck into a concurrent assembly pipeline.'
  },

  // 2. Metro Rush Hour Schedule
  {
    id: 'subway-schedule',
    title: 'The City Metro Rush Hour Strategy',
    topic: 'everyday',
    difficulty: 'Senior',
    scenario: 'A city subway line is operating at 120% capacity during peak morning rush hour (7:30 AM - 9:00 AM). Platform crowding is dangerous. How should transit dispatchers schedule train arrivals?',
    scaleAndConstraints: {
      scale: '45,000 commuters per hour across 15 stations',
      network: '2 parallel tracks (Northbound and Southbound)',
      constraints: [
        'Platform clearance time under 3 minutes',
        'Maintain 90-second safety headway minimum between trains',
        'Prevent dangerous station platform overcrowding'
      ]
    },
    options: [
      {
        id: 'opt_all_local',
        name: 'High-Frequency All-Stop Local Trains',
        tag: 'Uniform Distribution (Recommended)',
        description: 'Every train runs as a local train stopping at all 15 stations, dispatched at maximum frequency every 2 minutes.',
        corePros: ['Platforms are continuously cleared', 'Equal service for all stations', 'Maximum track capacity utilization'],
        coreCons: ['Slightly longer total journey for end-to-end riders']
      },
      {
        id: 'opt_express_mix',
        name: 'Alternating Express & Local Trains',
        tag: 'Bimodal Transit',
        description: 'Alternate between express trains skipping 8 stations and local trains stopping everywhere.',
        corePros: ['Faster travel time for suburban end stations'],
        coreCons: ['Local stations get skipped and crowd dangerously', 'Express trains get stuck behind local trains on 2-track lines']
      },
      {
        id: 'opt_longer_trains',
        name: 'Infrequent Extra-Long 12-Car Trains',
        tag: 'Batch Processing',
        description: 'Run massive 12-car trains spaced 8 minutes apart to maximize single-train capacity.',
        corePros: ['Fewer train drivers required'],
        coreCons: ['Platforms overflow during the 8-minute gap', 'Dangerous surges during boarding']
      }
    ],
    quickPros: [
      'Frequent small train batches prevent dangerous platform crowding',
      'Uniform 2-minute cadence maximizes track throughput',
      'Zero train blockage on simple 2-track lines'
    ],
    quickCons: [
      'Express trains get stuck behind local trains without passing loops',
      'Infrequent 12-car trains cause platform overcrowding during long gaps',
      'Skipping stations leaves suburban riders stranded'
    ],
    evaluationCriteria: [
      'Platform Clearance & Commuter Safety',
      'Track Capacity Utilization',
      'System Reliability & Schedule Simplicity'
    ],
    expertVerdict: 'High-frequency uniform local trains clear platforms continuously every 2 minutes, preventing surge surges while maximizing 2-track railway capacity.',
    recommendedOptionId: 'opt_all_local',
    rubric: [
      {
        axis: 'Platform Safety & Surge Management',
        bestOption: 'High-Frequency All-Stop',
        tradeoffSummary: 'Frequent small batches prevent dangerous station overcrowding.'
      },
      {
        axis: 'Track Capacity',
        bestOption: 'High-Frequency All-Stop',
        tradeoffSummary: 'On 2 tracks with no overtaking loops, all-stop uniform trains achieve highest passenger throughput.'
      }
    ],
    antiPattern: 'Running express trains on a 2-track railway without passing sidings causes express trains to slam on brakes behind local trains, creating accordion delays.',
    socraticLesson: 'Batch Size vs Cadence: In high-traffic systems, smaller, continuous batches (frequent trains) beat massive, infrequent batches every time.'
  }
];

// ----------------------------------------------------------------------
// 4. ACCESSIBLE 15-LEVEL PROGRESSION MAPS
// ----------------------------------------------------------------------
// Balanced 15-level Candy Crush progression focusing on everyday guesstimates, aptitude, and fun logic!
// Each level carries its own topic; getLevelsForTopic filters this list.
export const GAME_LEVELS: GameLevel[] = [
    { levelNumber: 1, worldNumber: 1, worldName: 'World 1: Everyday Spark', discipline: 'fermi', challengeId: 'nyc-coffee', title: 'Morning Coffee in NYC', shortDesc: 'Estimate daily morning coffee orders in a bustling metropolis', difficultyBadge: 'Warmup', topic: 'everyday' },
    { levelNumber: 2, worldNumber: 1, worldName: 'World 1: Everyday Spark', discipline: 'lateral', challengeId: 'penthouse-elevator', title: 'The 10-Floor Walk', shortDesc: 'Why does a man take the stairs on sunny days but the elevator in rain?', difficultyBadge: 'Warmup', topic: 'riddles' },
    { levelNumber: 3, worldNumber: 1, worldName: 'World 1: Everyday Spark', discipline: 'architecture', challengeId: 'festival-food-truck', title: 'Food Truck Lunch Rush', shortDesc: 'Design an order queue to serve 300 hungry customers per hour', difficultyBadge: 'Standard', topic: 'everyday' },
    { levelNumber: 4, worldNumber: 1, worldName: 'World 1: Everyday Spark', discipline: 'hunter', challengeId: 'everyday_double_discount', title: 'The "100% Free" Sale Trap', shortDesc: 'Catch a deceptive compounding math error in an AI store sale calculation', difficultyBadge: 'Warmup', topic: 'everyday' },
    { levelNumber: 5, worldNumber: 1, worldName: 'World 1: Everyday Spark', discipline: 'memory', challengeId: 'everyday_cafe_tray', title: 'The Morning Cafe Tray', shortDesc: 'Flash-memorize 5 breakfast table items using spatial chunking', difficultyBadge: 'Warmup', topic: 'everyday' },

    { levelNumber: 6, worldNumber: 2, worldName: 'World 2: Mental Agility', discipline: 'fermi', challengeId: 'superbowl-pizza', title: 'Super Bowl Sunday Pizza', shortDesc: 'Estimate national pizza delivery volume on the biggest sports evening', difficultyBadge: 'Standard', topic: 'business' },
    { levelNumber: 7, worldNumber: 2, worldName: 'World 2: Mental Agility', discipline: 'lateral', challengeId: 'desert-package', title: 'The Unopened Package', shortDesc: 'A man found in the desert with an unopened package and no tracks', difficultyBadge: 'Standard', topic: 'riddles' },
    { levelNumber: 8, worldNumber: 2, worldName: 'World 2: Mental Agility', discipline: 'hunter', challengeId: 'travel_train_dublin', title: 'The Direct Train to Dublin', shortDesc: 'Spot an impossible undersea geographic route invented by AI', difficultyBadge: 'Warmup', topic: 'everyday' },
    { levelNumber: 9, worldNumber: 2, worldName: 'World 2: Mental Agility', discipline: 'memory', challengeId: 'travel_airport_gates', title: 'Airport Terminal Gates', shortDesc: 'Map 4 international departure gates using cardinal compass directions', difficultyBadge: 'Standard', topic: 'everyday' },
    { levelNumber: 10, worldNumber: 2, worldName: 'World 2: Mental Agility', discipline: 'fermi', challengeId: 'morning-showers', title: 'City Shower Water Demand', shortDesc: 'Calculate millions of liters used for morning showers from first principles', difficultyBadge: 'Standard', topic: 'everyday' },

    { levelNumber: 11, worldNumber: 3, worldName: 'World 3: Grandmaster Mind', discipline: 'lateral', challengeId: 'antique-coin-date', title: 'The 544 B.C. Gold Coin', shortDesc: 'How did an antique dealer spot an obvious historical forgery in 2 seconds?', difficultyBadge: 'Standard', topic: 'riddles' },
    { levelNumber: 12, worldNumber: 3, worldName: 'World 3: Grandmaster Mind', discipline: 'fermi', challengeId: 'tennis-boeing', title: 'Tennis Balls in a 747', shortDesc: 'The quintessential spatial volume and sphere packing brain teaser', difficultyBadge: 'Hardcore', topic: 'riddles' },
    { levelNumber: 13, worldNumber: 3, worldName: 'World 3: Grandmaster Mind', discipline: 'hunter', challengeId: 'cooking_baking_soda_swap', title: 'The 1-Cup Baking Soda Flaw', shortDesc: 'Catch a disastrous recipe substitution that ruins a cake', difficultyBadge: 'Standard', topic: 'everyday' },
    { levelNumber: 14, worldNumber: 3, worldName: 'World 3: Grandmaster Mind', discipline: 'architecture', challengeId: 'subway-schedule', title: 'Metro Rush Hour Scheduling', shortDesc: 'Balance express skips against platform safety at 45,000 commuters/hr', difficultyBadge: 'Hardcore', topic: 'everyday' },
    { levelNumber: 15, worldNumber: 3, worldName: 'World 3: Grandmaster Mind', discipline: 'fermi', challengeId: 'chicago-pianos', title: 'The Chicago Piano Tuners', shortDesc: 'The classic Enrico Fermi trial that started modern guesstimation', difficultyBadge: 'Boss', topic: 'everyday' }
];

export function getLevelsForTopic(topic: string): GameLevel[] {
  return GAME_LEVELS.filter(level => level.topic === topic);
}

export function getFermiChallenge(idOrIdx?: string | number): FermiChallenge {
  if (typeof idOrIdx === 'number') {
    return FERMI_CHALLENGES[idOrIdx] || FERMI_CHALLENGES[0];
  }
  if (typeof idOrIdx === 'string') {
    const found = FERMI_CHALLENGES.find(c => c.id === idOrIdx);
    if (found) return found;
  }
  return FERMI_CHALLENGES[0];
}

export function getLateralChallenge(idOrIdx?: string | number): LateralChallenge {
  if (typeof idOrIdx === 'number') {
    return LATERAL_CHALLENGES[idOrIdx] || LATERAL_CHALLENGES[0];
  }
  if (typeof idOrIdx === 'string') {
    const found = LATERAL_CHALLENGES.find(c => c.id === idOrIdx);
    if (found) return found;
  }
  return LATERAL_CHALLENGES[0];
}

export function getArchitectureChallenge(idOrIdx?: string | number): ArchitectureChallenge {
  if (typeof idOrIdx === 'number') {
    return ARCHITECTURE_CHALLENGES[idOrIdx] || ARCHITECTURE_CHALLENGES[0];
  }
  if (typeof idOrIdx === 'string') {
    const found = ARCHITECTURE_CHALLENGES.find(c => c.id === idOrIdx);
    if (found) return found;
  }
  return ARCHITECTURE_CHALLENGES[0];
}
