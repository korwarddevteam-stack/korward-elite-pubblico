#!/usr/bin/env node
/* [giro 2747 · PO-2974] GUARDIANO: IL DIFENSORE CHE CHIUDE NELLA COSTRUZIONE CORRE COME UN UOMO. Dalla seconda caccia larga (semi 811-818): 17 azioni su 46 col
   marcatore a 13 u/s (49 km/h). Due partite vere (semi 812 e 815) col testimone __CPM_W2747: per ogni scena velocita' massima del marcatore e distanza finale dal suo punto.
   Verde: mai oltre 10 u/s (38 km/h) e marcatore al suo posto (entro 1,5 u) quando si sceglie, almeno 3 scene giudicate. Rosso (__CPM_NO_G2747): almeno una scena oltre 12 u/s.
   Il tempo e' quello finto di film-1700: il risultato non dipende dal carico del banco. Uso: node marcatore-2747.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ma2747-'));
const film = (nome, seme, flags) => new Promise(ok => { const out = path.join(TMP, nome); fs.mkdirSync(out);
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_POLITICA: 'pass', CPM_HL: '3', CPM_OGNI: '9999', CPM_ARRAY: '__CPM_W2747', CPM_FLAGS: flags } });
  const t = setTimeout(() => p.kill(), 400000); p.on('exit', () => { clearTimeout(t); try { ok(JSON.parse(fs.readFileSync(path.join(out, 'array.json')))); } catch (e) { ok([]); } }); });
const una = async br => {
  const fl = br === 'rosso' ? '__CPM_NO_G2747' : '', L = (await Promise.all([812, 815].map(s => film(br + s, s, fl)))).flat().filter(x => x.n > 20);
  const v = Math.max(0, ...L.map(x => x.v)), f = Math.max(0, ...L.map(x => x.f)), ok = L.length >= 3 && (br === 'verde' ? v <= 10 && f <= 1.5 : v >= 12);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ${L.length} scene · velocita' massima del marcatore ${L.map(x => x.v).join(' ')} u/s · distanza finale dal suo punto ${L.map(x => x.f).join(' ')} u${L.length < 3 ? ' · NON GIUDICATO' : ''}`);
  return ok;
};
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
fs.rmSync(TMP, { recursive: true, force: true });
console.log(ko ? '❌ marcatore-2747 ROSSO' : "✅ marcatore-2747: il difensore che chiude corre a velocita' umana"); process.exit(ko ? 1 : 0);
