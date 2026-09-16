# CLAUDE.md — Developer and Agent Operating Guide for BrainGym

Welcome to the **BrainGym** repository. This document serves as the single source of truth for CLI commands, codebase layout, conventions, and architectural invariants.

---

## 🚀 Key Commands

### Web Arena (Frontend)
```bash
# Start Vite development server (hot reload, http://localhost:3000)
npm run dev

# Typecheck and build production bundle for GitHub Pages
npm run build

# Preview the production build locally
npm run preview

# Run TypeScript typecheck without emitting files
npm run lint
```

### CLI Game Engine
```bash
# Launch interactive terminal workout mode
npm run cli
```

### Git & Deployment
```bash
# Verify git status and commits
git status
git log -n 5 --oneline
```

---

## 🏛️ Codebase Architecture

```
BrainGym/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions -> GitHub Pages deployment
├── bin/
│   ├── braingym.js             # Executable CLI launcher
│   └── cli.ts                  # Interactive terminal game engine (Node.js readline)
├── src/
│   ├── assets/                 # SVGs and branding graphics
│   ├── components/
│   │   ├── Header.tsx          # Top navigation bar, streak tracker, sound toggle, settings
│   │   ├── ModeSelector.tsx    # 3-discipline card selection (Fermi, Lateral, Architecture)
│   │   ├── FermiArena.tsx      # Step-by-step math decomposition, confidence, scale comparison
│   │   ├── LateralArena.tsx    # Clue ladder, question/arbiter log, deduction verification
│   │   ├── ArchitectureArena.tsx # Trade-off matrix, failure-mode analysis, radar scoring
│   │   ├── ScoreModal.tsx      # Multi-dimensional score breakdown & shareable card
│   │   ├── SettingsModal.tsx   # Audio settings & optional BYOK AI API key (Gemini/OpenAI)
│   │   └── PhilosophyModal.tsx # The Cognitive Atrophy Manifesto (why BrainGym matters)
│   ├── data/
│   │   └── challenges.ts       # Rich offline challenge bank with ground-truth decompositions
│   ├── services/
│   │   └── evaluator.ts        # Algorithmic offline arbiter + optional BYOK AI live evaluator
│   ├── utils/
│   │   └── audio.ts            # Procedural Web Audio API sound synthesizer (zero audio assets)
│   ├── App.tsx                 # Core application controller & state machine
│   ├── index.css               # Tailwind CSS entry & custom micro-animations
│   └── main.tsx                # React DOM 18 mount point
├── AGENTS.md                   # Constitution, tone rules & AI Judge scoring rubrics
├── CLAUDE.md                   # Developer operational manual (this file)
├── CONTRIBUTING.md             # Guidelines for PRs and adding new challenges
├── LICENSE                     # MIT License (Harshit Agarwal)
├── ROADMAP.md                  # Milestone tracking across Phases 1-3
├── README.md                   # Project landing documentation & architectural diagrams
├── package.json                # Project dependencies and executable scripts
├── tailwind.config.js          # Tailwind CSS design system configuration
├── tsconfig.json               # TypeScript compiler options
└── vite.config.ts              # Vite build setup with GitHub Pages base path
```

---

## 🎨 Design System Principles (2026 Light Theme)

- **Canvas Background**: Crisp `#f8fafc` (slate-50). Clean, airy, zero ocular fatigue.
- **Card Surfaces**: Pure `#ffffff` panels with subtle ring borders (`ring-1 ring-slate-200/80`) and crisp shadows (`shadow-card` transitioning to `shadow-card-hover`).
- **Discipline Accent Colors**:
  - 🧮 **Fermi Speed Drills**: Emerald (`emerald-600` / `emerald-50`)
  - 🧩 **Lateral Conundrums**: Violet (`indigo-600` / `indigo-50`)
  - ⚖️ **Architecture Showdowns**: Amber (`amber-600` / `amber-50`)
- **Typography**: Inter for UI text and JetBrains Mono for numbers, formulas, and terminal elements.
- **Audio Sensory Feedback**: Procedural Web Audio for clicks, chimes, gavel strikes, and fanfares.

---

## 🛡️ Coding Guidelines & Invariants

1. **Zero External API Requirement**: The web app and CLI must remain 100% playable offline out of the box. Any LLM API connection must be strictly optional (BYOK).
2. **Deterministic Mathematical Evaluators**: Fermi order-of-magnitude calculations must follow standard logarithmic ratio error curves.
3. **Immutability & State Discipline**: Challenge states and question logs are immutable append-only arrays.
4. **Accessible Semantics**: Keyboard-navigable inputs, ARIA labels, legible contrast, and haptic audio cues.
