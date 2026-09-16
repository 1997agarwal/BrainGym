export interface FermiChallenge {
  id: string;
  title: string;
  category: 'Urban' | 'Aviation' | 'Tech' | 'Everyday' | 'Environment';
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
}

export interface LateralQuestionAnswer {
  keywords: string[];
  answer: 'YES' | 'NO' | 'IRRELEVANT';
  explanation: string;
}

export interface LateralChallenge {
  id: string;
  title: string;
  difficulty: 'Warmup' | 'Standard' | 'Mind-Bender';
  scenario: string;
  solution: string;
  coreInsight: string;
  quickQuestions: string[];
  hints: string[];
  canonicalQuestions: LateralQuestionAnswer[];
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
}

export const FERMI_CHALLENGES: FermiChallenge[] = [
  {
    id: 'chicago-pianos',
    title: 'The Chicago Piano Tuners',
    category: 'Urban',
    difficulty: 'Standard',
    prompt: 'How many piano tuners are currently employed in the city of Chicago?',
    context: 'The canonical Fermi problem posed by physicist Enrico Fermi at the University of Chicago. Use demographic estimates and tuning cycles.',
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
        step: '1. Total Population',
        assumption: 'Population of Chicago is approximately 2.7 million people.',
        formula: 'P = 2,700,000',
        estimatedValue: '2,700,000 people'
      },
      {
        step: '2. Average Household Size',
        assumption: 'Around 2.5 persons per household.',
        formula: 'H = 2,700,000 / 2.5',
        estimatedValue: '1,080,000 households'
      },
      {
        step: '3. Piano Ownership Density',
        assumption: 'Roughly 2% of households and institutions own an active piano.',
        formula: 'Pianos = 1,080,000 * 0.02',
        estimatedValue: '21,600 pianos'
      },
      {
        step: '4. Tuning Frequency',
        assumption: 'A piano is tuned on average once every 12 to 18 months (~0.8 times/year).',
        formula: 'Tunings/year = 21,600 * 0.8',
        estimatedValue: '17,280 tunings / year'
      },
      {
        step: '5. Tuner Workload Capacity',
        assumption: 'A tuner tunes 2 pianos/day, works 5 days/week, 50 weeks/year = 500 tunings/tuner.',
        formula: 'Tuners = 17,280 / 500',
        estimatedValue: '~35 to 125 tuners (accounting for studios & conservatories)'
      }
    ],
    hints: [
      'Think about households rather than individuals.',
      'Estimate how many hours it takes to tune one upright piano (usually 1.5 - 2 hours plus transit).',
      'Account for schools, music academies, and concert halls.'
    ],
    funFact: 'When Enrico Fermi tested his students with this challenge, their estimates landed consistently between 80 and 150. A check of the Chicago Yellow Pages at the time revealed exactly ~83 listed piano tuners.'
  },
  {
    id: 'atlantic-aviation-fuel',
    title: 'North Atlantic Jet Fuel Burn',
    category: 'Aviation',
    difficulty: 'Hardcore',
    prompt: 'How many liters of jet fuel are burned daily by commercial aircraft crossing the North Atlantic Ocean?',
    context: 'The North Atlantic Tracks (NAT) form one of the world\'s busiest oceanic flight corridors, connecting Europe and North America.',
    targetValue: 47250000,
    unit: 'liters / day',
    displayTarget: '~45,000,000 to 50,000,000 liters / day',
    quickChips: [
      'Daily flights: ~1,500 wide-bodies',
      'Avg flight duration: ~7 hours cruise',
      'Fuel burn rate: ~4,500 L/hour',
      'Total daily flight-hours: ~10,500 hrs'
    ],
    magnitudeButtons: [1000000, 10000000, 45000000, 100000000],
    sampleDecomposition: [
      {
        step: '1. Daily Transatlantic Flights',
        assumption: 'Major hubs (LHR, CDG, FRA to JFK, ORD, EWR, etc.) dispatch around 1,500 daily flights across the Atlantic.',
        formula: 'F = 1,500 flights / day',
        estimatedValue: '1,500 flights'
      },
      {
        step: '2. Average Oceanic Segment Duration',
        assumption: 'Average crossing flight time (cruise portion) is approximately 7 hours.',
        formula: 'T = 7 hours / flight',
        estimatedValue: '10,500 flight-hours'
      },
      {
        step: '3. Fuel Burn Rate per Hour',
        assumption: 'A twin-engine wide-body (A350, B777, B787) burns around 4,500 kg (~5,600 L) of Jet-A per hour.',
        formula: 'Burn Rate = 4,500 L/hr',
        estimatedValue: '4,500 liters / hour'
      },
      {
        step: '4. Total Daily Oceanic Fuel',
        assumption: 'Multiply total daily flight-hours by average fuel burn rate.',
        formula: '1,500 flights * 7 hrs * 4,500 L/hr',
        estimatedValue: '47,250,000 liters'
      }
    ],
    hints: [
      'Focus strictly on commercial passenger and cargo wide-bodies.',
      'A transatlantic flight takes roughly 6 to 8 hours.',
      'Jet fuel has a density of ~0.8 kg/L.'
    ],
    funFact: '47 million liters of Jet-A is equivalent to filling roughly 19 Olympic-sized swimming pools with fuel every single day just over the North Atlantic.'
  },
  {
    id: 'golf-balls-boeing-747',
    title: 'Golf Balls in a Boeing 747',
    category: 'Tech',
    difficulty: 'Standard',
    prompt: 'How many regulation golf balls would fit inside the passenger cabin of an empty Boeing 747-400?',
    context: 'A classic Google/McKinsey estimation problem testing dimensional analysis and spherical packing coefficients.',
    targetValue: 14000000,
    unit: 'golf balls',
    displayTarget: '~12,000,000 to 15,000,000 golf balls',
    quickChips: [
      'Cabin volume: ~860 m³',
      'Single ball volume: ~40.7 cm³',
      'Kepler sphere packing: ~64% fill ratio',
      'Usable volume: ~550 m³'
    ],
    magnitudeButtons: [500000, 1000000, 5000000, 14000000, 50000000],
    sampleDecomposition: [
      {
        step: '1. Interior Cabin Volume',
        assumption: '747 cabin length ~60m, width ~6m, height ~2.5m (elliptical cross-section).',
        formula: 'V_cabin ≈ 60m * 6m * 2.4m ≈ 860 m³',
        estimatedValue: '860 cubic meters'
      },
      {
        step: '2. Volume of a Single Golf Ball',
        assumption: 'Regulation diameter is 4.27 cm (radius ~2.13 cm).',
        formula: 'V_ball = (4/3) * π * (2.13cm)³ ≈ 40.7 cm³ = 4.07 * 10^-5 m³',
        estimatedValue: '40.7 cubic centimeters'
      },
      {
        step: '3. Spherical Packing Fraction (Kepler Conjecture)',
        assumption: 'Random close packing of spheres fills roughly 64% of volume (36% empty interstitial space).',
        formula: 'Packing efficiency ≈ 0.64',
        estimatedValue: '64% fill ratio'
      },
      {
        step: '4. Usable Ball Calculation',
        assumption: 'Total Balls = (860 m³ * 0.64) / (4.07 * 10^-5 m³)',
        formula: '550.4 / 0.0000407',
        estimatedValue: '~13,500,000 to 14,000,000 golf balls'
      }
    ],
    hints: [
      'Remember spheres do not stack perfectly; you must account for random close-packing density (~64%).',
      'A 747 is about as long as two basketball courts and wide enough for 10 seats abreast.'
    ],
    funFact: 'If filled completely with golf balls, the airplane would weigh over 630 metric tons — far exceeding its maximum takeoff weight of 396 tons!'
  },
  {
    id: 'ai-datacenter-water',
    title: '100MW AI Data Center Water Consumption',
    category: 'Environment',
    difficulty: 'Hardcore',
    prompt: 'How many liters of water are consumed weekly to cool a 100-megawatt generative AI data center?',
    context: 'Data centers powering cutting-edge LLM training and inference clusters dissipate gigawatt-hours of heat via evaporative cooling towers.',
    targetValue: 30240000,
    unit: 'liters / week',
    displayTarget: '~25,000,000 to 35,000,000 liters / week',
    quickChips: [
      'Continuous power: 100,000 kW',
      'Weekly hours: 168 hours',
      'Total weekly energy: 16.8M kWh',
      'Evaporative WUE: ~1.8 L / kWh'
    ],
    magnitudeButtons: [1000000, 10000000, 30000000, 100000000],
    sampleDecomposition: [
      {
        step: '1. Power Consumption per Hour',
        assumption: '100 MW power load equals 100,000 kilowatt-hours (kWh) of continuous energy per hour.',
        formula: 'P = 100,000 kWh / hour',
        estimatedValue: '100,000 kWh/hr'
      },
      {
        step: '2. Operating Hours in a Week',
        assumption: '24 hours/day * 7 days/week = 168 hours.',
        formula: 'H = 168 hours',
        estimatedValue: '168 hours/week'
      },
      {
        step: '3. Water Usage Effectiveness (WUE)',
        assumption: 'Standard evaporative cooling consumes ~1.8 liters of water per kWh of energy consumed.',
        formula: 'WUE = 1.8 L / kWh',
        estimatedValue: '1.8 liters / kWh'
      },
      {
        step: '4. Weekly Evaporation Volume',
        assumption: '100,000 kW * 168 hours * 1.8 L/kWh',
        formula: '16,800,000 kWh * 1.8 L/kWh',
        estimatedValue: '30,240,000 liters / week'
      }
    ],
    hints: [
      'Convert 100 MW into total kWh across an entire 168-hour week.',
      'Data center evaporative cooling towers typically consume between 1.5 and 2.2 liters of water per kilowatt-hour.'
    ],
    funFact: '30 million liters a week is roughly equivalent to the daily drinking water requirement of 15 million people.'
  },
  {
    id: 'tokyo-morning-coffee',
    title: 'Tokyo Monday Morning Coffee Rush',
    category: 'Everyday',
    difficulty: 'Warmup',
    prompt: 'How many cups of coffee are consumed in Greater Tokyo between 6:00 AM and 10:00 AM on a Monday?',
    context: 'Greater Tokyo is the most populous metropolitan area on Earth, with an enormous commuter population relying on canned coffee vending machines, convenience stores, and kissatens.',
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
        assumption: 'Roughly 60% are working age / active students (ages 18 to 65).',
        formula: 'Active = 37.4M * 0.60',
        estimatedValue: '22,440,000 active commuters'
      },
      {
        step: '3. Coffee Consumption Rate',
        assumption: 'Japan is the 4th largest coffee importer; ~70% of morning commuters drink coffee (canned Boss/Georgia, 7-Eleven, Starbucks, or home brew).',
        formula: 'Drinkers = 22.44M * 0.70',
        estimatedValue: '15,700,000 drinkers'
      },
      {
        step: '4. Cups per Person in Rush Hours',
        assumption: 'Heavy coffee consumers drink ~1.15 cups on average between 6 AM and 10 AM.',
        formula: 'Cups = 15.7M * 1.15',
        estimatedValue: '~18,000,000 cups'
      }
    ],
    hints: [
      'Consider the total Tokyo metropolitan population (~37 million).',
      'Remember Japan\'s ubiquitous automated vending machines (over 2 million in the country selling hot canned coffee).'
    ],
    funFact: 'Japan has one of the highest densities of beverage vending machines in the world (1 for every 30 people), dispensing hundreds of thousands of warm canned coffees every single hour during peak commute.'
  }
];

