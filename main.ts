import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const messageParts = [
  "Sorry I'm late; ",
  'my car installed a software update overnight ',
  'and spent the first 40 minutes of my commute ',
  'installing features.',
];
const message = messageParts.join('');
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), message, 'utf8');
