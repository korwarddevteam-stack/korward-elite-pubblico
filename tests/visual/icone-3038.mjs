// [giro 3038 · PO-3265] Le icone dell'app arrivano prima della Home (manifest + guscio del service worker): erano PNG salvati
//   senza compressione buona (325 KB l'una, due uguali da 512). Ora sono ricompresse SENZA PERDITA: gli stessi pixel, meta' peso.
//   Il guardiano controlla tre cose: pixel identici all'originale (impronta dei pixel RGBA), peso sotto il tetto, e che i PNG
//   si aprano. Rosso: CPM_ROSSO=1 giudica le icone del commit precedente al giro (pixel uguali, peso oltre il tetto) -> deve vederle rosse (e allora esce 0).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { PNG } from 'pngjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const ROSSO = process.env.CPM_ROSSO === '1';
const BASE = '3ee964be'; // commit del giro 3008, con le icone di prima
const ICONE = {
  'icon-512.png': { px: 'aa63b20ac887eecbbd0ed7978931cbca61efb603a7d3927ac7f527cc1549614b', tetto: 170000 },
  'icon-maskable-512.png': { px: 'aa63b20ac887eecbbd0ed7978931cbca61efb603a7d3927ac7f527cc1549614b', tetto: 170000 },
  'icon-192.png': { px: '37bbe3db2a9e689873b0a33ec5be3812675e1ffad8a1f7d8a63f4e1d1b813878', tetto: 32000 },
};
const leggi = f => ROSSO ? execFileSync('git', ['show', `${BASE}:${f}`], { cwd: ROOT, maxBuffer: 1 << 24 }) : fs.readFileSync(path.join(ROOT, f));
let rossi = 0;
for (const [f, a] of Object.entries(ICONE)) {
  const buf = leggi(f);
  let png; try { png = PNG.sync.read(buf); } catch (e) { console.log(`✗ ${f}: non si apre (${e.message})`); rossi++; continue; }
  // pngjs da' sempre RGBA 8 bit, qualunque sia il tipo di colore salvato
  const h = crypto.createHash('sha256').update(png.data).digest('hex');
  const okPx = h === a.px, okPeso = buf.length <= a.tetto;
  console.log(`${okPx && okPeso ? '✓' : '✗'} ${f}: ${png.width}x${png.height} · ${buf.length} B (tetto ${a.tetto}) · pixel ${okPx ? 'identici' : 'DIVERSI'}`);
  if (!okPx || !okPeso) rossi++;
}
console.log(`${ROSSO ? 'braccio rosso (icone di prima)' : 'braccio verde'}: ${rossi ? 'ROSSO' : 'VERDE'} (${rossi} icone fuori)`);
// il braccio rosso riesce se VEDE le icone di prima fuori tetto
process.exit(ROSSO ? (rossi ? 0 : 1) : (rossi ? 1 : 0));
