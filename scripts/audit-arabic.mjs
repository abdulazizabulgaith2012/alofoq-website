// Audit script: prints every string literal containing Arabic-script characters,
// so bilingual content can be proofread in one pass. Run: node scripts/audit-arabic.mjs
import { readFileSync } from 'node:fs';
import { globSync } from 'node:fs';

const files = globSync('src/data/**/*.ts');
const arabicRe = /[\u0600-\u06FF]/;
let count = 0;

for (const file of files.sort()) {
	const text = readFileSync(file, 'utf8');
	const lines = text.split('\n');
	lines.forEach((line, i) => {
		if (arabicRe.test(line)) {
			count++;
			console.log(`${file}:${i + 1}: ${line.trim()}`);
		}
	});
}
console.log(`\n--- ${count} lines containing Arabic ---`);