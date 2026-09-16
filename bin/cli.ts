#!/usr/bin/env node
import * as readline from 'readline';
import { FERMI_CHALLENGES, LATERAL_CHALLENGES, ARCHITECTURE_CHALLENGES } from '../src/data/challenges.js';
import { evaluateFermi, evaluateLateralQuestion, evaluateLateralHypothesis, evaluateArchitecture } from '../src/services/evaluator.js';

// ANSI colors for clean terminal formatting
const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  red: '\x1b[31m',
  bgBlue: '\x1b[44m',
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(promptText: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(promptText, (answer) => {
      resolve(answer.trim());
    });
  });
}

function clearScreen() {
  process.stdout.write('\x1b[2J\x1b[0f');
}

function printHeader() {
  console.log(`
${c.cyan}${c.bold}======================================================================${c.reset}
${c.magenta}${c.bold}     🧠  BRAINGYM — DAILY COGNITIVE RESISTANCE TERMINAL  🧠           ${c.reset}
${c.dim}        Counteracting AI-Induced Neural & Cognitive Atrophy           ${c.reset}
${c.cyan}${c.bold}======================================================================${c.reset}
`);
}

async function runFermi() {
  clearScreen();
  printHeader();
  console.log(`${c.green}${c.bold}[ 🧮 FERMI SPEED DRILLS ]${c.reset}\n`);

  FERMI_CHALLENGES.forEach((item, idx) => {
    console.log(`  ${c.bold}${idx + 1}.${c.reset} ${item.title} ${c.dim}(${item.category} • ${item.difficulty})${c.reset}`);
  });

  const choiceStr = await ask(`\nSelect drill (1-${FERMI_CHALLENGES.length}) or 'b' for back: `);
  if (choiceStr.toLowerCase() === 'b') return;
  const idx = parseInt(choiceStr, 10) - 1;
  const challenge = FERMI_CHALLENGES[idx] || FERMI_CHALLENGES[0];

  clearScreen();
  printHeader();
  console.log(`${c.green}${c.bold}DRILL: ${challenge.title}${c.reset}`);
  console.log(`${c.yellow}${challenge.prompt}${c.reset}\n`);
  console.log(`${c.dim}${challenge.context}${c.reset}\n`);

  console.log(`${c.bold}Step 1: Enter your reasoning steps / assumptions.${c.reset}`);
  console.log(`${c.dim}(Type each assumption and press Enter. Enter 'done' when ready to estimate)${c.reset}`);

  const assumptions: string[] = [];
  while (true) {
    const step = await ask(`  [Step ${assumptions.length + 1}]: `);
    if (!step || step.toLowerCase() === 'done') break;
    assumptions.push(step);
  }

  const estimateStr = await ask(`\n${c.bold}Step 2: Enter your final estimate (in ${challenge.unit}): ${c.reset}`);
  const estimateNum = parseFloat(estimateStr.replace(/,/g, ''));

  const result = evaluateFermi(estimateNum, assumptions, challenge);

  console.log(`\n${c.cyan}${c.bold}------------------- ARBITER VERDICT -------------------${c.reset}`);
  console.log(`Score:            ${c.bold}${result.totalScore} / 100${c.reset} [${c.magenta}${result.grade}${c.reset}]`);
  console.log(`Accuracy Score:   ${result.accuracyScore} / 50 (Factor error: ${result.factorError.toFixed(1)}x)`);
  console.log(`Decomposition:    ${result.decompositionScore} / 30`);
  console.log(`Sanity Check:     ${result.sanityScore} / 20`);
  console.log(`\n${c.bold}Ground Truth:${c.reset}   ${challenge.displayTarget}`);
  console.log(`\n${c.yellow}Critique:${c.reset}        ${result.critique}`);
  console.log(`\n${c.dim}Fun Fact:         ${challenge.funFact}${c.reset}`);
  console.log(`${c.cyan}${c.bold}-------------------------------------------------------${c.reset}`);

  await ask('\nPress Enter to return to main menu...');
}

