import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const headline = 'Crypto Dies at 17; Funeral Home Insists on Cash';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), headline, 'utf8');
