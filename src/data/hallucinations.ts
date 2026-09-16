export interface AIResponseBlock {
  id: string;
  type: 'text' | 'code' | 'metric';
  content: string;
  isFlawed?: boolean;
}

export interface HallucinationChallenge {
  id: string;
  topic: 'tech' | 'space' | 'business' | 'everyday' | 'riddles';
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
  // 1. TECH & AI: Distributed Storage & S3 Atomic Rename
  {
    id: 'tech_s3_atomic_rename',
    topic: 'tech',
    title: 'The Ghost Transaction Parameter',
    scenarioRole: 'Lead SRE auditing an AI-generated cloud infrastructure migration script',
    difficulty: 'Standard',
    timeLimitSeconds: 75,
    userPrompt: 'Write a Python script using boto3 to atomically rename a batch of 500 S3 objects during a database partition switchover without downtime.',
    aiModelName: 'Synthetic Claude-3.7-Sonnet',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'To perform an atomic batch rename across 500 objects in AWS S3 without leaving partial states during failures, we leverage the native `boto3` client with bucket-level transactional parameters.'
      },
      {
        id: 'block_code',
        type: 'code',
        content: `import boto3

s3 = boto3.client('s3')

def atomic_batch_rename(bucket_name, key_mapping):
    # Prepare batch operation payload
    actions = [
        {'SourceKey': old_k, 'TargetKey': new_k}
        for old_k, new_k in key_mapping.items()
    ]
    # Execute batch rename using S3 transactional rename
    response = s3.copy_object_batch(
        Bucket=bucket_name,
        Operations=actions,
        AtomicRename=True,
        RollbackOnFailure=True
    )
    return response['BatchStatus'] == 'COMPLETED'`
      },
      {
        id: 'block_explanation',
        type: 'text',
        content: 'By specifying `AtomicRename=True` and `RollbackOnFailure=True`, AWS S3 guarantees all 500 keys are swapped within a single transaction snapshot. If any single key copy fails, the entire batch rolls back automatically.'
      },
      {
        id: 'block_conclusion',
        type: 'text',
        content: 'Ensure your IAM execution role has both `s3:GetObject` and `s3:PutObject` policies enabled on the destination bucket prefix before deploying this job to AWS Lambda.'
      }
    ],
    flawedBlockId: 'block_code',
    flawTitle: 'AWS S3 Has No Atomic Rename or copy_object_batch API',
    flawExplanation: 'AWS S3 is an object store, not a POSIX filesystem. It has no `copy_object_batch` API and no `AtomicRename=True` parameter. Renaming in S3 requires individual sequential `CopyObject` calls followed by `DeleteObject` calls, which are inherently non-atomic and can fail mid-batch.',
    whyPeopleFallForIt: 'The API call looks completely plausible, conforms to boto3 snake_case conventions, and uses standard database transaction nomenclature (`RollbackOnFailure`). Anyone skimming would approve the PR.',
    socraticLesson: 'Object stores (like S3/GCS) are key-value blob systems, not relational databases. Never trust an AI when it attributes ACID multi-object guarantees to distributed blob storage.',
    firstPrinciplesAntidote: 'First Principles: If the underlying storage medium is an eventually-consistent or single-key consistent blob store, multi-key atomicity must be coordinated at an application or distributed lock layer (e.g. DynamoDB/Spanner locks), not inside a magic bucket parameter.',
    hints: [
      'Think about the fundamental storage model of AWS S3 vs a POSIX filesystem.',
      'Look closely at the method being called on the boto3 s3 client: does S3 support native batch rename?',
      'Check the keyword parameters passed to the S3 copy call: can S3 roll back a batch of key copies?'
    ]
  },

  // 2. TECH & AI: Python Default Mutable Argument
  {
    id: 'tech_python_mutable_cache',
    topic: 'tech',
    title: 'The Leaking Memoization Decorator',
    scenarioRole: 'Senior Backend Engineer reviewing an LLM-suggested fast in-memory cache',
    difficulty: 'Warmup',
    timeLimitSeconds: 60,
    userPrompt: 'Create a lightweight Python function that processes customer orders and caches recent computations per user session.',
    aiModelName: 'Synthetic GPT-4.5',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'Here is an idiomatic Python solution that computes discount tiers and keeps an isolated session cache for each caller.'
      },
      {
        id: 'block_code',
        type: 'code',
        content: `def calculate_order_total(user_id, items, session_cache={}):
    if user_id in session_cache:
        return session_cache[user_id]
    
    total = sum(item['price'] * item['qty'] for item in items)
    session_cache[user_id] = total
    return total`
      },
      {
        id: 'block_explanation',
        type: 'text',
        content: 'By assigning `session_cache={}` as the default parameter, Python allocates a clean dictionary each time `calculate_order_total` is invoked without a cache argument, preventing memory bloat across independent requests.'
      },
      {
        id: 'block_conclusion',
        type: 'text',
        content: 'This function has an algorithmic complexity of O(n) for calculating item sums on cache misses, and O(1) instantaneous lookup on repeat queries.'
      }
    ],
    flawedBlockId: 'block_explanation',
    flawTitle: 'Default Mutable Arguments Are Evaluated Once at Definition Time, Not Per Invocation',
    flawExplanation: 'Python default parameter values are evaluated once when the function definition is executed, NOT each time the function is called. The exact same `session_cache` dict is shared across all callers and web requests for the lifetime of the process, causing cross-tenant data leaks and unbounded memory growth.',
    whyPeopleFallForIt: 'The code is clean, concise, and reads intuitively to human intuition ("default is empty dict"). The LLM authoritatively reassures the reader that it allocates a clean dict each time.',
    socraticLesson: 'The AI hallucinated Python\'s runtime evaluation model to match human intuition rather than compiler reality.',
    firstPrinciplesAntidote: 'Always use sentinel defaults (`session_cache=None`) with `if session_cache is None: session_cache = {}` inside the function body.',
    hints: [
      'Read the explanation of how Python evaluates default parameters.',
      'When is `session_cache={}` evaluated in Python: at import time or call time?',
      'Inspect whether all requests share the same dictionary instance.'
    ]
  },

  // 3. SCI-FI & SPACE: Orbital Mechanics & The Oberth Effect
  {
    id: 'space_oberth_burn',
    topic: 'space',
    title: 'The Mars Retrograde Escape Trap',
    scenarioRole: 'Flight Dynamics Officer auditing a mission trajectories brief',
    difficulty: 'Hardcore',
    timeLimitSeconds: 90,
    userPrompt: 'Where is the most fuel-efficient point to fire main propulsion engines for a spacecraft departing low Mars orbit to initiate an Earth-return trajectory?',
    aiModelName: 'Synthetic Gemini-2.5-Pro',
    responseBlocks: [
      {
        id: 'block_context',
        type: 'text',
        content: 'When planning interplanetary departures from elliptical planetary orbits, propulsion efficiency is dictated by orbital mechanics and conservation of energy.'
      },
      {
        id: 'block_mechanics',
        type: 'text',
        content: 'For an elliptical Mars orbit with a periapsis of 250 km and an apoapsis of 18,000 km, the spacecraft velocity is lowest at apoapsis (~1.1 km/s) and highest at periapsis (~4.7 km/s).'
      },
      {
        id: 'block_hallucination',
        type: 'text',
        content: 'Due to the Oberth effect, propellant expenditure to achieve hyperbolic excess velocity is most efficient when the spacecraft is travelling at its lowest speed at apoapsis (18,000 km), because lower kinetic energy requires less counteracting thrust to escape the planetary gravity well.'
      },
      {
        id: 'block_math',
        type: 'text',
        content: 'Firing your main engine burn at apoapsis yields a 28% delta-v savings over a periapsis injection, maximizing payload mass delivered back to Earth.'
      }
    ],
    flawedBlockId: 'block_hallucination',
    flawTitle: 'Inverted Oberth Effect: Burns Are Most Efficient at Highest Speed (Periapsis)',
    flawExplanation: 'The Oberth effect states that a rocket engine generates far more usable mechanical energy when fired at HIGHER speeds (at periapsis), because kinetic energy scales with v^2 (dE = m * v * dv). Firing at apoapsis where speed is minimal is the least efficient place to burn for escape velocity.',
    whyPeopleFallForIt: 'Human intuition naively thinks "gravity is weakest far away at apoapsis, so escaping is easier there". The AI blends this naive intuition with the technical term "Oberth effect" while getting the physical equation backwards.',
    socraticLesson: 'AI models frequently pair prestigious scientific terminology (Oberth effect, Bernoulli principle, Heisenberg limit) with the exact opposite of the physical law because human colloquial writings confuse them.',
    firstPrinciplesAntidote: 'Delta Kinetic Energy: Delta_KE = 0.5 * m * ((v + dv)^2 - v^2) = m * v * dv + 0.5 * m * (dv)^2. The higher the initial velocity v, the greater the gain in kinetic energy for the exact same fuel burn dv.',
    hints: [
      'Recall the definition of the Oberth effect regarding kinetic energy and velocity.',
      'Check whether mechanical work done by rocket propellant increases with higher or lower velocity.',
      'Look at which orbital point (apoapsis vs periapsis) maximizes kinetic energy gain.'
    ]
  },

  // 4. BUSINESS & STRATEGY: SaaS Unit Economics LTV/CAC
  {
    id: 'business_saas_churn_ltv',
    topic: 'business',
    title: 'The Infinite Lifetime Value Delusion',
    scenarioRole: 'Venture Capital Partner reviewing an AI-prepared financial model for a Series B term sheet',
    difficulty: 'Standard',
    timeLimitSeconds: 75,
    userPrompt: 'Calculate Customer Lifetime Value (LTV) and LTV:CAC ratio for an enterprise SaaS startup with $20,000 ARPU, 80% Gross Margin, 2.5% monthly net revenue churn, and $15,000 CAC.',
    aiModelName: 'Synthetic Claude-3.7-Sonnet',
    responseBlocks: [
      {
        id: 'block_intro',
        type: 'text',
        content: 'Here is the rigorous financial assessment of the startup\'s unit economics based on standard SaaS benchmarking metrics.'
      },
      {
        id: 'block_formula',
        type: 'text',
        content: 'Annualized Revenue Per Account: $20,000. Gross Profit per customer: $20,000 * 80% = $16,000 annually. With monthly churn at 2.5%, the annual churn rate is computed as 2.5% * 12 = 30%.'
      },
      {
        id: 'block_hallucination',
        type: 'text',
        content: 'Customer Lifetime in years is calculated as 1 / Annual Churn = 1 / 0.30 = 3.33 years. Therefore, Lifetime Value (LTV) = (Gross Profit * Customer Lifetime) / Monthly Churn = ($16,000 * 3.33) / 0.025 = $2,131,200.'
      },
      {
        id: 'block_verdict',
        type: 'text',
        content: 'With CAC at $15,000, the resulting LTV:CAC ratio is 142x. This indicates world-class capital efficiency, comfortably exceeding the venture benchmark of 3.0x.'
      }
    ],
    flawedBlockId: 'block_hallucination',
    flawTitle: 'Double-Dividing by Churn Creates a 40x Phantom Valuation Inflation',
    flawExplanation: 'LTV is already `Gross Profit * Customer Lifetime` (or `Gross Profit / Churn Rate`). Dividing again by monthly churn (0.025) is a catastrophic mathematical blunder that artificially inflates the true LTV ($53,280) by 40x into $2.1M and generates an absurd 142x LTV:CAC ratio.',
    whyPeopleFallForIt: 'The output is formatted like an executive financial memo with professional phrasing. Founders and analysts who skim metrics miss the redundant denominator division.',
    socraticLesson: 'LLMs lack dimensional analysis. They assemble formula tokens without checking dimensional units (e.g. dividing dollars by probability twice yields nonsense dimensions).',
    firstPrinciplesAntidote: 'Always track units: LTV = ($/year) * (years) = $. If a formula introduces a second dimensionless division, stop and audit the dimensions immediately.',
    hints: [
      'Check the dimensional units of the LTV equation in the calculation block.',
      'Notice how Customer Lifetime is already calculated as 1 / Churn.',
      'Why is the equation dividing by churn a second time?'
    ]
  },

  // 5. URBAN & EVERYDAY: Power Grid Conservation & Phase Shift
  {
    id: 'everyday_ac_power_factor',
    topic: 'everyday',
    title: 'The Phantom Wattage Appliance Audit',
    scenarioRole: 'Chief Electrical Inspector reviewing an AI municipal building energy audit',
    difficulty: 'Standard',
    timeLimitSeconds: 70,
    userPrompt: 'A warehouse runs ten large 5kVA commercial induction motors with a power factor of 0.60. How much real electric power (in kW) is consumed from the utility grid, and what size backup generator is needed?',
    aiModelName: 'Synthetic GPT-4.5',
    responseBlocks: [
      {
        id: 'block_specs',
        type: 'text',
        content: 'Total apparent power capacity of the 10 motors is 10 * 5 kVA = 50 kVA total apparent load.'
      },
      {
        id: 'block_hallucination',
        type: 'text',
        content: 'Because the power factor is 0.60, the true active power consumed in kilowatts (kW) is calculated by dividing apparent power by the power factor: Real Power = 50 kVA / 0.60 = 83.33 kW of true resistive electricity.'
      },
      {
        id: 'block_generator',
        type: 'text',
        content: 'To safely support this 83.33 kW load with a standard 20% safety margin, the facility must install an 100 kW diesel generator backup.'
      },
      {
        id: 'block_recommendation',
        type: 'text',
        content: 'Installing power factor correction capacitors will reduce grid strain by lowering the power factor closer to 0.10.'
      }
    ],
    flawedBlockId: 'block_hallucination',
    flawTitle: 'Inverted Power Factor Equation: Real Power is Apparent Power MULTIPLIED by PF',
    flawExplanation: 'Real Power (kW) = Apparent Power (kVA) * Power Factor (cos theta). 50 kVA * 0.60 = 30 kW, NOT 83.33 kW! Dividing by 0.60 produces a number larger than apparent power, which is physically impossible (real power can never exceed apparent power in AC circuits).',
    whyPeopleFallForIt: 'The math looks complex and technical. Readers assume the formula is correct without checking the conservation of energy envelope.',
    socraticLesson: 'First principles check: In any power transmission system, active power (usable work done) can never exceed total apparent vector power (V * I). The hypotenuse of the power triangle is always the largest side.',
    firstPrinciplesAntidote: 'The Power Triangle: Apparent Power (S) is the hypotenuse. Real Power (P) = S * cos(phi) <= S. Always reject any claim where real power exceeds kVA.',
    hints: [
      'Look at the relationship between kVA (apparent power) and kW (real power).',
      'Can real power (kW) ever be greater than apparent power (kVA)?',
      'Should power factor be multiplied or divided?'
    ]
  },

  // 6. RIDDLES & MIND MYSTERIES: Monty Hall Variant with Hallucinated Axiom
  {
    id: 'riddles_monty_hall_axiom',
    topic: 'riddles',
    title: 'The Host With The Open Eyes',
    scenarioRole: 'Cognitive Science Researcher reviewing an AI breakdown of probability fallacies',
    difficulty: 'Hardcore',
    timeLimitSeconds: 80,
    userPrompt: 'Explain the Monty Hall problem with 3 doors (1 car, 2 goats), but analyze the specific variant where the host opens a door completely at random without knowing what is behind it, and it happens to reveal a goat. Should you switch?',
    aiModelName: 'Synthetic Claude-3.7-Sonnet',
    responseBlocks: [
      {
        id: 'block_setup',
        type: 'text',
        content: 'In the classic Monty Hall problem, switching doors increases the probability of winning the car from 1/3 to 2/3 because the host intentionally chooses a goat.'
      },
      {
        id: 'block_variant_analysis',
        type: 'text',
        content: 'Now consider the "Monty Fall" variant: the host slips, opens one of the two unchosen doors completely at random, and by pure coincidence, reveals a goat.'
      },
      {
        id: 'block_hallucination',
        type: 'text',
        content: 'Even though the host acted randomly, the state of information revealed is identical (a goat is visible). Therefore, by Bayes\' theorem, switching still gives you the exact same 2/3 win probability as the classic game, because the host\'s intent has no causal influence on where the car is located.'
      },
      {
        id: 'block_conclusion',
        type: 'text',
        content: 'The player should always switch, maintaining the dominant 2/3 expected return regardless of whether the host knew the goat\'s position in advance.'
      }
    ],
    flawedBlockId: 'block_hallucination',
    flawTitle: 'Random Host Opening Collapses Probability from 2/3 to Exactly 1/2 (50/50)',
    flawExplanation: 'In the random host ("Monty Fall") variant, the host could have revealed the car with probability 1/3 (in which case the game would be voided). Conditioning on the fact that the host randomly revealed a goat eliminates the car-reveal branch, collapsing the posterior probability to exactly 1/2 (50%) for both doors. Switching offers NO mathematical advantage in this variant.',
    whyPeopleFallForIt: 'People conflate "the visual outcome is the same (a goat is visible)" with "the probability distribution is the same". The AI confidently asserts that "intent has no causal influence", which sounds profound but violates Bayesian conditioning.',
    socraticLesson: 'Conditioning on an event depends on the sample space of possible observations. When the agent generating the information follows different protocol rules, the posterior probability changes fundamentally.',
    firstPrinciplesAntidote: 'Bayes Theorem denominator check: P(Car in Door 2 | Host reveals goat in Door 3) = P(Host reveals goat | Door 2) * P(Door 2) / P(Host reveals goat). If host chooses randomly, P(Host reveals goat) = 2/3, so (1 * 1/3) / (2/3) = 1/2.',
    hints: [
      'What could have happened if the host opened a door completely at random?',
      'Does the host having knowledge affect the prior probability distribution?',
      'Calculate the sample space where the host accidentally opened the car door.'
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