export const LATERAL_CHALLENGES: LateralChallenge[] = [
  {
    id: 'desert-package',
    title: 'The Desert Package',
    difficulty: 'Standard',
    scenario: 'A man is found dead lying facedown in the middle of a vast desert clutching an unopened package. There are no tire tracks, footprints, or other humans within 50 miles. How did he die?',
    solution: 'The man jumped from an airplane whose engines failed. The unopened package in his hands was his parachute, which failed to deploy, leading to a fatal impact.',
    coreInsight: 'The unopened package was a malfunctioning parachute, and he arrived via free-fall from the sky.',
    quickQuestions: [
      '✈️ Did he jump or fall from an aircraft in the sky?',
      '🪂 Was the unopened package in his hands a parachute?',
      '☠️ Was he the victim of a homicide or poisoning?',
      '🏜️ Did he walk across the desert ground while alive?',
      '☀️ Did extreme heat or thirst cause his death?'
    ],
    hints: [
      'Pay attention to how he arrived in the middle of the desert with zero ground tracks.',
      'The package in his hands was intended to save his life.',
      'He was in the air immediately prior to landing in the desert.'
    ],
    canonicalQuestions: [
      {
        keywords: ['plane', 'airplane', 'aircraft', 'fall', 'flying', 'sky', 'jump'],
        answer: 'YES',
        explanation: 'He fell from an aircraft high above.'
      },
      {
        keywords: ['parachute', 'chute', 'pack'],
        answer: 'YES',
        explanation: 'The package was indeed a parachute pack that failed to open.'
      },
      {
        keywords: ['murder', 'murdered', 'killed by someone', 'shot', 'poison'],
        answer: 'NO',
        explanation: 'It was not a deliberate homicide or poisoning.'
      },
      {
        keywords: ['footprints', 'tracks', 'walked', 'vehicle', 'car'],
        answer: 'NO',
        explanation: 'He never walked onto the desert floor alive.'
      },
      {
        keywords: ['weather', 'heat', 'dehydration', 'thirst', 'sun'],
        answer: 'IRRELEVANT',
        explanation: 'The desert climate had nothing to do with his immediate cause of death.'
      }
    ]
  },
  {
    id: 'lighthouse-tragedy',
    title: 'The Midnight Switch',
    difficulty: 'Standard',
    scenario: 'A man living alone woke up in the middle of the night, walked to the hallway, turned off a switch, and peacefully went back to sleep. The next morning, news headlines reported that hundreds of people had died. The man wept with horror and guilt. What happened?',
    solution: 'The man was a lighthouse keeper. Half-asleep, he mistakenly flipped the main beacon switch off. In the pitch darkness, a large passenger ship struck the jagged offshore reef and sank.',
    coreInsight: 'He was a lighthouse keeper who inadvertently switched off the navigational beacon.',
    quickQuestions: [
      '🗼 Was the man employed as a lighthouse keeper?',
      '🚢 Did an ocean ship crash into rocks because of the darkness?',
      '⚡ Did turning off the switch cut off power to a hospital?',
      '💣 Was this an intentional act of terror or sabotage?',
      '🌧️ Did bad stormy weather play a role?'
    ],
    hints: [
      'Consider the man\'s unique profession and where he lived.',
      'The switch controlled a vital signal.',
      'The victims were not in the house or anywhere nearby on land.'
    ],
    canonicalQuestions: [
      {
        keywords: ['lighthouse', 'keeper', 'beacon', 'maritime', 'harbor'],
        answer: 'YES',
        explanation: 'He was a lighthouse keeper and turned off the beacon.'
      },
      {
        keywords: ['ship', 'boat', 'ocean', 'sea', 'sail', 'crash', 'reef', 'water'],
        answer: 'YES',
        explanation: 'A ship crashed in the dark because of the extinguished beacon.'
      },
      {
        keywords: ['electricity', 'grid', 'city', 'hospital', 'life support'],
        answer: 'NO',
        explanation: 'He did not cut power to a city or medical facility.'
      },
      {
        keywords: ['weapon', 'bomb', 'explosion', 'sabotage', 'terrorist'],
        answer: 'NO',
        explanation: 'It was a tragic accident with no malicious intent.'
      },
      {
        keywords: ['storm', 'weather', 'rain', 'wind'],
        answer: 'IRRELEVANT',
        explanation: 'While bad weather worsens visibility, turning off the light is the sole catalyst.'
      }
    ]
  },
  {
    id: 'penthouse-elevator',
    title: 'The 10-Floor Walk',
    difficulty: 'Warmup',
    scenario: 'A man lives on the 30th floor of a luxury high-rise. Every morning, he takes the elevator all the way down to the ground floor and walks to work. In the evening, if it is a sunny day or if he is alone, he takes the elevator to the 20th floor and walks up the stairs the rest of the 10 flights. If it is raining or someone else is in the elevator, he rides all the way to the 30th floor. Why?',
    solution: 'The man is a person with dwarfism (of short stature). He can only physically reach up to the button for the 20th floor. On rainy days, he uses his umbrella to push the button for the 30th floor. When someone else is in the elevator, he asks them to press 30 for him.',
    coreInsight: 'His physical height prevents him from reaching higher elevator buttons unless he has an umbrella or an elevator companion.',
    quickQuestions: [
      '📏 Is the man of short physical stature (dwarfism)?',
      '☂️ Does an umbrella allow him to physically reach the 30th-floor button?',
      '👥 Does he ask other passengers in the elevator for help?',
      '🏃 Does he walk the 10 flights of stairs for cardiovascular exercise?',
      '👻 Is the elevator mechanically malfunctioning or haunted?'
    ],
    hints: [
      'He doesn\'t walk 10 flights of stairs for exercise.',
      'Notice the difference between a rainy day (carrying an umbrella) vs a sunny day.',
      'Notice why another passenger being present changes the outcome.'
    ],
    canonicalQuestions: [
      {
        keywords: ['height', 'short', 'dwarf', 'reach', 'tall', 'child', 'stature'],
        answer: 'YES',
        explanation: 'He is not tall enough to reach the button for the 30th floor.'
      },
      {
        keywords: ['umbrella', 'stick', 'rain'],
        answer: 'YES',
        explanation: 'On rainy days, his umbrella extends his reach to the button.'
      },
      {
        keywords: ['other person', 'passenger', 'ask', 'help'],
        answer: 'YES',
        explanation: 'He asks other passengers to push the 30th-floor button for him.'
      },
      {
        keywords: ['exercise', 'fitness', 'cardio', 'health'],
        answer: 'NO',
        explanation: 'He would prefer to ride all the way up if he could reach it.'
      },
      {
        keywords: ['phobia', 'fear', 'ghost', 'haunted', 'broken'],
        answer: 'NO',
        explanation: 'The elevator is in perfect mechanical order and he has no phobias.'
      }
    ]
  },
  {
    id: 'mountain-cabin',
    title: 'The Silent Mountain Cabin',
    difficulty: 'Mind-Bender',
    scenario: 'Deep in the snowy wilderness on a jagged mountain peak sits a cabin. Inside the cabin, thirty people are found dead. There are no signs of a struggle, no blood, no poisons, no weapons, no fire, and no contagious disease. How did they all die?',
    solution: 'It was a plane crash. The "cabin" is the passenger cabin of a commercial airliner that crashed into the mountain during a blizzard.',
    coreInsight: 'The word "cabin" referred to an airplane cabin, not a wooden log cabin.',
    quickQuestions: [
      '✈️ Was the cabin actually the passenger cabin of a crashed airliner?',
      '💥 Did all 30 victims die upon high-speed physical impact?',
      '🪵 Was this a wooden residential log cabin in the woods?',
      '🥶 Did they freeze to death or suffocate from carbon monoxide?',
      '☠️ Did they enter into a deliberate suicide pact?'
    ],
    hints: [
      'Challenge your assumption about what kind of "cabin" this is.',
      'All thirty people died at the exact same split-second.',
      'How does a cabin end up on a jagged, inaccessible mountain peak?'
    ],
    canonicalQuestions: [
      {
        keywords: ['plane', 'airplane', 'aircraft', 'crash', 'aviation', 'flight'],
        answer: 'YES',
        explanation: 'It was an airplane cabin that crashed into the mountain.'
      },
      {
        keywords: ['impact', 'blunt force', 'collision'],
        answer: 'YES',
        explanation: 'They died on impact from the high-speed aviation collision.'
      },
      {
        keywords: ['wood', 'log cabin', 'house', 'building', 'structure'],
        answer: 'NO',
        explanation: 'It was not a stationary wooden building or lodge.'
      },
      {
        keywords: ['carbon monoxide', 'freeze', 'cold', 'hypothermia', 'suffocation', 'oxygen'],
        answer: 'NO',
        explanation: 'They did not suffocate or freeze to death.'
      },
      {
        keywords: ['suicide', 'cult', 'murder', 'crime'],
        answer: 'NO',
        explanation: 'There was no crime or suicide pact.'
      }
    ]
  },
  {
    id: 'two-iced-teas',
    title: 'The Poisoned Iced Teas',
    difficulty: 'Standard',
    scenario: 'Two colleagues visit a restaurant on a scorching summer afternoon and both order identical glasses of iced tea. Person A is parched and downs three glasses in under ninety seconds. Person B sips her single glass leisurely over forty-five minutes. Person B suddenly collapses and dies from lethal poison. Person A suffers no symptoms whatsoever. How?',
    solution: 'The poison was frozen inside the ice cubes. Person A drank so fast that the ice cubes did not have time to melt and release the toxin into the liquid. Person B let her ice melt over 45 minutes, releasing the lethal dose into her drink.',
    coreInsight: 'The poison was encased in the ice cubes, which only dissolved over time.',
    quickQuestions: [
      '🧊 Was the poison frozen solid inside the ice cubes?',
      '⚡ Did Person A drink so fast that the ice cubes never melted?',
      '🍷 Was the poison applied to the lip of Person B\'s glass?',
      '💉 Did Person A have an existing biological immunity or antidote?',
      '🍋 Was the poison in the lemon garnish or sugar?'
    ],
    hints: [
      'Focus on the physical state of the beverage components over time.',
      'Both drinks came from the exact same pitcher.',
      'Temperature and the passage of time altered the drink\'s chemistry.'
    ],
    canonicalQuestions: [
      {
        keywords: ['ice', 'ice cubes', 'melt', 'melted', 'freeze', 'frozen'],
        answer: 'YES',
        explanation: 'The poison was trapped inside the ice cubes and only released as they melted.'
      },
      {
        keywords: ['glass', 'straw', 'cup', 'rim'],
        answer: 'NO',
        explanation: 'The poison was not on the rim or the straw.'
      },
      {
        keywords: ['tolerance', 'immune', 'antidote', 'weight'],
        answer: 'NO',
        explanation: 'Person A had no immunity or tolerance to the poison.'
      },
      {
        keywords: ['sugar', 'lemon', 'sweetener', 'napkin'],
        answer: 'IRRELEVANT',
        explanation: 'Condiments and side items were untouched and non-toxic.'
      }
    ]
  }
];

