# CONTRIBUTING.md — Contributing to BrainGym

Thank you for your interest in contributing to **BrainGym**! We are building an open-source sanctuary for human intellect in an era of automated cognition.

---

## 🛠️ Code of Conduct & Philosophy

1. **Human Intellect First**: We value solutions, drills, and contributions crafted with genuine human insight. If you use AI to draft PRs, rigorously review, curate, and verify every single line.
2. **Quality Over Quantity**: We prefer 3 exceptionally well-calibrated Fermi drills or Lateral conundrums over 50 shallow, formulaic ones.
3. **Deterministic Testing**: Every new challenge must include clear ground-truth bounds, acceptable factor margins, or canonical deduction paths.

---

## 📋 Adding New Challenges

All challenges reside in [`src/data/challenges.ts`](src/data/challenges.ts).

### 1. Adding a Fermi Speed Drill
Must conform to the `FermiChallenge` interface:
```typescript
{
  id: "unique-fermi-slug",
  title: "Short descriptive title",
  prompt: "The exact question to estimate",
  context: "Background information or framing",
  category: "Everyday" | "Urban" | "Aviation" | "Tech" | "Science",
  difficulty: "Easy" | "Medium" | "Hard",
  trueValue: 125000,           // Ground-truth numerical value
  unit: "units / year",        // Human-readable unit
  toleranceOrders: 1.0,        // Allowed order-of-magnitude factor
  sampleDecomposition: [       // Canonical step-by-step logic
    { step: "Population or base pool", value: "3,000,000" },
    { step: "Incidence or adoption rate", value: "2%" },
    { step: "Frequency per year", value: "1.5 times" }
  ],
  funFact: "Enlightening tidbit about the real-world statistic"
}
```

### 2. Adding a Lateral Thinking Conundrum
Must conform to the `LateralChallenge` interface:
```typescript
{
  id: "unique-lateral-slug",
  title: "Title of the riddle",
  scenario: "The counter-intuitive story / situation",
  solution: "The full underlying explanation",
  coreClue: "The single pivotal breakthrough realization",
  canonicalQuestions: [
    { question: "Was it daylight?", answer: "YES" | "NO" | "IRRELEVANT" },
    ...
  ],
  hints: ["Progressive hint 1", "Progressive hint 2"]
}
```

### 3. Adding an Architecture Trade-off Showdown
Must conform to the `ArchitectureChallenge` interface:
```typescript
{
  id: "unique-arch-slug",
  title: "High-stakes dilemma title",
  context: "Real-world operational scenario and scale",
  constraints: ["Constraint 1 (e.g. 3G latency)", "Constraint 2 (e.g. 50k QPS)"],
  options: [
    { name: "Option A", summary: "Brief overview", pros: [...], cons: [...] },
    { name: "Option B", summary: "Brief overview", pros: [...], cons: [...] }
  ],
  rubricFocus: ["Scalability", "Fault Tolerance", "Operational Simplicity", "Latency", "Cost"],
  expertSynthesis: "The balanced, real-world consensus verdict"
}
```

---

## 💻 Local Development Workflow

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/1997agarwal/BrainGym.git
   cd BrainGym
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Test the CLI engine:
   ```bash
   npm run cli
   ```
5. Run lint & typechecks before committing:
   ```bash
   npm run lint
   npm run build
   ```
6. Submit a clean, concise Pull Request targeting `main`.
