#!/usr/bin/env node
/* [giro 2748 · PO-2975] GUARDIANO: «CONDUCI PALLA AL PIEDE E TIRA» A PASSO D'UOMO. L'eroe arrivava a 12 u/s (45 km/h) alla fine della conduzione e il tiro lo
   inchiodava a 2,9 u/s. Partite vere (semi 814 hl 2, 816 hl 1) col testimone __CPM_W2748 (posizione dell'eroe a ogni fotogramma): velocita' massima in conduzione
   e velocita' all'inizio del tiro (il passo del calcio e' 3-4 u/s: piu' si arriva forte, piu' la frenata e' secca).
   Verde: mai oltre 9,8 u/s in conduzione, tiro cominciato fra 3,5 e 7,5 u/s, conduzione di almeno 9 u. Rosso (__CPM_NO_G2748): oltre 11 u/s e tiro sopra 9.
   Dal giro 2762 le due partite si giocano coi punti di tiro di prima (__CPM_NO_G2762), per avere una conduzione lunga da misurare.
   Tempo finto di film-1700: non dipende dal carico del banco. Uso: node conduzione-2748.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'co2748-'));
const film = (nome, seme, hl, flags) => new Promise(ok => { const out = path.join(TMP, nome); fs.mkdirSync(out);
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_POLITICA: 'shot', CPM_HL: String(hl), CPM_OGNI: '9999', CPM_ARRAY: '__CPM_W2748', CPM_FLAGS: flags } });
  const t = setTimeout(() => p.kill(), 400000); p.on('exit', () => { clearTimeout(t); try { ok(JSON.parse(fs.readFileSync(path.join(out, 'array.json')))); } catch (e) { ok([]); } }); });
/* campioni [scena, x, z, dt, tiro partito, avversario piu' vicino, costruzione in corso] */
const misura = A => { const L = A.filter(a => a[0] === (A[A.length - 1] || [])[0]); let max = 0, tiro = null, da = null, a = null;
  for (let i = 1; i < L.length; i++) { const p = L[i - 1], q = L[i], v = Math.hypot(q[1] - p[1], q[2] - p[2]) / Math.max(p[3], 1e-3);
    if (p[6]) { max = Math.max(max, v); if (da == null) da = p[1]; a = q[1]; } else if (tiro == null && q[4]) tiro = v; }
  return tiro == null || da == null ? null : { max: +max.toFixed(1), tiro: +tiro.toFixed(1), strada: +(a - da).toFixed(1) }; };
const una = async br => {
  const fl = '__CPM_NO_G2762' + (br === 'rosso' ? ',__CPM_NO_G2748' : '') /* dal giro 2762 in queste due partite la conduzione e' di 5-6 u (si tira da piu' lontano): qui serve quella lunga */, L = (await Promise.all([[814, 2], [816, 1]].map(([s, h]) => film(br + s, s, h, fl)))).map(misura).filter(Boolean);
  const ok = L.length === 2 && L.every(x => br === 'verde' ? x.max <= 9.8 && x.tiro >= 3.5 && x.tiro <= 7.5 && x.strada >= 9 : x.max >= 11 && x.tiro > 9);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ${L.length} conduzioni · ${L.map(x => `massima ${x.max} u/s, inizio del tiro ${x.tiro} u/s, strada ${x.strada} u`).join(' · ')}${L.length < 2 ? ' · NON GIUDICATO' : ''}`);
  return ok;
};
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
fs.rmSync(TMP, { recursive: true, force: true });
console.log(ko ? '❌ conduzione-2748 ROSSO' : "✅ conduzione-2748: la conduzione che finisce col tiro si corre a passo d'uomo"); process.exit(ko ? 1 : 0);
