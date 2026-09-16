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
  topic: 'tech' | 'space' | 'business' | 'everyday' | 'riddles';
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
  // 1. TECH: Distributed Microservices Topology
  {
    id: 'tech_topology_matrix',
    topic: 'tech',
    title: 'The Outage Topology Map',
    scenarioRole: 'Staff Incident Commander mapping critical dependencies during a data-center network split',
    difficulty: 'Standard',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 3.5,
    items: [
      { id: 'item_gateway', label: 'API Gateway', icon: '🌐', gridX: 0, gridY: 0, sequenceOrder: 1, description: 'Edge entrypoint' },
      { id: 'item_auth', label: 'OAuth Token Service', icon: '🔑', gridX: 2, gridY: 0, sequenceOrder: 2, description: 'Stateless session validator' },
      { id: 'item_redis', label: 'Redis Cluster', icon: '⚡', gridX: 1, gridY: 2, sequenceOrder: 3, description: 'In-memory L2 cache' },
      { id: 'item_kafka', label: 'Kafka Ingestion Topic', icon: '📨', gridX: 3, gridY: 2, sequenceOrder: 4, description: 'Event pipeline buffer' },
      { id: 'item_spanner', label: 'Spanner Primary DB', icon: '🏛️', gridX: 2, gridY: 3, sequenceOrder: 5, description: 'Globally consistent ACID store' }
    ],
    mnemonicTitle: 'Spatial Chunking & Visual Triads',
    mnemonicTechnique: 'Chunking & Geometric Anchoring',
    mnemonicExplanation: 'Rather than trying to memorize 5 disconnected server names, group them into geometric clusters: a Top Transit Pair (Gateway at [0,0] and Auth at [2,0]) and a Bottom Triangle (Redis at [1,2], Kafka at [3,2], and DB at [2,3]). The brain processes 2 geometric chunks much faster than 5 raw coordinates.',
    cognitiveInsight: 'Working memory in the prefrontal cortex holds only 4 items natively. Chunking into geometric patterns compresses information, preventing cognitive overflow.'
  },

  // 2. TECH: Zero-Downtime Deployment Sequence
  {
    id: 'tech_canary_sequence',
    topic: 'tech',
    title: 'The Blue/Green Canary Pipeline',
    scenarioRole: 'Release Lead executing a nuclear hotfix rollout without automated rollbacks',
    difficulty: 'Warmup',
    type: 'sequence',
    gridSize: 4,
    exposureTimeSeconds: 3.0,
    items: [
      { id: 'step_drain', label: 'Drain Connections', icon: '🛑', gridX: 0, gridY: 1, sequenceOrder: 1, description: 'Graceful TCP termination' },
      { id: 'step_schema', label: 'Run Additive Migration', icon: '📜', gridX: 1, gridY: 1, sequenceOrder: 2, description: 'Non-breaking schema updates' },
      { id: 'step_canary', label: 'Deploy 5% Canary', icon: '🐤', gridX: 2, gridY: 1, sequenceOrder: 3, description: 'Shadow traffic verification' },
      { id: 'step_cutover', label: '100% Traffic Cutover', icon: '🚀', gridX: 3, gridY: 1, sequenceOrder: 4, description: 'Full traffic switch' }
    ],
    mnemonicTitle: 'The Narrative Hook (Story Method)',
    mnemonicTechnique: 'Causal Story Linking',
    mnemonicExplanation: 'Link sequential tasks into a vivid mental micro-story: "First the dam DRAINS (🛑), then the stone is WRITTEN (📜), a small CANARY is released (🐤), and finally the ROCKET launches (🚀)". A causal story bridges procedural memory and prevents sequence inversion.',
    cognitiveInsight: 'Hippocampal episodic memory is naturally wired for causal narrative chains, transforming dry technical operations into effortless recall.'
  },

  // 3. SPACE: Orbital Trajectory Waypoints
  {
    id: 'space_orbital_matrix',
    topic: 'space',
    title: 'The Lagrange Satellite Constellation',
    scenarioRole: 'Deep Space Navigation Director locating telemetry beacons in orbit',
    difficulty: 'Hardcore',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 4.0,
    items: [
      { id: 'orb_earth', label: 'Earth Low Orbit', icon: '🌍', gridX: 0, gridY: 3, sequenceOrder: 1, description: 'Departure staging' },
      { id: 'orb_moon', label: 'Lunar Gateway', icon: '🌕', gridX: 1, gridY: 1, sequenceOrder: 2, description: 'Gravity assist anchor' },
      { id: 'orb_l2', label: 'James Webb L2 Beacon', icon: '🔭', gridX: 3, gridY: 0, sequenceOrder: 3, description: 'Deep field observatory' },
      { id: 'orb_relay', label: 'Deep Space Relay 4', icon: '📡', gridX: 3, gridY: 3, sequenceOrder: 4, description: 'Hyperbolic receiver' },
      { id: 'orb_mars', label: 'Mars Insertion Node', icon: '🔴', gridX: 2, gridY: 0, sequenceOrder: 5, description: 'Atmospheric aero-braking' },
      { id: 'orb_sun', label: 'Solar Wind Monitor', icon: '☀️', gridX: 0, gridY: 0, sequenceOrder: 6, description: 'Radiation warning sensor' }
    ],
    mnemonicTitle: 'The Method of Loci (Memory Palace)',
    mnemonicTechnique: 'Spatial Grid Anchoring',
    mnemonicExplanation: 'Anchor the grid to the 4 corners of a familiar room: Top-Left is the window (Sun ☀️), Top-Right is the ceiling telescope (L2 🔭), Bottom-Left is the door (Earth 🌍), and Bottom-Right is the desk radio (Relay 📡). The remaining items fill the hallway in between.',
    cognitiveInsight: 'Ancient Greek orators memorized hours of speeches using the Method of Loci. By exploiting the brain\'s massive spatial navigation cortex, recall accuracy jumps by 300%.'
  },

  // 4. BUSINESS: Supply Chain Logistics Nodes
  {
    id: 'business_supply_matrix',
    topic: 'business',
    title: 'Global Supply Chain Distribution',
    scenarioRole: 'Chief Operations Officer inspecting cold-chain fulfillment hubs under threat of disruption',
    difficulty: 'Standard',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 3.5,
    items: [
      { id: 'biz_factory', label: 'Primary Foundry', icon: '🏭', gridX: 0, gridY: 2, sequenceOrder: 1, description: 'Silicon wafer fabrication' },
      { id: 'biz_airport', label: 'Air Freight Hub', icon: '✈️', gridX: 1, gridY: 0, sequenceOrder: 2, description: 'Express cold freight' },
      { id: 'biz_port', label: 'Deep Water Port', icon: '🚢', gridX: 3, gridY: 1, sequenceOrder: 3, description: 'Bulk container logistics' },
      { id: 'biz_warehouse', label: 'Robotic Fulfillment', icon: '📦', gridX: 2, gridY: 3, sequenceOrder: 4, description: 'Automated picking depot' },
      { id: 'biz_retail', label: 'Flagship Stores', icon: '🏬', gridX: 0, gridY: 0, sequenceOrder: 5, description: 'End-customer retail' }
    ],
    mnemonicTitle: 'Dual Coding (Visual + Phonetic)',
    mnemonicTechnique: 'Dual Coding Association',
    mnemonicExplanation: 'Pair each visual icon with a sound or action: Factory THUMPS at [0,2], Plane WHOOSHES at [1,0], Ship HORNS at [3,1]. Storing both acoustic and visual traces creates dual pathways in the brain, so if one memory trace fades, the other retrieves it.',
    cognitiveInsight: 'Paivio\'s Dual Coding Theory proves that encoding information both visually and acoustically expands working memory retention by utilizing distinct brain hemispheres.'
  },

  // 5. URBAN: Critical Infrastructure Grid
  {
    id: 'everyday_metro_matrix',
    topic: 'everyday',
    title: 'Metropolitan Grid Substations',
    scenarioRole: 'Chief Civil Engineer routing power during an extreme weather emergency',
    difficulty: 'Warmup',
    type: 'matrix',
    gridSize: 4,
    exposureTimeSeconds: 3.0,
    items: [
      { id: 'grid_substation', label: 'North Substation', icon: '⚡', gridX: 1, gridY: 0, sequenceOrder: 1, description: 'High voltage transformer' },
      { id: 'grid_water', label: 'Water Treatment Plant', icon: '💧', gridX: 3, gridY: 1, sequenceOrder: 2, description: 'Municipal filtration' },
      { id: 'grid_hospital', label: 'Central Hospital', icon: '🏥', gridX: 1, gridY: 2, sequenceOrder: 3, description: 'Emergency trauma center' },
      { id: 'grid_metro', label: 'Metro Transit Hub', icon: '🚇', gridX: 2, gridY: 3, sequenceOrder: 4, description: 'Underground rail hub' }
    ],
    mnemonicTitle: 'Cardinal Direction Anchoring',
    mnemonicTechnique: 'Compass Point Mapping',
    mnemonicExplanation: 'Map the grid to a compass: Power is North (⚡ at top), Water is East (💧 on right), Hospital is South-Central (🏥), and Transit is South-East (🚇). Compass mapping activates geographic orientation networks in the brain.',
    cognitiveInsight: 'Spatial orientation and memory share the entorhinal cortex (grid cells and place cells). Grounding abstract entities into cardinal coordinates speeds recall.'
  },

  // 6. RIDDLES: Alchemical Sigil Sequence
  {
    id: 'riddles_sigil_sequence',
    topic: 'riddles',
    title: 'The Vault of Lost Sigils',
    scenarioRole: 'Cryptographer decoding an ancient geometric cipher from memory',
    difficulty: 'Hardcore',
    type: 'sequence',
    gridSize: 4,
    exposureTimeSeconds: 4.0,
    items: [
      { id: 'sigil_fire', label: 'Ignis Flame', icon: '🔥', gridX: 0, gridY: 0, sequenceOrder: 1, description: 'First elemental catalyst' },
      { id: 'sigil_water', label: 'Aqua Depths', icon: '🌊', gridX: 2, gridY: 0, sequenceOrder: 2, description: 'Purifying solvent' },
      { id: 'sigil_crystal', label: 'Prism Crystal', icon: '💎', gridX: 3, gridY: 2, sequenceOrder: 3, description: 'Harmonic resonance core' },
      { id: 'sigil_wind', label: 'Zephyr Spiral', icon: '🌪️', gridX: 1, gridY: 3, sequenceOrder: 4, description: 'Dynamic acceleration vector' },
      { id: 'sigil_key', label: 'Aether Key', icon: '🗝️', gridX: 0, gridY: 2, sequenceOrder: 5, description: 'The final vault unfastener' }
    ],
    mnemonicTitle: 'Rhythmic Cadence & Accentuation',
    mnemonicTechnique: 'Acoustic Rhythm Grouping',
    mnemonicExplanation: 'Chant the sequence with a rhythmic meter: "FIRE-Water... CRYSTAL-Wind... KEY!" Grouping into a 2-2-1 acoustic beat leverages the auditory loop in working memory, allowing you to replay the cadence in your head.',
    cognitiveInsight: 'The phonological loop is the most durable component of working memory. Rhythmic cadence prevents memory decay during distractors.'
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
