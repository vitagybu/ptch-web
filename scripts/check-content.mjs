// Warns about unfinished content before a build. Never fails the build.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const hits = [];
for (const file of walk('src/content')) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (/DOPLNIT/.test(line)) hits.push(`  ${file}:${i + 1}  ${line.trim()}`);
  });
}
if (hits.length) {
  console.warn(`\n⚠  ${hits.length} placeholder(s) "DOPLNIT" still in content:\n${hits.join('\n')}\n`);
} else {
  console.log('✓ No placeholders left in content.');
}
