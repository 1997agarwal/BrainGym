export interface FermiChallenge {
  id: string;
  title: string;
  topic: 'tech' | 'space' | 'everyday' | 'riddles' | 'business';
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
  topic: 'tech' | 'space' | 'everyday' | 'riddles' | 'business';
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
  topic: 'tech' | 'space' | 'everyday' | 'riddles' | 'business';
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
  topic: 'tech' | 'space' | 'everyday' | 'riddles' | 'business';
}

// ----------------------------------------------------------------------
// 1. FERMI CHALLENGES (Categorized)
// ----------------------------------------------------------------------
export const FERMI_CHALLENGES: FermiChallenge[] = [
  // TECH & AI
  {
    id: 'gpu-vram-llm',
    title: '70B LLM VRAM Memory Footprint',
    topic: 'tech',
    category: 'Tech & AI',
    difficulty: 'Warmup',
    prompt: 'How many gigabytes of raw GPU VRAM are required just to load and serve an unquantized 70-billion parameter LLM in FP16 precision with 8,000 context window?',
    context: 'Every AI engineer prompts models daily, but how many compute memory from first principles? Each parameter in 16-bit floating point consumes 2 bytes.',
    targetValue: 160,
    unit: 'GB VRAM',
    displayTarget: '~140 GB weights + 20 GB KV cache = ~160 GB VRAM',
    quickChips: [
      'Model parameter count: 70 Billion',
      'Precision: FP16 = 2 bytes per weight',
      'Base model weights: 70B * 2 bytes = 140 GB',
      'KV cache overhead: ~15 to 25 GB at 8k context',
      'Safety headroom & CUDA context: ~10 GB'
    ],
    magnitudeButtons: [32, 80, 140, 160, 320],
    sampleDecomposition: [
      {
        step: '1. Model Weight Storage',
        assumption: '70 Billion parameters in FP16 precision (16 bits = 2 bytes/param).',
        formula: '70,000,000,000 * 2 bytes ≈ 140 GB',
        estimatedValue: '140 GB'
      },
      {
        step: '2. KV Cache for 8k Context',
        assumption: 'Key-Value activation cache scales with layers, heads, and token length: ~20 GB.',
        formula: '2 * n_layers * n_heads * d_head * context_len * bytes_per_elem',
        estimatedValue: '~20 GB'
      },
      {
        step: '3. Total GPU VRAM',
        assumption: 'Total = Weights + Cache ≈ 160 GB (requires 2x 80GB A100/H100 GPUs minimum).',
        formula: '140 GB + 20 GB',
        estimatedValue: '~160 GB VRAM'
      }
    ],
    hints: [
      'Remember: 16 bits = 2 bytes. 8 bits (INT8) = 1 byte.',
      'Serving inference also requires storing Key-Value (KV) attention states for active context tokens.'
    ],
    funFact: 'This is why unquantized 70B models cannot run on consumer GPUs; you need at least two enterprise 80GB H100s or four 48GB A6000s just to fit the weights in memory!',
    socraticLesson: 'The First-Principles Model Rule: GPU VRAM = (Parameters × Bytes per Precision) + KV Cache. When you use AI tools, this physical silicon constraint dictates latency and dollar costs.'
  },
  {
    id: 'ai-datacenter-water',
    title: '100MW AI Data Center Water Cooling',
    topic: 'tech',
    category: 'Tech & AI',
    difficulty: 'Hardcore',
    prompt: 'How many liters of cooling water are consumed weekly to cool a 100-megawatt generative AI data center?',
    context: 'Clusters powering cutting-edge frontier models dissipate continuous megawatts of heat through industrial evaporative cooling towers.',
    targetValue: 30240000,
    unit: 'liters / week',
    displayTarget: '~25,000,000 to 35,000,000 liters / week',
    quickChips: [
      'Continuous power: 100,000 kW',
      'Weekly operating hours: 168 hours',
      'Total weekly energy: 16.8M kWh',
      'Evaporative WUE: ~1.8 L / kWh'
    ],
    magnitudeButtons: [1000000, 10000000, 30000000, 100000000],
    sampleDecomposition: [
      {
        step: '1. Total Weekly Megawatt Hours',
        assumption: '100 MW continuous load * 168 hours in a week = 16,800 MWh = 16,800,000 kWh.',
        formula: '100,000 kW * 168 hrs',
        estimatedValue: '16,800,000 kWh'
      },
      {
        step: '2. Water Usage Effectiveness (WUE)',
        assumption: 'Standard evaporative cooling towers consume ~1.8 liters of water per kWh dissipated.',
        formula: '16.8M kWh * 1.8 L/kWh',
        estimatedValue: '30,240,000 liters'
      }
    ],
    hints: [
      'Convert 100 MW to kWh across all 168 hours of the week.',
      'Evaporative cooling uses roughly 1.5 to 2.2 liters of potable water per kWh.'
    ],
    funFact: '30 million liters a week equals the daily drinking water requirement of 15 million human beings!',
    socraticLesson: 'Thermodynamic Reality: Every prompt processed burns electricity that converts directly into heat. Silicon cooling is fundamentally a fluid dynamics and water problem.'
  },
  {
    id: 'fiber-optics-latency',
    title: 'Global Fiber Round-Trip Speed of Light',
    topic: 'tech',
    category: 'Tech & AI',
    difficulty: 'Standard',
    prompt: 'What is the theoretical minimum round-trip physical latency (in milliseconds) for a packet sent through submarine glass fiber cables between Tokyo and London (~10,000 km)?',
    context: 'The speed of light in vacuum is ~300,000 km/s, but glass optical fiber has a refractive index of ~1.5 (slowing light down to ~200,000 km/s).',
    targetValue: 100,
    unit: 'milliseconds',
    displayTarget: '~100 ms minimum physical speed-of-light propagation round-trip',
    quickChips: [
      'One-way straight-line distance: ~10,000 km',
      'Round-trip optical distance: ~20,000 km',
      'Speed of light in glass: ~200,000 km/s',
      'Switching & amplifier delay: ~15 ms'
    ],
    magnitudeButtons: [20, 50, 100, 200, 500],
    sampleDecomposition: [
      {
        step: '1. Light Speed in Silica Glass Fiber',
        assumption: 'Refractive index of glass n ≈ 1.47. Light travels at c/n ≈ 300,000 / 1.47 ≈ 204,000 km/s.',
        formula: 'Speed = 204,000 km/s',
        estimatedValue: '~200,000 km/s'
      },
      {
        step: '2. Round-Trip Distance',
        assumption: 'Tokyo to London one-way route is ~10,000 km; round-trip is 20,000 km.',
        formula: 'D = 20,000 km',
        estimatedValue: '20,000 km'
      },
      {
        step: '3. Propagation Time',
        assumption: 'Time = 20,000 km / 200,000 km/s = 0.100 seconds = 100 ms.',
        formula: '20,000 / 200,000 * 1000',
        estimatedValue: '100 milliseconds'
      }
    ],
    hints: [
      'Light travels slower in glass fiber than in vacuum (by a factor of ~1.5).',
      'Remember to calculate round-trip (there and back).'
    ],
    funFact: 'No software optimization or AI can ever beat the speed of light in glass. 100ms is the unyielding physical lower bound between Tokyo and London!',
    socraticLesson: 'Special Relativity in Computing: Network latency is constrained by physics. Even with perfect zero-overhead code, physical propagation across Earth cannot be bypassed.'
  },

  // SCI-FI & SPACE
  {
    id: 'jwst-data-beam',
    title: 'James Webb Space Telescope Daily Data',
    topic: 'space',
    category: 'Sci-Fi & Space',
    difficulty: 'Standard',
    prompt: 'How many gigabytes of raw science and calibration data does the James Webb Space Telescope beam down to Earth daily from the L2 Lagrange point (1.5 million km away)?',
    context: 'JWST operates continuously at near-absolute-zero temperatures, transmitting infrared imagery to NASA\'s Deep Space Network.',
    targetValue: 60,
    unit: 'GB / day',
    displayTarget: '~55 to 65 GB per day',
    quickChips: [
      'Solid-state recorder capacity: 68 GB',
      'Daily DSN contact windows: Two 4-hour passes',
      'Ka-band downlink rate: ~28 Mbps',
      'Raw scientific detectors: 4 instruments'
    ],
    magnitudeButtons: [10, 30, 60, 200, 1000],
    sampleDecomposition: [
      {
        step: '1. Onboard SSD Storage Buffer',
        assumption: 'JWST uses a radiation-hardened 68 GB solid-state recorder (SSR).',
        formula: 'SSR = 68 GB',
        estimatedValue: '68 GB max buffer'
      },
      {
        step: '2. Daily Downlink Window',
        assumption: 'NASA contacts JWST in two 4-hour contact sessions daily over high-frequency Ka-band at 28 Mbps.',
        formula: '28 Mbps * 8 hrs * 3600s / 8 ≈ 60.4 GB',
        estimatedValue: '~60 GB / day'
      }
    ],
    hints: [
      'Deep space solid-state memory must be radiation-hardened, making it much smaller than consumer SSDs.',
      'Transmission occurs during scheduled Deep Space Network antenna contact passes.'
    ],
    funFact: 'Despite taking the most magnificent images of the ancient universe, JWST generates only ~60GB a day—small enough to fit on a cheap USB flash drive!',
    socraticLesson: 'Space Engineering Tradeoff: High-resolution detectors are constrained by radio bandwidth across 1.5 million kilometers of vacuum.'
  },

  // URBAN & EVERYDAY
  {
    id: 'tokyo-morning-coffee',
    title: 'Tokyo Monday Morning Coffee Rush',
    topic: 'everyday',
    category: 'Urban & Everyday',
    difficulty: 'Warmup',
    prompt: 'How many cups of coffee are consumed in Greater Tokyo between 6:00 AM and 10:00 AM on a Monday?',
    context: 'Greater Tokyo is the most populous metropolitan area on Earth, with 37 million residents and millions of daily commuters.',
    targetValue: 18000000,
    unit: 'cups of coffee',
    displayTarget: '~15,000,000 to 20,000,000 cups',
    quickChips: [
      'Greater Tokyo pop: ~37.4M',
      'Working demographic: ~60%',
      'Coffee drinkers ratio: ~70%',
      'Morning commute intake: ~1.15 cups'
    ],
    magnitudeButtons: [1000000, 5000000, 10000000, 18000000, 50000000],
    sampleDecomposition: [
      {
        step: '1. Greater Tokyo Population',
        assumption: 'Greater Tokyo metropolitan area has roughly 37.4 million residents.',
        formula: 'Pop = 37,400,000',
        estimatedValue: '37,400,000 residents'
      },
      {
        step: '2. Working-Age Demographic',
        assumption: 'Roughly 60% are working age / active commuters.',
        formula: 'Active = 37.4M * 0.60',
        estimatedValue: '22,440,000 commuters'
      },
      {
        step: '3. Coffee Drinkers',
        assumption: '~70% drink coffee in morning.',
        formula: '22.44M * 0.70',
        estimatedValue: '15,700,000 drinkers'
      },
      {
        step: '4. Cups in Rush Hours',
        assumption: '15.7M * 1.15 cups ≈ 18,000,000 cups.',
        formula: '15.7M * 1.15',
        estimatedValue: '~18,000,000 cups'
      }
    ],
    hints: ['Consider working commuters and Japan\'s ubiquitous hot beverage vending machines.'],
    funFact: 'Tokyo alone has over 500,000 automated beverage vending machines dispensing warm canned coffee 24/7.',
    socraticLesson: 'Base Rate Decomposition: When estimating massive human phenomena, multiply Base Population × Eligible Ratio × Activity Frequency.'
  },
  {
    id: 'chicago-pianos',
    title: 'The Chicago Piano Tuners',
    topic: 'everyday',
    category: 'Urban & Everyday',
    difficulty: 'Standard',
    prompt: 'How many piano tuners are currently employed in the city of Chicago?',
    context: 'The canonical Fermi problem posed by physicist Enrico Fermi at the University of Chicago.',
    targetValue: 125,
    unit: 'piano tuners',
    displayTarget: '~100 - 150 piano tuners',
    quickChips: [
      'Population: ~2.7M residents',
      'Household size: ~2.5 people/home',
      'Piano ownership density: ~2%',
      'Tuning cycle: ~0.8 times per year',
      'Tuner capacity: ~500 tunings / year'
    ],
    magnitudeButtons: [10, 50, 100, 150, 500, 1000],
    sampleDecomposition: [
      {
        step: '1. Population & Homes',
        assumption: '2.7M people / 2.5 per household = ~1,080,000 homes.',
        formula: '2.7M / 2.5',
        estimatedValue: '1.08M homes'
      },
      {
        step: '2. Pianos in City',
        assumption: '2% own a piano = 21,600 pianos.',
        formula: '1.08M * 0.02',
        estimatedValue: '21,600 pianos'
      },
      {
        step: '3. Tunings per Year',
        assumption: 'Tuned once every ~15 months = ~17,280 tunings/yr.',
        formula: '21,600 * 0.8',
        estimatedValue: '17,280 tunings'
      },
      {
        step: '4. Tuners Needed',
        assumption: '1 tuner does 500 pianos/yr = ~35-125 tuners.',
        formula: '17,280 / 500',
        estimatedValue: '~100-125 tuners'
      }
    ],
    hints: ['Think in households rather than individuals.'],
    funFact: 'When Fermi tested his students, their estimate matched the exact number listed in the Chicago Yellow Pages (~83)!',
    socraticLesson: 'The Law of Offsetting Errors: In multi-step Fermi estimations, errors of slight overestimation in one factor naturally cancel out slight underestimations in another.'
  },

  // BUSINESS & STRATEGY
  {
    id: 'startup-burn-rate',
    title: 'Series-A AI Startup Cloud Compute Burn',
    topic: 'business',
    category: 'Business & Strategy',
    difficulty: 'Standard',
    prompt: 'How much money does a 30-person Series-A AI startup spend monthly on GPU cloud compute to support 250,000 daily active chat users?',
    context: 'In the GenAI era, cloud compute has replaced headcount as the #1 operational expenditure for AI products.',
    targetValue: 120000,
    unit: 'dollars / month',
    displayTarget: '~$100,000 to $140,000 / month',
    quickChips: [
      '250k DAU sending ~12 queries/day = 3M queries/day',
      'Average tokens per query: ~800 tokens',
      'Total daily tokens: ~2.4 Billion tokens',
      'Blended token cost: ~$1.60 per Million tokens',
      'Monthly token bill: 2.4B * 30 days * $1.60/M ≈ $115,000'
    ],
    magnitudeButtons: [10000, 50000, 120000, 500000, 2000000],
    sampleDecomposition: [
      {
        step: '1. Daily Query Volume',
        assumption: '250,000 DAU * 10 queries/day = 2,500,000 daily queries.',
        formula: '250k * 10',
        estimatedValue: '2.5M queries'
      },
      {
        step: '2. Monthly Token Volume',
        assumption: '2.5M queries * 800 tokens * 30 days = 60 Billion tokens/month.',
        formula: '2.5M * 800 * 30',
        estimatedValue: '60B tokens'
      },
      {
        step: '3. Total Monthly Compute Bill',
        assumption: 'Blended cost for fine-tuned open weights: ~$2 per million tokens = ~$120,000/mo.',
        formula: '60B / 1M * $2.00',
        estimatedValue: '$120,000 / month'
      }
    ],
    hints: ['Calculate total tokens processed per day, then multiply across 30 days.'],
    funFact: 'Many Y Combinator AI startups spend over 65% of their total venture capital funding strictly on cloud GPU invoices!',
    socraticLesson: 'Unit Economics Discipline: A startup with 250,000 free users can go bankrupt in 90 days if inference cost per user exceeds lifetime subscription revenue.'
  }
];