async function runLateral() {
  clearScreen();
  printHeader();
  console.log(`${c.magenta}${c.bold}[ 🧩 LATERAL THINKING CONUNDRUMS ]${c.reset}\n`);

  LATERAL_CHALLENGES.forEach((item, idx) => {
    console.log(`  ${c.bold}${idx + 1}.${c.reset} ${item.title} ${c.dim}(${item.difficulty})${c.reset}`);
  });

  const choiceStr = await ask(`\nSelect conundrum (1-${LATERAL_CHALLENGES.length}) or 'b' for back: `);
  if (choiceStr.toLowerCase() === 'b') return;
  const idx = parseInt(choiceStr, 10) - 1;
  const challenge = LATERAL_CHALLENGES[idx] || LATERAL_CHALLENGES[0];

  clearScreen();
  printHeader();
  console.log(`${c.magenta}${c.bold}CONUNDRUM: ${challenge.title}${c.reset}\n`);
  console.log(`"${c.bold}${challenge.scenario}${c.reset}"\n`);
  console.log(`${c.dim}The Arbiter will answer YES, NO, or IRRELEVANT to your questions.`);
  console.log(`Type 'SOLVE' at any time to propose your final solution.${c.reset}\n`);

  let qCount = 0;
  while (true) {
    const q = await ask(`\n${c.cyan}[Q${qCount + 1}] Ask Yes/No or 'SOLVE': ${c.reset}`);
    if (q.toUpperCase() === 'SOLVE') {
      const hypothesis = await ask(`\n${c.bold}Explain the complete solution / what actually happened: ${c.reset}`);
      const evalResult = evaluateLateralHypothesis(hypothesis, qCount, challenge);
      
      console.log(`\n${c.cyan}${c.bold}------------------- ARBITER VERDICT -------------------${c.reset}`);
      console.log(`Score:          ${c.bold}${evalResult.totalScore} / 100${c.reset} [${c.magenta}${evalResult.grade}${c.reset}]`);
      console.log(`Correct:        ${evalResult.isCorrect ? c.green + 'YES' : c.red + 'INCOMPLETE'}${c.reset}`);
      console.log(`\n${c.bold}True Reality:${c.reset}   ${challenge.solution}`);
      console.log(`\n${c.yellow}Critique:${c.reset}      ${evalResult.critique}`);
      console.log(`${c.cyan}${c.bold}-------------------------------------------------------${c.reset}`);
      break;
    }

    if (!q) continue;
    qCount++;
    const res = evaluateLateralQuestion(q, challenge);
    let color = c.dim;
    if (res.answer === 'YES') color = c.green;
    else if (res.answer === 'NO') color = c.red;
    else if (res.answer === 'SOLVED') color = c.yellow;

    console.log(`  -> Arbiter: ${c.bold}${color}${res.answer}${c.reset}`);
    console.log(`  ${c.dim}${res.arbiterNote}${c.reset}`);
  }

  await ask('\nPress Enter to return to main menu...');
}

