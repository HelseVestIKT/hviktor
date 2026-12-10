// Kopierer JSON-filene og eventuelle files/-maler for schematics til dist.
// Erstatter copyfiles, som bruker glob 7 og ikke virker med minimatch 11.
import { cpSync, existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const src = 'schematics';
const dist = '../../dist/hviktor-lib';

for (const file of ['collection.json', 'package.json']) {
  cpSync(join(src, file), join(dist, src, file));
}

for (const name of readdirSync(src)) {
  const dir = join(src, name);
  if (!statSync(dir).isDirectory()) continue;

  const schema = join(dir, 'schema.json');
  if (existsSync(schema)) cpSync(schema, join(dist, schema));

  const files = join(dir, 'files');
  if (existsSync(files)) cpSync(files, join(dist, files), { recursive: true });
}

writeFileSync(join(dist, '.npmignore'), '');