// ----------------------------------------------------------------------
// 2. LATERAL CHALLENGES (Categorized)
// ----------------------------------------------------------------------
export const LATERAL_CHALLENGES: LateralChallenge[] = [
  // TECH & AI
  {
    id: 'clock-rollback-deadlock',
    title: 'The Ghost in the Deadlock',
    topic: 'tech',
    difficulty: 'Standard',
    scenario: 'A distributed database cluster operated flawlessly for six months at 20,000 queries per second. At exactly 2:00 AM on a quiet Sunday with near-zero user traffic, every node in the cluster froze simultaneously in a deadlock with 0% CPU utilization. What happened?',
    solution: 'Daylight Saving Time ended at 2:00 AM, causing the system clock to roll backward to 1:00 AM. Transactions with timestamps in the "future" blocked all new incoming transactions, causing a cluster-wide logical freeze while waiting for real time to catch up.',
    coreInsight: 'Daylight Saving Time rolled the server system clocks backward by one hour, causing timestamp-ordered distributed locks to block.',
    quickQuestions: [
      '⏰ Did the local system clocks roll backward?',
      '❄️ Was Daylight Saving Time (DST) the cause?',
      '👾 Was this caused by a software virus or hacker?',
      '🔌 Did a physical hardware power failure occur?',
      '📊 Did sudden traffic spike overload the servers?'
    ],
    hints: [
      'Notice the exact time (2:00 AM on Sunday) and why that specific moment is globally unique in calendar systems.',
      'The servers were waiting for something to catch up.',
      'Physical wall-clock time was altered.'
    ],
    canonicalQuestions: [
      { keywords: ['clock', 'time', 'daylight', 'dst', 'rollback'], answer: 'YES', explanation: 'Daylight Saving Time rolled the system clocks back by 1 hour.' },
      { keywords: ['hack', 'cyber', 'virus', 'ddos'], answer: 'NO', explanation: 'No cyber attack or malware was involved.' },
      { keywords: ['power', 'electricity', 'cable'], answer: 'NO', explanation: 'Hardware and power infrastructure were 100% operational.' }
    ],
    socraticLesson: 'Monotonic Clocks over Wall Clocks: In distributed systems, never use wall-clock time (`gettimeofday`) for locks or ordering. Always use monotonic clocks (`clock_gettime(CLOCK_MONOTONIC)`) to prevent time-travel deadlocks.'
  },
  {
    id: 'zero-byte-leak',
    title: 'The 0-Byte Payload Crash',
    topic: 'tech',
    difficulty: 'Warmup',
    scenario: 'A high-performance web service handled gigabytes of user uploads with zero memory issues. Yet, whenever an automated monitoring bot sent an empty 0-byte health check ping, the server leaked memory and eventually crashed with an Out-of-Memory (OOM) error. Why?',
    solution: 'The socket reading loop pre-allocated a 64KB buffer chunk whenever a client connected. When receiving 0 bytes (EOF), the connection closed immediately, but the cleanup handler only deallocated buffers if at least 1 byte was read, leaking 64KB on every single empty ping.',
    coreInsight: 'Pre-allocated socket read buffers were never freed on 0-byte EOF disconnects because cleanup was tied to packet processing.',
    quickQuestions: [
      '💾 Was memory pre-allocated before receiving the packet?',
      '🚪 Did the 0-byte ping trigger an immediate socket close without cleanup?',
      '🦠 Did the monitoring bot send a malicious payload?',
      '🌐 Was network bandwidth overwhelmed?'
    ],
    hints: [
      'Consider what happens inside low-level network socket read loops when EOF (0 bytes) is received.',
      'The allocation happened before checking if any data was present.'
    ],
    canonicalQuestions: [
      { keywords: ['buffer', 'allocate', 'cleanup', 'eof', 'socket'], answer: 'YES', explanation: 'The socket buffer was allocated but never freed when 0 bytes were read.' },
      { keywords: ['malware', 'hack', 'exploit'], answer: 'NO', explanation: 'It was a standard harmless health check ping.' }
    ],
    socraticLesson: 'RAII & Resource Cleanup: Always ensure resource cleanup handlers execute on all error and edge branches (especially EOF and 0-byte inputs), not just happy paths.'
  },

  // SCI-FI & SPACE
  {
    id: 'silent-spacesuit',
    title: 'The Silent Spacesuit',
    topic: 'space',
    difficulty: 'Standard',
    scenario: 'An astronaut embarked on a spacewalk outside the orbital station. His suit had full oxygen pressure, the valves were functional, and there were no tears or punctures. Within two minutes, he began gasping and collapsed into unconsciousness. How?',
    solution: 'The chemical lithium hydroxide (LiOH) carbon dioxide scrubber canister was missing or installed backwards. While oxygen flowed into the helmet, his own exhaled carbon dioxide was never filtered, causing rapid CO2 poisoning (hypercapnia) from re-breathing his own breath.',
    coreInsight: 'The CO2 scrubber was inactive, so he suffocated on his own exhaled carbon dioxide despite having plenty of oxygen.',
    quickQuestions: [
      '💨 Did his own exhaled carbon dioxide poison him?',
      '🧪 Was the CO2 chemical scrubber malfunctioning or missing?',
      '🩸 Was he poisoned by an external chemical contaminant?',
      '🥶 Did extreme space freezing temperatures cause it?'
    ],
    hints: [
      'Humans don\'t just need oxygen to survive; we also must remove what we exhale.',
      'Think about what happens in a closed-loop breathing circuit.'
    ],
    canonicalQuestions: [
      { keywords: ['carbon dioxide', 'co2', 'scrubber', 'exhale', 'breath'], answer: 'YES', explanation: 'His own exhaled CO2 accumulated because the scrubber was inactive.' },
      { keywords: ['leak', 'puncture', 'hole'], answer: 'NO', explanation: 'The suit was airtight with zero leaks.' }
    ],
    socraticLesson: 'Closed-Loop Systems Thinking: In life support and server queues alike, an accumulation of toxic byproduct (exhaust / unhandled exceptions) is just as deadly as running out of primary inputs.'
  },

  // MIND MYSTERIES & RIDDLES
  {
    id: 'desert-package',
    title: 'The Desert Package',
    topic: 'riddles',
    difficulty: 'Standard',
    scenario: 'A man is found dead lying facedown in the middle of a vast desert clutching an unopened package. There are no tire tracks, footprints, or other humans within 50 miles. How did he die?',
    solution: 'The man jumped from an airplane whose engines failed. The unopened package in his hands was his parachute, which failed to deploy, leading to a fatal impact.',
    coreInsight: 'The unopened package was a malfunctioning parachute, and he arrived via free-fall from the sky.',
    quickQuestions: [
      '✈️ Did he jump or fall from an aircraft in the sky?',
      '🪂 Was the unopened package in his hands a parachute?',
      '☠️ Was he the victim of a homicide or poisoning?',
      '🏜️ Did he walk across the desert ground while alive?'
    ],
    hints: [
      'Pay attention to how he arrived in the middle of the desert with zero ground tracks.',
      'The package in his hands was intended to save his life.'
    ],
    canonicalQuestions: [
      { keywords: ['plane', 'airplane', 'aircraft', 'fall', 'sky'], answer: 'YES', explanation: 'He fell from an aircraft high above.' },
      { keywords: ['parachute', 'chute', 'pack'], answer: 'YES', explanation: 'The package was a parachute that failed to open.' }
    ],
    socraticLesson: 'Boundary Assumption Shattering: When ground evidence contradicts reality, look in three dimensions (above and below).'
  },
  {
    id: 'penthouse-elevator',
    title: 'The 10-Floor Walk',
    topic: 'riddles',
    difficulty: 'Warmup',
    scenario: 'A man lives on the 30th floor of a luxury high-rise. Every morning, he takes the elevator all the way down. In the evening, on sunny days he takes the elevator to the 20th floor and walks the remaining 10 flights. On rainy days, he rides directly to the 30th floor. Why?',
    solution: 'The man is of short physical stature (dwarfism). He can only physically reach up to the button for the 20th floor. On rainy days, he uses his umbrella to push the 30th-floor button.',
    coreInsight: 'His physical height prevents him from reaching higher elevator buttons unless he has an umbrella.',
    quickQuestions: [
      '📏 Is the man of short physical stature (dwarfism)?',
      '☂️ Does an umbrella allow him to physically reach the 30th-floor button?',
      '👥 Does he ask other passengers for help when present?'
    ],
    hints: [
      'Notice the difference between a rainy day (carrying an umbrella) vs a sunny day.',
      'He does not walk 10 flights for exercise.'
    ],
    canonicalQuestions: [
      { keywords: ['height', 'short', 'dwarf', 'reach'], answer: 'YES', explanation: 'He cannot reach the button for the 30th floor.' },
      { keywords: ['umbrella', 'stick', 'rain'], answer: 'YES', explanation: 'His umbrella extends his physical reach.' }
    ],
    socraticLesson: 'Physical Constraint Mapping: The simplest human physical constraints often explain seemingly illogical behavioral patterns.'
  },

  // BUSINESS & STRATEGY
  {
    id: 'free-product-pricing',
    title: 'The Profitable Free Store',
    topic: 'business',
    difficulty: 'Standard',
    scenario: 'An entrepreneur opened an electronics store where every product on the shelves was given away completely free. There were no hidden fees, no subscriptions, and no customer advertising. Yet, the business was extraordinarily profitable in its first quarter. How?',
    solution: 'It was an electronics recycling and precious metal reclamation business. Customers brought in their old devices for "free disposal", and the entrepreneur extracted gold, copper, and rare-earth metals from the circuit boards, selling them to smelters at high profit.',
    coreInsight: 'The free products given away were obsolete donor hardware; the real revenue came from extracting precious metals from customer disposal.',
    quickQuestions: [
      '♻️ Was the primary business extracting precious metals from recycled electronics?',
      '💰 Did revenue come from third-party recyclers or smelters rather than customers?',
      '🕵️ Was this a financial fraud or money laundering front?'
    ],
    hints: ['Who is the real customer? If the consumer is not paying, what value is being acquired?'],
    canonicalQuestions: [
      { keywords: ['recycle', 'gold', 'metal', 'scrap', 'component'], answer: 'YES', explanation: 'Profit came from extracting precious metals from recycled boards.' }
    ],
    socraticLesson: 'Two-Sided Marketplace Dynamics: When a product is free, look at the supply chain. Acquiring raw inventory at zero cost unlocks massive downstream margins.'
  }
];