export const ARCHITECTURE_CHALLENGES: ArchitectureChallenge[] = [
  {
    id: 'ride-hailing-3g',
    title: 'Intermittent 3G Fleet Telemetry: REST vs GraphQL vs WebSockets vs MQTT',
    difficulty: 'Senior',
    scenario: 'You are the Principal Architect for a high-growth ride-hailing and delivery platform expanding across emerging markets in Southeast Asia and Latin America. You must design the bidirectional driver telemetry and dispatch signaling engine.',
    scaleAndConstraints: {
      scale: '50,000 concurrent drivers pinging GPS and status updates every 3 seconds.',
      network: 'Severe packet loss (up to 25%), frequent cell tower handoffs, and intermittent 3G / 2G roaming.',
      constraints: [
        'End-to-end latency for dispatch offers must remain < 800ms when connected.',
        'Battery drain and cellular data packet overhead must be minimized (drivers pay for their own mobile data plans).',
        'System must gracefully buffer offline telemetry on-device and drain upon reconnection without causing thundering herds.'
      ]
    },
    options: [
      {
        id: 'opt-rest',
        name: 'HTTP/2 REST Polling & Batch POST',
        tag: 'Stateless & Resilient',
        description: 'Client polls for dispatch offers every 2 seconds via GET, and batches telemetry points into a gzip-compressed POST payload every 6 seconds.',
        corePros: [
          'Trivially load-balanced via standard L7 proxies (Cloudflare, AWS ALB).',
          'Zero connection state on server; ideal for chaotic network disconnects.'
        ],
        coreCons: [
          'Massive HTTP header overhead (even with HPACK) on tiny telemetry payloads.',
          'Polling introduces dispatch latency jitter (half the poll interval on average).'
        ]
      },
      {
        id: 'opt-websocket',
        name: 'Full-Duplex Persistent WebSockets',
        tag: 'Low-Latency Stream',
        description: 'A single long-lived TCP WebSocket connection carrying binary Protobuf or compact JSON frames for both telemetry streaming and server-initiated dispatch pushes.',
        corePros: [
          'Minimal per-message framing overhead (only 2-10 bytes header).',
          'Sub-100ms server-to-driver dispatch dispatching without polling delay.'
        ],
        coreCons: [
          'TCP connection drops trigger constant SSL handshakes and connection teardown storms.',
          'Maintaining 50k sticky stateful TCP sockets across edge brokers requires dedicated state synchronizers (e.g. Redis pub/sub backplane).'
        ]
      },
      {
        id: 'opt-mqtt',
        name: 'MQTT over TCP / QUIC with QoS 0/1',
        tag: 'IoT Industry Standard',
        description: 'A lightweight publish-subscribe messaging protocol designed specifically for constrained devices and unreliable networks, utilizing binary packet framing and configurable Quality of Service.',
        corePros: [
          'Tiny 2-byte fixed header; extraordinarily data-efficient for meter-billing data plans.',
          'Built-in "Last Will and Testament" (LWT) and Keep-Alive detection for disconnected drivers.',
          'QoS 0 for loss-tolerant GPS pings, QoS 1 for mission-critical trip dispatch offers.'
        ],
        coreCons: [
          'Requires managing dedicated MQTT brokers (EMQX, Vernemq) rather than generic web app clusters.',
          'Mobile OS backgrounding policies require careful keep-alive tuning to prevent premature socket killing.'
        ]
      }
    ],
    quickPros: [
      '⚡ 2-byte compact binary header minimizes mobile carrier data costs',
      '📡 QoS 0 allows loss-tolerant dropping of transient coordinates in tunnels',
      '💾 Client-side SQLite ring buffer safely stores pings during disconnection',
      '🔄 Native Last-Will-and-Testament (LWT) pinpoints network dropouts instantly'
    ],
    quickCons: [
      '🏢 Requires operating stateful clustered broker infrastructure (EMQX/VerneMQ)',
      '⚡ Mass reconnection stampede risk when 10,000 drivers exit tunnels together',
      '📱 Mobile OS aggressive background socket termination requires custom keep-alive'
    ],
    evaluationCriteria: [
      'Bandwidth Overhead & Mobile Data Consumption',
      'Connection Recovery & Thundering Herd Resilience',
      'Dispatch Latency Guarantee',
      'Battery & CPU Utilization on Low-End Android',
      'Operational Simplicity & Scalability'
    ],
    expertVerdict: 'The optimal enterprise architecture combines MQTT (or gRPC over HTTP/2) for device telemetry with asymmetric QoS levels: QoS 0 (Fire and Forget) for high-frequency GPS pings so dropped packets in tunnels are discarded rather than queued, and QoS 1 with client-side idempotency keys for dispatch ride offers. Telemetry is batched in a local SQLite ring buffer on the phone when offline, draining with exponential backoff and jitter upon network re-establishment.',
    antiPattern: 'Using plain JSON over polling REST or unthrottled WebSockets without a backpressure/reconnection circuit breaker. When 10,000 drivers exit a highway tunnel simultaneously, naive reconnect loops will DDoS the API gateway and drain driver battery within 2 hours.'
  },
  {
    id: 'crdt-vs-ot-canvas',
    title: 'Infinite Collaborative Canvas: CRDTs vs OT vs Centralized Locks',
    difficulty: 'Staff',
    scenario: 'You are designing the collaborative engine for a Figma/Miro-style infinite whiteboard allowing up to 50 concurrent designers to pan, drag vectors, edit rich text, and sketch simultaneously.',
    scaleAndConstraints: {
      scale: '50 concurrent editors per room, up to 100,000 visual nodes on the canvas.',
      network: 'Global distributed team with round-trip latencies ranging from 15ms to 350ms.',
      constraints: [
        'Local manipulation (dragging a card) must respond at 60-120fps with zero perceived lag.',
        'Network partitions must resolve deterministically without loss of user edits.',
        'Memory consumption on client browser must remain under 300MB.'
      ]
    },
    options: [
      {
        id: 'opt-crdt',
        name: 'Conflict-Free Replicated Data Types (CRDT)',
        tag: 'Peer-to-Peer & Mathematically Proven',
        description: 'Use state-based or operation-based CRDTs (e.g. Yjs, Automerge, LWW-Element-Set) where every spatial node operation is commutative and merges deterministically without a central arbiter.',
        corePros: [
          'Full offline support: users can sketch on an airplane and merge cleanly upon landing.',
          'No single point of failure; works equally well over WebRTC peer-to-peer or server relay.'
        ],
        coreCons: [
          'Metadata tombstone bloat: deleting and moving objects accumulates historical vector IDs, ballooning RAM.',
          'Higher algorithmic complexity for non-trivial geometric hierarchies.'
        ]
      },
      {
        id: 'opt-ot',
        name: 'Operational Transformation (OT) with Central Server',
        tag: 'Google Docs Standard',
        description: 'A centralized authority transforms incoming operations against concurrent operations that have already been committed, ensuring consistent global state.',
        corePros: [
          'Compact memory representation: no tombstones required since server dictates canonical log.',
          'Proven at massive scale for linear text documents (Google Docs, Etherpad).'
        ],
        coreCons: [
          'Extremely tricky and bug-prone when generalized from 1D strings to 2D spatial trees with grouping.',
          'Requires every operation to route through a single authoritative sequencer, degrading offline editing.'
        ]
      },
      {
        id: 'opt-hybrid-spatial',
        name: 'Hybrid: Ephemeral Spatial Locks + Last-Write-Wins CRDT',
        tag: 'Pragmatic Modern Standard',
        description: 'Treat object dragging as an ephemeral soft-lock (bounding box ownership broadcast over WebSockets), while underlying document tree uses lightweight Last-Write-Wins (LWW) records with vector clocks.',
        corePros: [
          'Zero conflict when two users drag the same rectangle: first user claims visual ownership.',
          'Drastically lower metadata overhead than pure character-level CRDTs.'
        ],
        coreCons: [
          'Requires active server arbitration to handle soft-lock contention gracefully.',
          'Simultaneous offline edits to the exact same attribute resolve by timestamp rather than merging.'
        ]
      }
    ],
    quickPros: [
      '🎨 60-120fps local optimistic rendering with zero waiting for server ACKs',
      '📦 Hierarchical Last-Write-Wins (LWW) tree keeps browser memory under 150MB',
      '🔒 Ephemeral bounding box locking prevents simultaneous conflicting dragging'
    ],
    quickCons: [
      '🗑️ Historical tombstone accumulation requires background compaction',
      '⏱️ Clock skew on client devices requires hybrid logical clocks (HLC)',
      '🌐 Network partitions require deterministic timestamp reconciliation'
    ],
    evaluationCriteria: [
      'Local FPS & Latency Invariance',
      'Memory Footprint & Garbage Collection / Tombstones',
      'Offline Resilience & Convergence Determinism',
      'Implementation Complexity & Debuggability'
    ],
    expertVerdict: 'For 2D spatial vector canvases (unlike linear text documents), modern engines (Figma, Miro) avoid fine-grained character-level CRDTs or full OT. Instead, they utilize hierarchical Last-Write-Wins (LWW) trees paired with transient spatial broadcast channels for live cursor presence and object selection halos. Bounding boxes are locked ephemerally to prevent two users from fighting over the same anchor point.',
    antiPattern: 'Attempting to build pure Operational Transformation for arbitrary nested 2D vector groups, or using naive JSON diffing that overwrites an entire board state on merge conflicts.'
  },
  {
    id: 'fintech-ledger',
    title: 'Core Ledger at Scale: Event Sourcing vs ACID Relational 2PC',
    difficulty: 'Principal',
    scenario: 'You are architecting the immutable core balance and transaction ledger for a neo-bank processing $500M in daily payments, subject to strict national banking audit requirements and zero-tolerance for balance discrepancies.',
    scaleAndConstraints: {
      scale: '25,000 transactions per second peak, 100M total customer accounts.',
      network: 'Multi-region active-active deployment across two cloud availability zones.',
      constraints: [
        'Strict double-entry bookkeeping: every debit must have an equal and opposite credit.',
        'Balances must never go below overdraft limits (strict serializability / strong consistency).',
        'Complete auditability: must be able to reconstruct the exact financial state of any account at any microsecond in history.'
      ]
    },
    options: [
      {
        id: 'opt-relational',
        name: 'Distributed SQL (Spanner/Cockroach) with Row-Level Locking',
        tag: 'ACID Strong Consistency',
        description: 'Store balances in a distributed relational database using Raft/Paxos consensus, enforcing double-entry constraints in single ACID transactions with SELECT FOR UPDATE.',
        corePros: [
          'Immediate consistency: no lag between payment completion and balance deduction.',
          'Familiar SQL querying and standard database constraints.'
        ],
        coreCons: [
          'Hot-account contention: when thousands of customers send money to a single merchant (e.g. Amazon, Uber), row locks create catastrophic lock queues.',
          'Audit trail requires separate mutation logging tables, risking synchronization drift.'
        ]
      },
      {
        id: 'opt-event-sourcing',
        name: 'Event Sourcing + CQRS with In-Memory State Machine (LMAX Disruptor Pattern)',
        tag: 'Immutable Ledger',
        description: 'Never mutate account balances in place. Record every transaction as an immutable append-only journal event. Accounts are partitioned by account ID across single-threaded deterministic in-memory processors.',
        corePros: [
          'Mathematical immutability: zero risk of history modification or unrecorded mutations.',
          'Blistering throughput (>100k TPS) because in-memory ring buffers eliminate database row locking.',
          'Point-in-time travel: replay events up to any timestamp for regulatory audits.'
        ],
        coreCons: [
          'Eventual consistency for read models: balance query models must handle catch-up projection latency.',
          'Snapshot management and event schema evolution (upcasters) require significant engineering rigor.'
        ]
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
    evaluationCriteria: [
      'Audit Compliance & Immutability',
      'Hot-Account Lock Contention Resistance',
      'Disaster Recovery & Point-in-Time Replay',
      'Latency at 99.9th Percentile'
    ],
    expertVerdict: 'The Gold Standard for modern high-throughput ledgers (e.g. Stripe, LMAX, Nubank) is Event Sourcing paired with the LMAX Disruptor pattern. Balances are derived projections of an immutable, append-only journal of financial postings. Double-entry validation occurs in a deterministic single-threaded memory partition per account shard, completely eliminating distributed 2-phase lock contention while providing native forensic auditability.',
    antiPattern: 'Updating a customer balance with `UPDATE accounts SET balance = balance - amount WHERE id = ?` in an unversioned relational table. A single lost update or concurrency race destroys ledger parity and violates federal banking audit compliance.'
  }
];

export interface GameLevel {
  levelNumber: number;
  worldNumber: 1 | 2 | 3;
  worldName: string;
  discipline: 'fermi' | 'lateral' | 'architecture';
  challengeId: string;
  title: string;
  shortDesc: string;
  difficultyBadge: 'Warmup' | 'Standard' | 'Hardcore' | 'Boss';
}

export const GAME_LEVELS: GameLevel[] = [
  // World 1: The Synaptic Spark (Warm-ups & Confidence Boosters)
  {
    levelNumber: 1,
    worldNumber: 1,
    worldName: 'World 1: The Synaptic Spark',
    discipline: 'fermi',
    challengeId: 'tokyo-morning-coffee',
    title: 'Tokyo Morning Rush',
    shortDesc: 'Warm-up estimation of daily morning coffee intake in Greater Tokyo',
    difficultyBadge: 'Warmup'
  },
  {
    levelNumber: 2,
    worldNumber: 1,
    worldName: 'World 1: The Synaptic Spark',
    discipline: 'lateral',
    challengeId: 'penthouse-elevator',
    title: 'The 10-Floor Walk',
    shortDesc: 'Why does a man take the stairs on sunny days but the elevator when it rains?',
    difficultyBadge: 'Warmup'
  },
  {
    levelNumber: 3,
    worldNumber: 1,
    worldName: 'World 1: The Synaptic Spark',
    discipline: 'fermi',
    challengeId: 'chicago-pianos',
    title: 'The Chicago Piano Tuners',
    shortDesc: 'The quintessential Enrico Fermi order-of-magnitude estimation',
    difficultyBadge: 'Standard'
  },
  {
    levelNumber: 4,
    worldNumber: 1,
    worldName: 'World 1: The Synaptic Spark',
    discipline: 'lateral',
    challengeId: 'two-iced-teas',
    title: 'The Poisoned Iced Teas',
    shortDesc: 'Two identical drinks, one rapid drinker survives, the slow sipper dies',
    difficultyBadge: 'Standard'
  },
  {
    levelNumber: 5,
    worldNumber: 1,
    worldName: 'World 1: The Synaptic Spark',
    discipline: 'architecture',
    challengeId: 'ride-hailing-3g',
    title: 'Fleet Telemetry under 3G',
    shortDesc: 'Design telemetry for 50k drivers across intermittent cellular networks',
    difficultyBadge: 'Standard'
  },

  // World 2: Divergent Labyrinth (Lateral Intuition & Speed)
  {
    levelNumber: 6,
    worldNumber: 2,
    worldName: 'World 2: Divergent Labyrinth',
    discipline: 'lateral',
    challengeId: 'desert-package',
    title: 'The Desert Package',
    shortDesc: 'A man found dead in the desert with an unopened package and no tracks',
    difficultyBadge: 'Standard'
  },
  {
    levelNumber: 7,
    worldNumber: 2,
    worldName: 'World 2: Divergent Labyrinth',
    discipline: 'fermi',
    challengeId: 'golf-balls-boeing-747',
    title: 'Golf Balls in a 747',
    shortDesc: 'Spherical Kepler close-packing and cabin volume calculation',
    difficultyBadge: 'Standard'
  },
  {
    levelNumber: 8,
    worldNumber: 2,
    worldName: 'World 2: Divergent Labyrinth',
    discipline: 'lateral',
    challengeId: 'lighthouse-tragedy',
    title: 'The Midnight Switch',
    shortDesc: 'A solitary man flips off a switch and hundreds of people perish',
    difficultyBadge: 'Standard'
  },
  {
    levelNumber: 9,
    worldNumber: 2,
    worldName: 'World 2: Divergent Labyrinth',
    discipline: 'architecture',
    challengeId: 'crdt-vs-ot-canvas',
    title: 'Collaborative Infinite Canvas',
    shortDesc: 'CRDT vs OT vs Ephemeral Locks for 50 concurrent designers',
    difficultyBadge: 'Hardcore'
  },
  {
    levelNumber: 10,
    worldNumber: 2,
    worldName: 'World 2: Divergent Labyrinth',
    discipline: 'lateral',
    challengeId: 'mountain-cabin',
    title: 'The Silent Mountain Cabin',
    shortDesc: 'Thirty people dead in a snowy summit cabin with zero violence',
    difficultyBadge: 'Boss'
  },

  // World 3: Citadel of Systems (High-Stakes Mastery & Thermodynamics)
  {
    levelNumber: 11,
    worldNumber: 3,
    worldName: 'World 3: Citadel of Systems',
    discipline: 'fermi',
    challengeId: 'ai-datacenter-water',
    title: 'AI Data Center Water Load',
    shortDesc: 'Weekly evaporative cooling requirements for a 100MW cluster',
    difficultyBadge: 'Hardcore'
  },
  {
    levelNumber: 12,
    worldNumber: 3,
    worldName: 'World 3: Citadel of Systems',
    discipline: 'architecture',
    challengeId: 'fintech-ledger',
    title: 'Core High-Throughput Ledger',
    shortDesc: 'Immutable Event Sourcing vs ACID Relational Locking at 25k TPS',
    difficultyBadge: 'Hardcore'
  },
  {
    levelNumber: 13,
    worldNumber: 3,
    worldName: 'World 3: Citadel of Systems',
    discipline: 'fermi',
    challengeId: 'atlantic-aviation-fuel',
    title: 'Transatlantic Aviation Fuel',
    shortDesc: 'Daily metric tons of Jet-A burned over North Atlantic tracks',
    difficultyBadge: 'Hardcore'
  },
  {
    levelNumber: 14,
    worldNumber: 3,
    worldName: 'World 3: Citadel of Systems',
    discipline: 'architecture',
    challengeId: 'ride-hailing-3g',
    title: 'Scale & Resilience Mastery',
    shortDesc: 'Defend multi-region active-active failure modes under catastrophic partition',
    difficultyBadge: 'Hardcore'
  },
  {
    levelNumber: 15,
    worldNumber: 3,
    worldName: 'World 3: Citadel of Systems',
    discipline: 'lateral',
    challengeId: 'desert-package',
    title: 'The Grandmaster Riddle Trial',
    shortDesc: 'The ultimate unassisted cognitive resistance examination',
    difficultyBadge: 'Boss'
  }
];
