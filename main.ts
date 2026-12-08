// One Packet, One Genius Upgrade — make.fun entry (Node 22, standard library only).
// Your program writes one text to /output/entry.txt: one vivid sentence, 1 to 180
// characters, naming the single best real-world upgrade for instant noodles.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Swirl a knob of miso butter through the steaming broth until it turns silky, fragrant and nutty, lifting instant noodles into a ramen-shop bowl.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): one sentence, 1-180 chars.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.split('.').filter(Boolean).length !== 1) {
  throw new Error(`Entry must be one sentence of 1-180 characters, got ${ENTRY.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`Wrote ${ENTRY.length}-character entry to ${join(out, 'entry.txt')}`);
console.log(`Entry length: ${ENTRY.length} chars (gate: 1-180, one sentence).`);
