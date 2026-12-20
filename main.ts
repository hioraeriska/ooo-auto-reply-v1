// Out-of-office auto-reply: the auto-reply has already taken over.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Revision: exact candidate line, deterministic single-line output.
const ENTRY = "Out until Monday. My auto-reply is in charge; it has already declined two meetings, approved my leave, and promoted itself.";
const ENTRY_FILENAME = "entry.txt";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILENAME), ENTRY + '\n', 'utf-8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || (existsSync('/output') ? '/output' : '.');
writeEntry(outDir);
console.log(ENTRY);
