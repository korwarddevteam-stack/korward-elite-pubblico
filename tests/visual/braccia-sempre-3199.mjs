#!/usr/bin/env node
/* GUARDIANO giro 3199 · PO-3426 «Riesci a risolvere definitivamente la questione braccia??» (Antonio, 27/12). UN CONTROLLO SOLO per le braccia di tutto il gioco, contro i limiti di un
   braccio vero (lib/braccio-vero.mjs, fonti li').
   A · tutti i gesti delle clip e delle esultanze, su un corpo isolato: nessuno oltre i limiti, salvo l'elenco dichiarato in braccia-dichiarate-3199.json (movimenti registrati da persone vere
       appena oltre la tolleranza) e mai peggio di quanto dichiarato.
   B · tutte le scene fuori partita: ogni persona, disegnata, per 14 secondi; una causa conta se supera i 12 gradi per piu' del 4% del tempo (sotto e' un passaggio di posa).
   C · nessun avambraccio che si avvita da solo: a braccio fermo la torsione non cambia di oltre 25 gradi fra inizio e fine.
   Una scena o un gesto non misurato e' ROSSO. Braccio rosso __CPM_NO_G3198 (senza regola unica) su un campione: devono cadere A, B e C.
   Uso: node braccia-sempre-3199.mjs [--dichiara per riscrivere l'elenco A] · CPM_SOLO=A|B */
import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const { fuori, NOMI } = await import('./lib/braccio-vero.mjs'); const { TUTTE, misuraScena } = await import('./braccia-scene-3199.mjs');
const F = 'braccia-dichiarate-3199.json', DIC = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F)) : {}, SENZA = { gala: 'solo presentatori, altro corpo', gala3: 'solo presentatori, altro corpo', sorteggio: 'nessuna persona', aereo: 'nessuna persona' };
const gesti = (flag, filtro) => { fs.rmSync('out/g3197/censimento.json', { force: true }); spawnSync('node', ['braccia-censimento-3197.mjs', filtro], { env: { ...process.env, CPM_FLAG: flag }, timeout: 600000 }); try { return JSON.parse(fs.readFileSync('out/g3197/censimento.json')); } catch (e) { return []; } };
const giudicaA = (R, minimo) => { const ko = [], tutti = {}; if (R.length < minimo) ko.push(`A: solo ${R.length} gesti misurati`); for (const g of R) { if (!g.m) { ko.push(`A ${g.nome}: non misurato`); continue; } const v = {}; for (const m of g.m) for (const k of ['l', 'r']) for (const [c, z] of fuori(m[k])) v[c] = Math.max(v[c] || 0, Math.round(z));
    for (const c in v) { (tutti[g.nome] = tutti[g.nome] || {})[c] = v[c]; const d = (DIC[g.nome] || {})[c] || 0; if (v[c] > d + 3) ko.push(`A ${g.nome}: ${NOMI[c]} +${v[c]}°${d ? ` (dichiarato ${d})` : ''}`); } } return { ko, tutti }; };
const scene = async (nomi, flag) => { const srv = await startServer(), b = await launchBrowser(), ko = [], coda = nomi.slice(); let n = 0, pers = 0; const una = async k => { let r = null; for (let i = 0; i < 2 && !(r && r.letture > 100); i++) r = await misuraScena(b, srv.address().port, k, 14, flag); return r; };
  await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const k = coda.shift(), r = await una(k); if (!(r.letture > 100)) { if (!SENZA[k]) ko.push(`B ${k}: non misurata (${r.err || 'nessuna persona'})`); continue; } n++; pers += r.persone; for (const e of r.E) if (e[1] > 12 && e[2] > 0.04) ko.push(`B ${k}: ${e[0]} +${e[1]}° per il ${Math.round(e[2] * 100)}% del tempo`); for (const e of r.deriva) ko.push(`C ${k}: ${e[0]} si avvita di ${e[1]}°`); } }));
  await b.close(); srv.close(); return { ko, n, pers }; };
const SOLO = process.env.CPM_SOLO || 'AB'; let ko = [];
if (SOLO.includes('A')) { const R = gesti('', '.'), g = giudicaA(R, 140); if (process.argv.includes('--dichiara')) { fs.writeFileSync(F, JSON.stringify(g.tutti, null, 1) + '\n'); console.log('dichiarati', Object.keys(g.tutti).length); process.exit(0); } ko.push(...g.ko); console.log(`A verde: ${R.length} gesti, ${Object.keys(g.tutti).length} dichiarati oltre la tolleranza, ${g.ko.length} fuori`); }
if (SOLO.includes('B')) { const s = await scene(TUTTE, []); ko.push(...s.ko); console.log(`B/C verde: ${s.n} scene, ${s.pers} persone, ${s.ko.length} fuori`); }
const ra = SOLO.includes('A') ? giudicaA(gesti('__CPM_NO_G3198', '^(base|mixamo)/'), 20).ko.filter(x => !/misurat/.test(x)) : null, rb = SOLO.includes('B') ? (await scene(['presentazione', 'fisio', 'vita.nascita'], ['__CPM_NO_G3198'])).ko.filter(x => !/misurata/.test(x)) : null;
if (ra) console.log('A rosso:', ra.length, 'fuori', ra.slice(0, 4).join(' · ')); if (rb) console.log('B/C rosso:', rb.join(' · '));
const cade = (!ra || ra.length >= 5) && (!rb || (rb.some(x => x[0] === 'B') && rb.some(x => x[0] === 'C')));
for (const k of ko) console.log('  ' + k); console.log(!ko.length && cade ? '✅ braccia-sempre-3199 VERDE (e il rosso cade)' : `❌ braccia-sempre-3199 ROSSO: ${ko.length ? ko.length + ' braccia fuori' : 'il braccio rosso non cade'}`); process.exit(!ko.length && cade ? 0 : 1);
