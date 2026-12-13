// Next 16.3 on Windows exports nested segment paths with backslashes.
// The static router requests the same segments as dot-separated filenames.
import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';

if (process.platform === 'win32') {
  for (const entry of readdirSync('out', { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.txt')) continue;
    const source = join(entry.parentPath, entry.name);
    const parts = source.split(sep);
    const start = parts.findIndex(part => part.startsWith('__next.'));
    if (start < 0 || start === parts.length - 1) continue;
    const target = join(...parts.slice(0, start), parts.slice(start).join('.'));
    if (!existsSync(target)) copyFileSync(source, target);
  }
}
