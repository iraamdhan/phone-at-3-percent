import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const line = "My phone hit 3% and suddenly every charger in the house is on a spiritual retreat.";
writeFileSync(join(out, 'entry.txt'), line + "\n");
