// Kopiert die gebaute Seite (dist/) ins Hauptverzeichnis des Repositorys,
// aus dem GitHub Pages die Website ausliefert. Vorher erzeugte Dateien werden entfernt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(REPO, 'dist');
const MANIFEST = path.join(REPO, '.generated-files.json');
const PROTECTED = new Set(['src', '.github', '.git', 'dist', 'README.md', '.gitignore', '.generated-files.json']);

if (!fs.existsSync(DIST)) { console.error('dist/ fehlt – zuerst "node src/build.mjs" ausführen.'); process.exit(1); }

const previous = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : [];
for (const entry of previous) {
  if (PROTECTED.has(entry)) continue;
  fs.rmSync(path.join(REPO, entry), { recursive: true, force: true });
}
const entries = fs.readdirSync(DIST);
for (const entry of entries) {
  if (PROTECTED.has(entry)) continue;
  fs.cpSync(path.join(DIST, entry), path.join(REPO, entry), { recursive: true });
}
fs.writeFileSync(MANIFEST, JSON.stringify(entries.sort(), null, 2) + '\n');
console.log(`Veröffentlicht: ${entries.length} Einträge im Hauptverzeichnis.`);
