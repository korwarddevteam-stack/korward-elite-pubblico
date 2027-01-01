#!/usr/bin/env node
/* COSTRUISCE assets/lingua/en.js = dizionario (tools/lingua/diz/*.json, italiano → inglese) + motore (tools/lingua/motore.js).
   Uso: node tools/lingua-build.mjs [--check]   (--check: non scrive, esce 1 se il file non e' aggiornato) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'tools/lingua/diz');
const D = {}; let errori = 0;
const slot = s => new Set([...s.matchAll(/\{(\w+)(?:\|[^{}]*)?#?\}/g)].map(m => m[1]));
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort())
  for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')))) {
    if (typeof v !== 'string' || !v) { console.error(f, 'voce vuota:', k); errori++; continue; }
    const a = slot(k); for (const x of slot(v)) if (!a.has(x)) { console.error(f, `valore {${x}} che non c'e' in italiano:`, k, '→', v); errori++; }
    if (v !== k) D[k] = v; else delete D[k]; /* i file dopo correggono quelli prima */
  }
if (errori) process.exit(1);

/* [giro 4150] parole che nel dizionario stanno solo dalla parte italiana: il motore le ricavava a ogni avvio (stessa regola di motore.js, ramo else) */
const en = new Set(), ita = new Set(), PAROLA = /[a-zà-ùA-ZÀ-Ù]+/g;
for (const k in D) for (const w of D[k].toLowerCase().match(PAROLA) || []) en.add(w);
for (const k in D) for (const w of k.match(PAROLA) || []) if (w.length > 1 && w === w.toLowerCase() && !en.has(w)) ita.add(w);

const js = '/* generato da tools/lingua-build.mjs: non modificare a mano */\nwindow.__CPM_EN=' + JSON.stringify(D) + ';\nwindow.__CPM_ITA=' + JSON.stringify([...ita].join(' ')) + ';\n' + fs.readFileSync(path.join(ROOT, 'tools/lingua/motore.js'), 'utf8');
const out = path.join(ROOT, 'assets/lingua/en.js');
if (process.argv.includes('--check')) { const ok = fs.existsSync(out) && fs.readFileSync(out, 'utf8') === js; console.log(ok ? 'en.js aggiornato' : 'en.js DA RIFARE: node tools/lingua-build.mjs'); process.exit(ok ? 0 : 1); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, js);
console.log(Object.keys(D).length, 'messaggi ·', (js.length / 1024) | 0, 'KB');
