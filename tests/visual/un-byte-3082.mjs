#!/usr/bin/env node
/* [giro 3082 · PO-3309] GUARDIANO «il testo del programma sta in memoria a un byte per carattere, e dice le stesse cose».
   Costruisce il sito due volte (senza browser): com'era (CPM_NO_G3082=1) e com'e'. VERDE se
     1. nel gioco e nelle librerie costruite nessun carattere supera 255 (ne basta uno e il motore usa due byte per tutti);
     2. il codice e' lo stesso: stesse stringhe, stessi testi, stesse espressioni regolari (valori letti da Babel, uno per uno, in ordine);
     3. compresso sul filo non pesa piu' dell'1,5% in piu';
     4. il braccio com'era fallisce il punto 1 (la prova guarda davvero).
   CPM_ROSSO3082=1: il braccio verde si costruisce com'era, il guardiano deve uscire rosso. In fondo dist-web/ resta quella giusta. */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(QUI, '../..'), DIR = path.join(ROOT, 'dist-web');
const Babel = createRequire(import.meta.url)('@babel/standalone');
const costruisci = (vecchio) => { const env = { ...process.env }; delete env.CPM_NO_G3082; if (vecchio) env.CPM_NO_G3082 = '1';
  execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, env, stdio: ['ignore', 'ignore', 'inherit'] });
  const o = {}; for (const p of ['app', 'lib']) { const f = fs.readdirSync(DIR).filter(x => (p === 'app' ? /^app[12]?-[0-9a-f]{12}\.js$/ : /^lib-[0-9a-f]{12}\.js$/).test(x)).sort(); if (!(f.length === 1 || (p === 'app' && f.length === 2))) throw new Error(p + ': ' + f.length + ' file');
    /* [giro 3039] il gioco puo' uscire in due file (app1 + app2): si giudicano insieme; il nome di app2 scritto in app1 dipende dal contenuto di app2, quindi si toglie dal confronto */
    o[p] = f.map(x => fs.readFileSync(path.join(DIR, x), 'utf8')).join(';\n').replace(/app2-[0-9a-f]{12}\.js/g, 'app2-X.js'); } return o; };
const fuori = s => (s.match(/[^\x00-\xff]/g) || []).length;
const sciogli = s => s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
const valori = code => { const o = []; let nodi = 0;
  Babel.transform(code, { ast: false, code: false, compact: true, comments: false, sourceType: 'script', plugins: [() => ({ visitor: { Program(p) { const giro = n => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { for (const x of n) giro(x); return; } if (typeof n.type !== 'string') return; nodi++;
    if (n.type === 'StringLiteral' || n.type === 'DirectiveLiteral') o.push('s' + sciogli(n.value)); else if (n.type === 'TemplateElement') o.push('t' + n.value.cooked); else if (n.type === 'RegExpLiteral') { new RegExp(n.pattern, n.flags); o.push('r' + sciogli(n.pattern) + '/' + n.flags); } else if (n.type === 'Identifier') o.push('i' + n.name); else if (n.type === 'NumericLiteral') o.push('n' + n.value);
    for (const k in n) if (k !== 'loc' && k !== 'extra' && k !== 'start' && k !== 'end' && k !== 'type') giro(n[k]); }; giro(p.node); } } })] });
  return { o, nodi }; };
const guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const R = costruisci(true), V = costruisci(!!process.env.CPM_ROSSO3082);
for (const p of ['app', 'lib']) {
  ok(fuori(V[p]) === 0, `${p}: caratteri oltre 255 ${fuori(V[p])} (prima ${fuori(R[p])}) · in memoria ${((V[p].length * (fuori(V[p]) ? 2 : 1)) / 1e6).toFixed(1)} MB (prima ${(R[p].length * 2 / 1e6).toFixed(1)})`);
  ok(fuori(R[p]) > 0, `${p}: com'era i caratteri oltre 255 ci sono (${fuori(R[p])})`);
  const a = valori(R[p]), b = valori(V[p]); let d = -1; for (let i = 0; i < Math.max(a.o.length, b.o.length); i++) if (a.o[i] !== b.o[i]) { d = i; break; }
  ok(d < 0 && a.nodi === b.nodi && a.o.length > 1000, `${p}: stesso codice, ${a.o.length} valori e ${a.nodi} nodi confrontati` + (d < 0 ? '' : ` · primo diverso: ${JSON.stringify((a.o[d] || '').slice(0, 80))} / ${JSON.stringify((b.o[d] || '').slice(0, 80))}`));
}
const gz = x => zlib.gzipSync(x.app).length + zlib.gzipSync(x.lib).length, g0 = gz(R), g1 = gz(V);
ok(g1 <= g0 * 1.015, `sul filo (gzip) ${(g0 / 1024) | 0} -> ${(g1 / 1024) | 0} KB`);
if (process.env.CPM_ROSSO3082) costruisci(false);
console.log(guai.length ? `ROSSO: ${guai.length} · ${guai[0]}` : 'VERDE: un byte per carattere, stesso codice');
process.exit(guai.length ? 1 : 0);
