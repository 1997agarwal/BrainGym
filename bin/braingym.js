#!/usr/bin/env node
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Spawn tsx to run the TypeScript CLI directly
const cliPath = join(__dirname, 'cli.ts');
const child = spawn('npx', ['tsx', cliPath], { stdio: 'inherit' });

child.on('exit', (code) => {
  process.exit(code || 0);
});