// ----------------------------------------------------------------------
// 3. ARCHITECTURE SHOWDOWNS (Categorized)
// ----------------------------------------------------------------------
export const ARCHITECTURE_CHALLENGES: ArchitectureChallenge[] = [
  // TECH & AI
  {
    id: 'cache-stampede-social',
    title: 'Viral Breaking News: Cache Stampede Guard',
    topic: 'tech',
    difficulty: 'Senior',
    scenario: 'A major news event causes 500,000 requests per second to hit your caching layer for a single breaking news article. The Redis cache key expires. How do you prevent half a million concurrent requests from hammering your database and crashing the site?',
    scaleAndConstraints: {
      scale: '500,000 requests per second targeting a single database record.',
      network: 'Multi-AZ Redis cluster with 5ms round-trip latency.',
      constraints: [
        'Database can only sustain a maximum of 2,000 read QPS before locking.',
        'Stale news is unacceptable beyond 10 seconds of an editorial update.',
        'Must protect against thundering herd / cache stampede catastrophe.'
      ]
    },
    options: [
      {
        id: 'opt-mutex',
        name: 'Distributed Mutex / Lock with Stale Fallback',
        tag: 'Lock & Serve Stale',
        description: 'First request acquires a 2-second distributed lock to recompute and populate cache; all other 499,999 requests immediately receive the stale cached copy while the lock is held.',
        corePros: ['Database receives exactly 1 recompute query instead of 500,000.', 'Clients get immediate sub-10ms response from stale cache.'],
        coreCons: ['Requires robust distributed lock lease management to avoid deadlock if worker dies.']
      },
      {
        id: 'opt-probabilistic',
        name: 'Probabilistic Early Expiration (XFetch Algorithm)',
        tag: 'Algorithmic Pre-fetch',
        description: 'Clients calculate an exponential probability of recomputing the cache *before* it officially expires based on compute time and remaining TTL.',
        corePros: ['Key never officially expires; refreshed in background seamlessly.', 'Zero lock contention or distributed mutex overhead.'],
        coreCons: ['Statistically possible for multiple workers to trigger pre-fetch if probability window spikes.']
      }
    ],
    quickPros: [
      '🛡️ Exactly 1 query hits the database during cache miss',
      '⚡ Stale cache fallback delivers instant sub-10ms response',
      '🔄 Probabilistic background recompute avoids sudden hard expiration'
    ],
    quickCons: [
      '🔒 Distributed mutex lease timeout management complexity',
      '⏱️ Users may see slightly stale breaking news for up to 2 seconds'
    ],
    evaluationCriteria: ['Thundering Herd Protection', 'Database QPS Cap Adherence', 'P99 Latency Invariance', 'Simplicity'],
    expertVerdict: 'The industry gold standard (used by Facebook, Cloudflare) is Probabilistic Early Expiration (XFetch) paired with a stale-while-revalidate fallback. As TTL nears zero, a single worker proactively refreshes the cache in the background while all other users continue reading the cached version.',
    antiPattern: 'Letting cache keys expire hard without a mutex or stale fallback, causing 500,000 concurrent database queries that instantly crush connection pools.',
    socraticLesson: 'The Stampede Axiom: Never allow a cache miss to trigger unbounded downstream computation. A single worker must recompute while all others read stale data.'
  },
  {
    id: 'ride-hailing-3g',
    title: 'Intermittent 3G Fleet Telemetry: MQTT vs WebSockets vs REST',
    topic: 'tech',
    difficulty: 'Senior',
    scenario: 'You are architecting the driver GPS tracking and dispatch engine for 50,000 concurrent vehicles across emerging markets with 25% packet loss on 3G cellular roaming.',
    scaleAndConstraints: {
      scale: '50,000 active vehicles reporting GPS coordinates every 3 seconds.',
      network: '25% packet loss, frequent cell tower handoffs, high mobile data plan costs.',
      constraints: [
        'Dispatch ride offers must arrive in < 800ms when connected.',
        'Battery drain and cellular byte overhead must be strictly minimized.',
        'Must buffer offline pings in local SQLite ring buffer without thundering herd.'
      ]
    },
    options: [
      {
        id: 'opt-mqtt',
        name: 'MQTT with Asymmetric QoS (QoS 0 for GPS, QoS 1 for Dispatch)',
        tag: 'IoT Industry Standard',
        description: 'Tiny 2-byte header; drops stale GPS packets during tunnel deadzones (QoS 0) while guaranteeing ride dispatch delivery (QoS 1).',
        corePros: ['Extremely low mobile data consumption.', 'Built-in Last Will and Testament (LWT) for disconnected drivers.'],
        coreCons: ['Requires running stateful clustered MQTT brokers (EMQX/VerneMQ).']
      },
      {
        id: 'opt-websocket',
        name: 'Persistent Binary WebSockets with Protobuf',
        tag: 'Bi-directional Stream',
        description: 'Single long-lived TCP socket streaming compact binary frames.',
        corePros: ['Low message overhead.', 'Immediate server-to-driver push.'],
        coreCons: ['Frequent connection drops trigger constant SSL renegotiations.']
      }
    ],
    quickPros: [
      '⚡ 2-byte binary header saves cellular driver bills',
      '📡 QoS 0 discards stale tunnel coordinates cleanly',
      '💾 Local SQLite ring buffer drains with jitter on reconnect'
    ],
    quickCons: [
      '🏢 Requires clustered broker infrastructure maintenance',
      '⚡ Connection storm risk when thousands exit highway tunnels together'
    ],
    evaluationCriteria: ['Bandwidth Efficiency', 'Connection Storm Resilience', 'Dispatch Latency', 'Battery Impact'],
    expertVerdict: 'MQTT with QoS 0 for transient location updates + QoS 1 for transactional ride offers is the battle-tested standard across Uber, Grab, and Didi.',
    antiPattern: 'Using REST HTTP polling over cellular networks, generating megabytes of HTTP header waste and draining driver batteries within two hours.',
    socraticLesson: 'Network Framing Efficiency: Over unmetered fiber, 500-byte HTTP headers don\'t matter; over cellular IoT, 2-byte binary framing saves gigabytes and battery life.'
  },

  // BUSINESS & STRATEGY
  {
    id: 'fintech-ledger',
    title: 'Core Ledger at Scale: Event Sourcing vs Distributed ACID SQL',
    topic: 'business',
    difficulty: 'Principal',
    scenario: 'You are architecting the immutable balance and transaction ledger for a neo-bank processing $500M in daily payments with zero tolerance for balance discrepancies or lost updates.',
    scaleAndConstraints: {
      scale: '25,000 transactions per second peak, 100M total customer accounts.',
      network: 'Multi-region active-active deployment.',
      constraints: [
        'Strict double-entry bookkeeping: every debit must equal credit.',
        'Strict serializability: balances can never go below credit limits.',
        'Complete regulatory auditability: reconstruct balance at any microsecond in history.'
      ]
    },
    options: [
      {
        id: 'opt-event-sourcing',
        name: 'Event Sourcing + LMAX Disruptor In-Memory Journal',
        tag: 'Immutable Ledger Standard',
        description: 'Balances are never updated in place. Every transaction is appended to an immutable journal; accounts are sharded across single-threaded memory partitions.',
        corePros: ['100k+ TPS throughput with zero database row locking.', 'Native point-in-time forensic audit replay.'],
        coreCons: ['Read projections have slight eventual consistency catchup lag.']
      },
      {
        id: 'opt-relational',
        name: 'Distributed SQL (Spanner/Cockroach) Row Locks',
        tag: 'ACID Strong Consistency',
        description: 'Balances stored in relational tables with SELECT FOR UPDATE transactions.',
        corePros: ['Immediate consistency on read queries.', 'Standard SQL constraints.'],
        coreCons: ['Catastrophic row-lock queuing on hot merchant accounts (e.g. Amazon, Uber).']
      }
    ],
    quickPros: [
      '📜 Complete mathematical immutability via append-only journal postings',
      '⚡ 100k+ TPS throughput by sharding accounts to single-threaded memory queues',
      '🕰️ Native point-in-time audit replay across any microsecond in ledger history'
    ],
    quickCons: [
      '📊 Read model query projections experience slight eventual consistency catch-up',
      '🔄 Requires strict event schema versioning and upcaster management for mutations'
    ],
    evaluationCriteria: ['Audit Compliance', 'Hot-Account Contention', 'Disaster Recovery', 'Throughput'],
    expertVerdict: 'Modern financial infrastructure (Stripe, LMAX, Nubank) relies on Event Sourcing. Immutable ledger postings eliminate row-locking contention entirely.',
    antiPattern: 'Executing `UPDATE accounts SET balance = balance - 10 WHERE id = ?` in place without an immutable double-entry journal.',
    socraticLesson: 'Accounting Principles in Software: True ledgers never erase or overwrite numbers; they only record append-only compensating entries.'
  }
];