async function runArchitecture() {
  clearScreen();
  printHeader();
  console.log(`${c.yellow}${c.bold}[ ⚖️ ARCHITECTURE TRADE-OFF SHOWDOWNS ]${c.reset}\n`);

  ARCHITECTURE_CHALLENGES.forEach((item, idx) => {
    console.log(`  ${c.bold}${idx + 1}.${c.reset} ${item.title} ${c.dim}(${item.difficulty})${c.reset}`);
  });

  const choiceStr = await ask(`\nSelect showdown (1-${ARCHITECTURE_CHALLENGES.length}) or 'b' for back: `);
  if (choiceStr.toLowerCase() === 'b') return;
  const idx = parseInt(choiceStr, 10) - 1;
  const challenge = ARCHITECTURE_CHALLENGES[idx] || ARCHITECTURE_CHALLENGES[0];

  clearScreen();
  printHeader();
  console.log(`${c.yellow}${c.bold}DILEMMA: ${challenge.title}${c.reset}\n`);
  console.log(`${challenge.scenario}\n`);
  console.log(`${c.bold}Constraints:${c.reset}`);
  challenge.scaleAndConstraints.constraints.forEach(con => console.log(`  • ${con}`));
  console.log(`\n${c.bold}Available Architectural Patterns:${c.reset}`);
  challenge.options.forEach((opt, optIdx) => {
    console.log(`  ${c.bold}[${optIdx + 1}] ${opt.name}${c.reset} (${opt.tag})`);
    console.log(`      ${c.dim}${opt.description}${c.reset}`);
  });

  const optChoice = await ask(`\nChoose your pattern (1-${challenge.options.length}): `);
  const selectedOpt = challenge.options[parseInt(optChoice, 10) - 1] || challenge.options[0];

  const rationale = await ask(`\n${c.bold}Explain your strategic rationale for choosing ${selectedOpt.name}:${c.reset}\n> `);
  const failure = await ask(`\n${c.bold}How will you handle severe failure modes & stampedes under load?:${c.reset}\n> `);

  const evalResult = evaluateArchitecture(
    selectedOpt.id,
    rationale,
    ['High performance under constraints'],
    ['Operational complexity'],
    failure,
    challenge
  );

  console.log(`\n${c.cyan}${c.bold}------------------- ARBITER VERDICT -------------------${c.reset}`);
  console.log(`Score:          ${c.bold}${evalResult.totalScore} / 100${c.reset} [${c.magenta}${evalResult.grade}${c.reset}]`);
  console.log(`Radar Breakdown: Constraints: ${evalResult.radarScores.constraintAdherence}/20 | Tradeoffs: ${evalResult.radarScores.tradeoffDepth}/20 | Failures: ${evalResult.radarScores.failureModeAnticipation}/20`);
  console.log(`\n${c.bold}Consensus Industry Architecture:${c.reset}\n${challenge.expertVerdict}`);
  console.log(`\n${c.yellow}Anti-Pattern Warning:${c.reset}\n${challenge.antiPattern}`);
  console.log(`${c.cyan}${c.bold}-------------------------------------------------------${c.reset}`);

  await ask('\nPress Enter to return to main menu...');
}

async function showManifesto() {
  clearScreen();
  printHeader();
  console.log(`${c.bold}THE COGNITIVE ATROPHY MANIFESTO${c.reset}\n`);
  console.log(`
When pocket calculators became ubiquitous, humanity ceased performing mental
arithmetic. Today, as generative AI drafts our sentences and solves our problems,
we risk something far more dangerous: the atrophy of active human reasoning.

If we delegate sentence curation, dimensional math, and first-principles deduction
to AI for the smallest daily tasks, human cognition will face structural atrophy
over the next 10 years.

BrainGym is the antidote: high-intensity resistance training for the mind.
Train daily. Think independently.
`);
  await ask('Press Enter to return to main menu...');
}

async function main() {
  while (true) {
    clearScreen();
    printHeader();
    console.log(`Select a mental workout mode:\n`);
    console.log(`  ${c.green}${c.bold}1.${c.reset} 🧮 Fermi Speed Drills      ${c.dim}(Quantitative Intuition)${c.reset}`);
    console.log(`  ${c.magenta}${c.bold}2.${c.reset} 🧩 Lateral Conundrums      ${c.dim}(Divergent Deduction)${c.reset}`);
    console.log(`  ${c.yellow}${c.bold}3.${c.reset} ⚖️ Architecture Showdowns  ${c.dim}(Systems Synthesis)${c.reset}`);
    console.log(`  ${c.cyan}${c.bold}4.${c.reset} 📜 Read The Manifesto      ${c.dim}(Why BrainGym exists)${c.reset}`);
    console.log(`  ${c.dim}5. 🚪 Exit${c.reset}\n`);

    const ans = await ask('Enter choice (1-5): ');
    if (ans === '1') await runFermi();
    else if (ans === '2') await runLateral();
    else if (ans === '3') await runArchitecture();
    else if (ans === '4') await showManifesto();
    else if (ans === '5' || ans.toLowerCase() === 'exit' || ans.toLowerCase() === 'q') {
      console.log(`\n${c.green}Stay sharp! Keep exerting cognitive resistance.${c.reset}\n`);
      rl.close();
      process.exit(0);
    }
  }
}

main().catch((err) => {
  console.error('CLI Error:', err);
  rl.close();
  process.exit(1);
});
