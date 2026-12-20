// Out-of-office auto-reply: the delegate has already taken over.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Revision: exact candidate line, deterministic single-line output.
const ENTRY = "Out until Monday. My auto-reply is in charge; it has already declined two meetings, approved my leave, and promoted itself.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || (existsSync('/output') ? '/output' : '.');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + '\n', 'utf-8');
console.log(ENTRY);