// ----------------------------------------------------------------------
// 4. DYNAMIC LEVEL MAPS PER TOPIC
// ----------------------------------------------------------------------
export function getLevelsForTopic(topic: string): GameLevel[] {
  // Normalize topic
  const t = (topic || 'tech').toLowerCase();

  if (t.includes('tech') || t === 'tech') {
    return [
      { levelNumber: 1, worldNumber: 1, worldName: 'World 1: Silicon Foundations', discipline: 'fermi', challengeId: 'gpu-vram-llm', title: '70B LLM VRAM Footprint', shortDesc: 'First-principles memory calculation for loading LLM weights and KV cache', difficultyBadge: 'Warmup', topic: 'tech' },
      { levelNumber: 2, worldNumber: 1, worldName: 'World 1: Silicon Foundations', discipline: 'lateral', challengeId: 'zero-byte-leak', title: 'The 0-Byte Payload Crash', shortDesc: 'Why an empty health check ping caused server Out-of-Memory crashes', difficultyBadge: 'Warmup', topic: 'tech' },
      { levelNumber: 3, worldNumber: 1, worldName: 'World 1: Silicon Foundations', discipline: 'architecture', challengeId: 'cache-stampede-social', title: 'Breaking News Cache Stampede', shortDesc: 'Protecting databases from 500k QPS thundering herds during cache misses', difficultyBadge: 'Standard', topic: 'tech' },
      { levelNumber: 4, worldNumber: 1, worldName: 'World 1: Silicon Foundations', discipline: 'hunter', challengeId: 'tech_s3_atomic_rename', title: 'The Ghost Transaction Parameter', shortDesc: 'Audit an AI cloud script with a fake atomic rename parameter', difficultyBadge: 'Standard', topic: 'tech' },
      { levelNumber: 5, worldNumber: 1, worldName: 'World 1: Silicon Foundations', discipline: 'lateral', challengeId: 'clock-rollback-deadlock', title: 'The Ghost in the Deadlock', shortDesc: 'A distributed database freezes at 2:00 AM on Sunday with 0% CPU', difficultyBadge: 'Standard', topic: 'tech' },

      { levelNumber: 6, worldNumber: 2, worldName: 'World 2: Distributed Concurrency', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Fleet Telemetry under 3G', shortDesc: 'Design bidirectional vehicle telemetry across 25% packet loss networks', difficultyBadge: 'Standard', topic: 'tech' },
      { levelNumber: 7, worldNumber: 2, worldName: 'World 2: Distributed Concurrency', discipline: 'fermi', challengeId: 'ai-datacenter-water', title: 'AI Data Center Water Load', shortDesc: 'Weekly cooling thermodynamics for a 100MW training cluster', difficultyBadge: 'Hardcore', topic: 'tech' },
      { levelNumber: 8, worldNumber: 2, worldName: 'World 2: Distributed Concurrency', discipline: 'memory', challengeId: 'tech_topology_matrix', title: 'The Outage Topology Map', shortDesc: 'Flash-memorize microservices dependency grid under partition stress', difficultyBadge: 'Standard', topic: 'tech' },
      { levelNumber: 9, worldNumber: 2, worldName: 'World 2: Distributed Concurrency', discipline: 'architecture', challengeId: 'cache-stampede-social', title: 'Probabilistic Expiration', shortDesc: 'Evaluate the XFetch algorithm against distributed mutex locks', difficultyBadge: 'Hardcore', topic: 'tech' },
      { levelNumber: 10, worldNumber: 2, worldName: 'World 2: Distributed Concurrency', discipline: 'lateral', challengeId: 'clock-rollback-deadlock', title: 'Monotonic Time Paradox', shortDesc: 'Solve the lock lease starvation caused by calendar clock adjustments', difficultyBadge: 'Boss', topic: 'tech' },

      { levelNumber: 11, worldNumber: 3, worldName: 'World 3: Hyperscale Architecture', discipline: 'hunter', challengeId: 'tech_python_mutable_cache', title: 'The Leaking Memoization Decorator', shortDesc: 'Catch mutable default parameter bug in AI-generated Python', difficultyBadge: 'Standard', topic: 'tech' },
      { levelNumber: 12, worldNumber: 3, worldName: 'World 3: Hyperscale Architecture', discipline: 'fermi', challengeId: 'gpu-vram-llm', title: 'Inference Context Scaling', shortDesc: 'Calculate KV cache expansion for 128k context windows', difficultyBadge: 'Hardcore', topic: 'tech' },
      { levelNumber: 13, worldNumber: 3, worldName: 'World 3: Hyperscale Architecture', discipline: 'memory', challengeId: 'tech_canary_sequence', title: 'The Canary Deployment Pipeline', shortDesc: 'Reconstruct zero-downtime deployment sequence from working memory', difficultyBadge: 'Hardcore', topic: 'tech' },
      { levelNumber: 14, worldNumber: 3, worldName: 'World 3: Hyperscale Architecture', discipline: 'architecture', challengeId: 'cache-stampede-social', title: 'Multi-Region Cache Coherency', shortDesc: 'Defend distributed cache invalidation across 3 cloud regions', difficultyBadge: 'Hardcore', topic: 'tech' },
      { levelNumber: 15, worldNumber: 3, worldName: 'World 3: Hyperscale Architecture', discipline: 'lateral', challengeId: 'clock-rollback-deadlock', title: 'The Grandmaster Silicon Trial', shortDesc: 'The ultimate distributed systems first-principles resistance challenge', difficultyBadge: 'Boss', topic: 'tech' }
    ];
  }

  if (t.includes('space') || t === 'space') {
    return [
      { levelNumber: 1, worldNumber: 1, worldName: 'World 1: Low Earth Orbit', discipline: 'fermi', challengeId: 'jwst-data-beam', title: 'JWST Daily Downlink', shortDesc: 'Data transmission rates from the L2 Lagrange point to Earth', difficultyBadge: 'Warmup', topic: 'space' },
      { levelNumber: 2, worldNumber: 1, worldName: 'World 1: Low Earth Orbit', discipline: 'lateral', challengeId: 'silent-spacesuit', title: 'The Silent Spacesuit', shortDesc: 'An astronaut suffocates in an airtight suit full of oxygen', difficultyBadge: 'Warmup', topic: 'space' },
      { levelNumber: 3, worldNumber: 1, worldName: 'World 1: Low Earth Orbit', discipline: 'fermi', challengeId: 'fiber-optics-latency', title: 'Orbital Speed of Light', shortDesc: 'Calculate radio propagation delays from satellites to ground stations', difficultyBadge: 'Standard', topic: 'space' },
      { levelNumber: 4, worldNumber: 1, worldName: 'World 1: Low Earth Orbit', discipline: 'hunter', challengeId: 'space_oberth_burn', title: 'The Mars Retrograde Escape Trap', shortDesc: 'Audit orbital mechanics burn claims violating the Oberth effect', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 5, worldNumber: 1, worldName: 'World 1: Low Earth Orbit', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Deep Space Telemetry Queues', shortDesc: 'Asynchronous store-and-forward telemetry for deep space probes', difficultyBadge: 'Standard', topic: 'space' },

      { levelNumber: 6, worldNumber: 2, worldName: 'World 2: Deep Space Corridor', discipline: 'fermi', challengeId: 'jwst-data-beam', title: 'Radiation-Hardened Memory', shortDesc: 'Calculate memory limits under cosmic ray bit-flip constraints', difficultyBadge: 'Standard', topic: 'space' },
      { levelNumber: 7, worldNumber: 2, worldName: 'World 2: Deep Space Corridor', discipline: 'lateral', challengeId: 'silent-spacesuit', title: 'Closed-Loop Air Scrubbing', shortDesc: 'Diagnose the chemical failure in the closed-loop life support circuit', difficultyBadge: 'Standard', topic: 'space' },
      { levelNumber: 8, worldNumber: 2, worldName: 'World 2: Deep Space Corridor', discipline: 'memory', challengeId: 'space_orbital_matrix', title: 'Lagrange Constellation Beacons', shortDesc: 'Recall 6 deep space telemetry positions from spatial memory', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 9, worldNumber: 2, worldName: 'World 2: Deep Space Corridor', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Loss-Tolerant Deep Space Radio', shortDesc: 'Store-and-forward buffer architecture during orbital occultation', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 10, worldNumber: 2, worldName: 'World 2: Deep Space Corridor', discipline: 'lateral', challengeId: 'desert-package', title: 'Orbital Re-entry Paradox', shortDesc: 'Unravel high-altitude aerodynamic deceleration and parachute failures', difficultyBadge: 'Boss', topic: 'space' },

      { levelNumber: 11, worldNumber: 3, worldName: 'World 3: Interstellar Trials', discipline: 'fermi', challengeId: 'jwst-data-beam', title: 'Deep Space Downlink Windows', shortDesc: 'Schedule Ka-band passes across the Deep Space Network', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 12, worldNumber: 3, worldName: 'World 3: Interstellar Trials', discipline: 'lateral', challengeId: 'silent-spacesuit', title: 'Hypercapnia Emergency', shortDesc: 'Synthesize life-support gas balance under physical pressure', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 13, worldNumber: 3, worldName: 'World 3: Interstellar Trials', discipline: 'fermi', challengeId: 'fiber-optics-latency', title: 'Interplanetary Communication Bounds', shortDesc: 'Speed of light limits across astronomical units', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 14, worldNumber: 3, worldName: 'World 3: Interstellar Trials', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Constellation Mesh Architecture', shortDesc: 'Low-Earth-orbit laser inter-satellite link routing', difficultyBadge: 'Hardcore', topic: 'space' },
      { levelNumber: 15, worldNumber: 3, worldName: 'World 3: Interstellar Trials', discipline: 'lateral', challengeId: 'desert-package', title: 'The Grandmaster Cosmic Trial', shortDesc: 'Master extreme spatial and environmental deduction', difficultyBadge: 'Boss', topic: 'space' }
    ];
  }

  if (t.includes('business') || t === 'business') {
    return [
      { levelNumber: 1, worldNumber: 1, worldName: 'World 1: Venture Fundamentals', discipline: 'fermi', challengeId: 'startup-burn-rate', title: 'Series-A AI Cloud Burn', shortDesc: 'Estimate monthly GPU bills for 250k daily active users', difficultyBadge: 'Warmup', topic: 'business' },
      { levelNumber: 2, worldNumber: 1, worldName: 'World 1: Venture Fundamentals', discipline: 'lateral', challengeId: 'free-product-pricing', title: 'The Profitable Free Store', shortDesc: 'How a store giving away free merchandise made record profits', difficultyBadge: 'Warmup', topic: 'business' },
      { levelNumber: 3, worldNumber: 1, worldName: 'World 1: Venture Fundamentals', discipline: 'architecture', challengeId: 'fintech-ledger', title: 'Core Banking Ledger', shortDesc: 'Double-entry immutability at 25,000 transactions per second', difficultyBadge: 'Standard', topic: 'business' },
      { levelNumber: 4, worldNumber: 1, worldName: 'World 1: Venture Fundamentals', discipline: 'hunter', challengeId: 'business_saas_churn_ltv', title: 'The Infinite Lifetime Value Delusion', shortDesc: 'Catch double-division churn math inflating SaaS LTV by 40x', difficultyBadge: 'Standard', topic: 'business' },
      { levelNumber: 5, worldNumber: 1, worldName: 'World 1: Venture Fundamentals', discipline: 'lateral', challengeId: 'free-product-pricing', title: 'Precious Metal Recycling', shortDesc: 'Uncover the hidden supply chain monetization', difficultyBadge: 'Standard', topic: 'business' },

      { levelNumber: 6, worldNumber: 2, worldName: 'World 2: Scale & Economics', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Marketplace Driver Dispatch', shortDesc: 'Balance driver data costs against passenger dispatch latency', difficultyBadge: 'Standard', topic: 'business' },
      { levelNumber: 7, worldNumber: 2, worldName: 'World 2: Scale & Economics', discipline: 'fermi', challengeId: 'startup-burn-rate', title: 'Unit Economics Calibrations', shortDesc: 'Model token margins per subscriber against server costs', difficultyBadge: 'Standard', topic: 'business' },
      { levelNumber: 8, worldNumber: 2, worldName: 'World 2: Scale & Economics', discipline: 'memory', challengeId: 'business_supply_matrix', title: 'Global Supply Chain Distribution', shortDesc: 'Anchor 5 global fulfillment hubs using dual-coding mnemonics', difficultyBadge: 'Standard', topic: 'business' },
      { levelNumber: 9, worldNumber: 2, worldName: 'World 2: Scale & Economics', discipline: 'lateral', challengeId: 'free-product-pricing', title: 'Zero-Cost Inventory Sourcing', shortDesc: 'Deconstruct two-sided customer incentive models', difficultyBadge: 'Hardcore', topic: 'business' },
      { levelNumber: 10, worldNumber: 2, worldName: 'World 2: Scale & Economics', discipline: 'architecture', challengeId: 'fintech-ledger', title: 'High-Contention Hot Accounts', shortDesc: 'Resolve double-entry locks during viral merchant payments', difficultyBadge: 'Boss', topic: 'business' },

      { levelNumber: 11, worldNumber: 3, worldName: 'World 3: Enterprise Strategy', discipline: 'fermi', challengeId: 'startup-burn-rate', title: 'Venture Runway Modeling', shortDesc: 'Calculate GPU amortization against gross revenue', difficultyBadge: 'Hardcore', topic: 'business' },
      { levelNumber: 12, worldNumber: 3, worldName: 'World 3: Enterprise Strategy', discipline: 'architecture', challengeId: 'fintech-ledger', title: 'Point-in-Time Financial Replay', shortDesc: 'Forensic audit state reconstruction at microsecond granularity', difficultyBadge: 'Hardcore', topic: 'business' },
      { levelNumber: 13, worldNumber: 3, worldName: 'World 3: Enterprise Strategy', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Cellular Plan Arbitrage', shortDesc: 'Minimize carrier data tariffs for 50,000 driver fleets', difficultyBadge: 'Hardcore', topic: 'business' },
      { levelNumber: 14, worldNumber: 3, worldName: 'World 3: Enterprise Strategy', discipline: 'lateral', challengeId: 'free-product-pricing', title: 'Monetization Mechanics', shortDesc: 'Reverse-engineer unconventional revenue architectures', difficultyBadge: 'Hardcore', topic: 'business' },
      { levelNumber: 15, worldNumber: 3, worldName: 'World 3: Enterprise Strategy', discipline: 'architecture', challengeId: 'fintech-ledger', title: 'The Grandmaster Executive Trial', shortDesc: 'The ultimate financial architecture and unit economics defense', difficultyBadge: 'Boss', topic: 'business' }
    ];
  }

  // Default: Urban & Everyday / Riddles
  return [
    { levelNumber: 1, worldNumber: 1, worldName: 'World 1: The Synaptic Spark', discipline: 'fermi', challengeId: 'tokyo-morning-coffee', title: 'Tokyo Morning Rush', shortDesc: 'Warm-up estimation of daily coffee consumption in Greater Tokyo', difficultyBadge: 'Warmup', topic: 'everyday' },
    { levelNumber: 2, worldNumber: 1, worldName: 'World 1: The Synaptic Spark', discipline: 'lateral', challengeId: 'penthouse-elevator', title: 'The 10-Floor Walk', shortDesc: 'Why a man walks stairs on sunny days but takes the elevator in rain', difficultyBadge: 'Warmup', topic: 'riddles' },
    { levelNumber: 3, worldNumber: 1, worldName: 'World 1: The Synaptic Spark', discipline: 'fermi', challengeId: 'chicago-pianos', title: 'The Chicago Piano Tuners', shortDesc: 'The quintessential Enrico Fermi order-of-magnitude estimation', difficultyBadge: 'Standard', topic: 'everyday' },
    { levelNumber: 4, worldNumber: 1, worldName: 'World 1: The Synaptic Spark', discipline: 'hunter', challengeId: 'everyday_ac_power_factor', title: 'The Phantom Wattage Audit', shortDesc: 'Catch power factor math claiming real power exceeds kVA', difficultyBadge: 'Standard', topic: 'everyday' },
    { levelNumber: 5, worldNumber: 1, worldName: 'World 1: The Synaptic Spark', discipline: 'architecture', challengeId: 'ride-hailing-3g', title: 'Fleet Telemetry under 3G', shortDesc: 'Design telemetry for 50k drivers across intermittent cellular networks', difficultyBadge: 'Standard', topic: 'tech' },

    { levelNumber: 6, worldNumber: 2, worldName: 'World 2: Divergent Labyrinth', discipline: 'lateral', challengeId: 'desert-package', title: 'The Parachute Fall', shortDesc: 'Deduce the free-fall mechanism and terminal trajectory', difficultyBadge: 'Standard', topic: 'riddles' },
    { levelNumber: 7, worldNumber: 2, worldName: 'World 2: Divergent Labyrinth', discipline: 'fermi', challengeId: 'chicago-pianos', title: 'Urban Demographics Modeling', shortDesc: 'Household penetration rates and annual tuning frequencies', difficultyBadge: 'Standard', topic: 'everyday' },
    { levelNumber: 8, worldNumber: 2, worldName: 'World 2: Divergent Labyrinth', discipline: 'memory', challengeId: 'everyday_metro_matrix', title: 'Metropolitan Grid Substations', shortDesc: 'Map municipal energy substations using compass anchors', difficultyBadge: 'Warmup', topic: 'everyday' },
    { levelNumber: 9, worldNumber: 2, worldName: 'World 2: Divergent Labyrinth', discipline: 'architecture', challengeId: 'cache-stampede-social', title: 'Cache Stampede Defense', shortDesc: 'Protect databases from 500k QPS thundering herds', difficultyBadge: 'Hardcore', topic: 'tech' },
    { levelNumber: 10, worldNumber: 2, worldName: 'World 2: Divergent Labyrinth', discipline: 'lateral', challengeId: 'desert-package', title: 'The Silent Skies', shortDesc: 'Master divergent inquiry to eliminate ground assumptions', difficultyBadge: 'Boss', topic: 'riddles' },

    { levelNumber: 11, worldNumber: 3, worldName: 'World 3: Citadel of Systems', discipline: 'hunter', challengeId: 'riddles_monty_hall_axiom', title: 'The Host With The Open Eyes', shortDesc: 'Audit Bayesian probability fallacy in random host variant', difficultyBadge: 'Hardcore', topic: 'riddles' },
    { levelNumber: 12, worldNumber: 3, worldName: 'World 3: Citadel of Systems', discipline: 'architecture', challengeId: 'fintech-ledger', title: 'Core High-Throughput Ledger', shortDesc: 'Event Sourcing vs Relational 2-Phase Commit at 25k TPS', difficultyBadge: 'Hardcore', topic: 'business' },
    { levelNumber: 13, worldNumber: 3, worldName: 'World 3: Citadel of Systems', discipline: 'memory', challengeId: 'riddles_sigil_sequence', title: 'The Vault of Lost Sigils', shortDesc: 'Master rhythmic cadence recall for 5 alchemical sigils', difficultyBadge: 'Hardcore', topic: 'riddles' },
    { levelNumber: 14, worldNumber: 3, worldName: 'World 3: Citadel of Systems', discipline: 'architecture', challengeId: 'cache-stampede-social', title: 'Scale & Resilience Mastery', shortDesc: 'Probabilistic early cache recompute under peak load', difficultyBadge: 'Hardcore', topic: 'tech' },
    { levelNumber: 15, worldNumber: 3, worldName: 'World 3: Citadel of Systems', discipline: 'lateral', challengeId: 'desert-package', title: 'The Grandmaster Riddle Trial', shortDesc: 'The ultimate unassisted cognitive resistance examination', difficultyBadge: 'Boss', topic: 'riddles' }
  ];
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
