export interface MemoryItem {
  id: string;
  label: string;
  icon: string;
  gridX: number; // 0-indexed column
  gridY: number; // 0-indexed row
  sequenceOrder: number; // 1-indexed order for sequence mode
  description: string;
}

export interface MemoryChallenge {
  id: string;
  topic: 'everyday' | 'business' | 'riddles' | 'tech' | 'space';
  title: string;
  scenarioRole: string;
  difficulty: 'Warmup' | 'Standard' | 'Hardcore';
  type: 'matrix' | 'sequence';
  gridSize: 4; // 4x4 matrix
  exposureTimeSeconds: number;
  items: MemoryItem[];
  mnemonicTitle: string;
  mnemonicTechnique: string;
  mnemonicExplanation: string;
  cognitiveInsight: string;
}

export const MEMORY_CHALLENGES: MemoryChallenge[] = [
  // 1. EVERYDAY: Breakfast Cafe Order Tray
  {
    id: 'everyday_cafe_tray',
    topic: 'everyday',
    title: 'The Morning Cafe Table Tray',
    scenarioRole: 'Barista delivering a 5-item order across a 4x4 table seating layout without a notepad',
    difficulty: 'Warmup',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 3.5,
    items: [
      { id: 'item_coffee', label: 'Hot Espresso', icon: '☕', gridX: 0, gridY: 0, sequenceOrder: 1, description: 'Seat 1: Top-Left' },
      { id: 'item_croissant', label: 'Almond Croissant', icon: '🥐', gridX: 2, gridY: 0, sequenceOrder: 2, description: 'Seat 2: Top-Middle' },
      { id: 'item_juice', label: 'Fresh Orange Juice', icon: '🍊', gridX: 1, gridY: 2, sequenceOrder: 3, description: 'Seat 3: Center-Left' },
      { id: 'item_pancakes', label: 'Maple Pancakes', icon: '🥞', gridX: 3, gridY: 2, sequenceOrder: 4, description: 'Seat 4: Center-Right' },
      { id: 'item_donut', label: 'Glazed Donut', icon: '🍩', gridX: 2, gridY: 3, sequenceOrder: 5, description: 'Seat 5: Bottom-Center' }
    ],
    mnemonicTitle: 'Spatial Chunking & Visual Triads',
    mnemonicTechnique: 'Chunking & Geometric Anchoring',
    mnemonicExplanation: 'Group the 5 food items into two simple spatial chunks: a Top Breakfast Pair (Coffee at [0,0] and Croissant at [2,0]) and a Bottom Sweet Triangle (Juice at [1,2], Pancakes at [3,2], and Donut at [2,3]). Remembering two geometric shapes is 3x easier than 5 isolated coordinates.',
    cognitiveInsight: 'Working memory in the prefrontal cortex naturally maxes out at 4 items. Chunking into geometric clusters compresses information, preventing digital amnesia.'
  },

  // 2. TRAVEL: Airport Gate Connections
  {
    id: 'travel_airport_gates',
    topic: 'everyday',
    title: 'The International Airport Terminal',
    scenarioRole: 'Flight attendant memorizing boarding gates across the terminal terminal board',
    difficulty: 'Standard',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 3.5,
    items: [
      { id: 'flight_london', label: 'London Flight', icon: '🇬🇧', gridX: 0, gridY: 1, sequenceOrder: 1, description: 'Gate A2' },
      { id: 'flight_tokyo', label: 'Tokyo Flight', icon: '🇯🇵', gridX: 3, gridY: 0, sequenceOrder: 2, description: 'Gate B1' },
      { id: 'flight_paris', label: 'Paris Flight', icon: '🇫🇷', gridX: 1, gridY: 3, sequenceOrder: 3, description: 'Gate C4' },
      { id: 'flight_ny', label: 'New York Flight', icon: '🇺🇸', gridX: 3, gridY: 3, sequenceOrder: 4, description: 'Gate D4' }
    ],
    mnemonicTitle: 'Cardinal Direction Anchoring',
    mnemonicTechnique: 'Compass Point Mapping',
    mnemonicExplanation: 'Map the terminal grid to compass points: Tokyo is Northeast (top-right), London is West (middle-left), Paris is South (bottom-middle), and New York is Southeast (bottom-right). Using cardinal directions taps into innate navigation networks.',
    cognitiveInsight: 'Spatial orientation and memory share the entorhinal cortex (grid cells and place cells). Grounding items in geographic compass coordinates triggers instant spatial recall.'
  },

  // 3. EVERYDAY: Secret Recipe Sequence
  {
    id: 'everyday_recipe_sequence',
    topic: 'everyday',
    title: 'The Master Chef Sauce Steps',
    scenarioRole: 'Cook preparing an artisan glaze step-by-step from memory during a dinner rush',
    difficulty: 'Warmup',
    type: 'sequence',
    gridSize: 4,
    exposureTimeSeconds: 3.0,
    items: [
      { id: 'step_butter', label: 'Melt Butter', icon: '🧈', gridX: 0, gridY: 1, sequenceOrder: 1, description: 'Step 1: Pan base' },
      { id: 'step_garlic', label: 'Brown Garlic', icon: '🧄', gridX: 1, gridY: 1, sequenceOrder: 2, description: 'Step 2: Aromatic sizzle' },
      { id: 'step_herbs', label: 'Chop Fresh Herbs', icon: '🌿', gridX: 2, gridY: 1, sequenceOrder: 3, description: 'Step 3: Herb infusion' },
      { id: 'step_honey', label: 'Drizzle Wild Honey', icon: '🍯', gridX: 3, gridY: 1, sequenceOrder: 4, description: 'Step 4: Sweet reduction' }
    ],
    mnemonicTitle: 'Causal Story Linking (Narrative Method)',
    mnemonicTechnique: 'Sensory Story Chain',
    mnemonicExplanation: 'Link steps into a sensory micro-story: "First yellow BUTTER melts, then pungent GARLIC sizzles, green HERBS fall in, and golden HONEY glazes it sweet". The brain remembers sensory narrative chains with near 100% accuracy.',
    cognitiveInsight: 'Hippocampal episodic memory is biologically built for causal stories. Turning abstract sequences into sensory story beats bypasses digital reliance.'
  },

  // 4. EVERYDAY: Supermarket Express Basket
  {
    id: 'everyday_grocery_basket',
    topic: 'everyday',
    title: 'The Supermarket Express Run',
    scenarioRole: 'Shopper picking up 5 essential groceries without looking at a phone screen',
    difficulty: 'Standard',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 3.5,
    items: [
      { id: 'groc_apples', label: 'Honeycrisp Apples', icon: '🍎', gridX: 0, gridY: 0, sequenceOrder: 1, description: 'Produce section' },
      { id: 'groc_milk', label: 'Fresh Milk', icon: '🥛', gridX: 3, gridY: 0, sequenceOrder: 2, description: 'Dairy cooler' },
      { id: 'groc_bread', label: 'Artisan Bread', icon: '🍞', gridX: 1, gridY: 2, sequenceOrder: 3, description: 'Bakery aisle' },
      { id: 'groc_eggs', label: 'Farm Fresh Eggs', icon: '🥚', gridX: 2, gridY: 3, sequenceOrder: 4, description: 'Egg shelf' },
      { id: 'groc_coffee', label: 'Roasted Coffee', icon: '☕', gridX: 0, gridY: 3, sequenceOrder: 5, description: 'Coffee aisle' }
    ],
    mnemonicTitle: 'The Method of Loci (Memory Palace)',
    mnemonicTechnique: 'Room Walking Technique',
    mnemonicExplanation: 'Imagine walking into a grocery store: You immediately grab Apples at the entrance door [0,0], walk right to the cold Milk fridge [3,0], smell the Bread in the center aisle [1,2], pick up Eggs on the bottom rack [2,3], and grab Coffee at the checkout [0,3].',
    cognitiveInsight: 'The Method of Loci is the world\'s oldest and most proven memory technique. Associating items with a walk through a physical space activates the hippocampus directly.'
  },

  // 5. APTITUDE: Rhythmic Digit & Keypad Sequence
  {
    id: 'aptitude_keypad_cadence',
    topic: 'riddles',
    title: 'The Rhythmic Keypad Passcode',
    scenarioRole: 'Agent memorizing a 5-step emergency sequence using acoustic cadence',
    difficulty: 'Hardcore',
    type: 'sequence',
    gridSize: 4,
    exposureTimeSeconds: 4.0,
    items: [
      { id: 'key_star', label: 'Gold Star', icon: '⭐', gridX: 0, gridY: 0, sequenceOrder: 1, description: 'Step 1: First sign' },
      { id: 'key_bell', label: 'Silver Bell', icon: '🔔', gridX: 2, gridY: 0, sequenceOrder: 2, description: 'Step 2: Chime tone' },
      { id: 'key_gem', label: 'Emerald Gem', icon: '💎', gridX: 3, gridY: 2, sequenceOrder: 3, description: 'Step 3: Core jewel' },
      { id: 'key_flame', label: 'Torch Flame', icon: '🔥', gridX: 1, gridY: 3, sequenceOrder: 4, description: 'Step 4: Bright light' },
      { id: 'key_key', label: 'Brass Key', icon: '🗝️', gridX: 0, gridY: 2, sequenceOrder: 5, description: 'Step 5: Vault unlock' }
    ],
    mnemonicTitle: 'Phonological Cadence & Accentuation',
    mnemonicTechnique: 'Acoustic Rhythm Chunking',
    mnemonicExplanation: 'Chant the sequence in a 2-2-1 musical meter: "STAR-Bell... GEM-Flame... KEY!" The brain\'s phonological loop retains acoustic rhythms far longer than dry visual images alone.',
    cognitiveInsight: 'The phonological loop in the working memory system is highly durable. Rhythm and meter insulate short-term memory against distractions.'
  }
];

export function getMemoryChallenges(topic?: string): MemoryChallenge[] {
  if (!topic || topic === 'all') {
    return MEMORY_CHALLENGES;
  }
  const filtered = MEMORY_CHALLENGES.filter(c => c.topic === topic);
  return filtered.length > 0 ? filtered : MEMORY_CHALLENGES;
}

export function getMemoryById(id: string): MemoryChallenge | undefined {
  return MEMORY_CHALLENGES.find(c => c.id === id);
}
