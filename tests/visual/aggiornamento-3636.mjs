#!/usr/bin/env node
/* [giro 3636 · PO-3863] GUARDIANO — COLORI DI GIACCHE E PANTALONI, CALZETTONI E GESTI RESTANO SUL TELEFONO DOPO UN AGGIORNAMENTO

   DA DOVE VIENE. Richiesta del PO del 28/12 («il caricamento e' molto lento, a volte diversi secondi»). I tre magazzini del telefono (giri 3478, 3319, 3320)
   avevano la versione del gioco nella chiave: a ogni versione nuova si svuotavano e la prima partita rifaceva tutto, anche se il disegno era lo stesso.

   COSA GIUDICA.
     S · (statico) l'impronta di ognuno dei tre copre TUTTE le funzioni di modulo che il pittore usa: chi ne aggiunge una deve metterla in _firma3636 o qui
         fra quelle dichiarate senza effetto sul disegno.
     A · percorso vero fino all'ingresso in campo, poi lo stesso gioco riaperto con un'ALTRA versione: tutti e tre riprendono, e rifanno al massimo un decimo;
     B · ogni ripresa ha la stessa impronta bit per bit di cio' che era stato fatto con la versione prima;
     C · impronta diversa del pittore: niente si riprende (si altera _somma2976/_calza1745/_lenta2317 nella pagina della seconda apertura).
   «Non giudicato» = rosso. BRACCIO ROSSO (CPM_ROSSO=1): __CPM_NO_G3636 acceso, A fallisce. C gira solo nel braccio verde.
     CPM_CHROME=… node aggiornamento-3636.mjs [CPM_ROSSO=1]                                                                                    */
import fs from 'node:fs'; import { createRequire } from 'node:module';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', KO = [], qui = new URL('.', import.meta.url).pathname, require = createRequire(import.meta.url);
// S
const NEUTRE = { trame: '_DR3737 _FA3737 _SOTTO3636 _chiave3478 _salta3478 _g3478 _g3034 _CPM_TEST _M3478 GAME_VERSION _prendi3478 _presa3574 _MU3574 _W3574 THREE _posa3574 _MASC573 _TIENI1521 _W3478 _imp3319 _PELLE2908 _W3635 _RIC3635 _FILA3635 _metti3478 _apri3478',
  calze: '_SOTTO3636 _chiave3319 _g3319 _g3034 _CPM_TEST _chiave3034 _M3034 _M3478 GAME_VERSION THREE _C3452 _prendi3319 _M3319 _TIENI1521 _W3319 _imp3319 _chiave3452 _GAMBE1745 _prendi3452 _metti3452 CAP3452 _banco3452 _metti3319 _apri3319 _gid74 _W3452', gesti: 'THREE CHIAVI570' };
const FERMA = new Set(['_firma3636', '_chiave3034']); // la firma e la chiave vecchia (solo braccio rosso) non si seguono
if (!ROSSO) { const B = require('@babel/standalone'), html = fs.readFileSync(qui + '../../CARRIER-MANAGER-AV.html', 'utf8'), a = html.indexOf('<script type="text/babel"'), code = html.slice(html.indexOf('>', a) + 1, html.lastIndexOf('</script>'));
  B.registerPlugin('dip3636', () => ({ visitor: { Program(p) { const top = p.scope.bindings, trova = R => { let q = top[R] && top[R].path; if (!q) p.traverse({ VariableDeclarator(d) { if (d.node.id.name === R) { q = d; d.stop(); } } }); return q; };
    const usa = q => { const S = new Set(); q.traverse({ ReferencedIdentifier(r) { const n = r.node.name; if (top[n] && r.scope.getBinding(n) === top[n]) S.add(n); } }); return S; };
    const firma = usa(trova('_firma3636'));
    for (const [k, R] of [['trame', ['_trama573']], ['calze', ['_socksTex061', '_impronta3577', '_calza1745']], ['gesti', ['_sterzata570v', '_rifai3320']]]) { const vis = new Set(), segui = q => { if (!q) { KO.push('S · ' + k + ': pittore non trovato'); return; } for (const n of usa(q)) if (!vis.has(n)) { vis.add(n); if (!FERMA.has(n)) segui(top[n].path); } }; R.forEach(r => segui(trova(r)));
      const N = new Set(NEUTRE[k].split(' ')), fuori = [...vis].filter(n => !firma.has(n) && !N.has(n) && !FERMA.has(n)); console.log(`  S · ${k}: ${vis.size} nomi usati, ${fuori.length} fuori dall'impronta`); if (fuori.length) KO.push(`S · ${k}: fuori dall'impronta ${fuori.slice(0, 6).join(' ')}`); } } } }));
  B.transform(code, { plugins: ['dip3636'], presets: ['react'], code: false, compact: false }); }
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8'), srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const AV = /^[^A-Za-z]*(Salta la guida|Continua|Gioca vs|Gioca la partita|Ingresso in campo|Non ora|Rimanda a dopo|Ho capito|Chiudi|Diplomatico)/i;
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
async function partita(cambia, scrivi) { const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.route('**/CARRIER-MANAGER-AV.html*', async rt => { const r = await rt.fetch(); let t = await r.text(); for (const [x, y] of cambia) { const n = t.replace(x, y); if (n === t) throw new Error('niente da cambiare: ' + x); t = n; } await rt.fulfill({ response: r, body: t }); });
  await page.addInitScript(([s, r]) => { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-match-speed', '1'); window.__CPM_W3283 = 1; if (r) window.__CPM_NO_G3636 = 1; }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__CPM_W3478 && document.getElementById('root').children.length > 0, null, { timeout: 120000 });
  await page.evaluate(() => { for (const k of ['__CPM_W3478', '__CPM_W3319', '__CPM_W3320']) window[k].imp = []; }); await sleep(3500);
  const ult = {}, T0 = Date.now(); let ok = false; while (Date.now() - T0 < 150000) { const W = await page.evaluate(() => window.__CPM_I3283 ? { ...window.__CPM_I3283 } : null).catch(() => null); if (W && W.f > 10 && W.s > 1) { ok = true; break; }
    if (!W) { const m = await page.evaluate(src => { const R = new RegExp(src, 'i'); for (const e of document.querySelectorAll('button,[role=button]')) { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || e.disabled) continue; const t = (e.innerText || '').trim().replace(/\s+/g, ' '); if (!R.test(t)) continue; const cx = r.x + r.width / 2, cy = r.y + r.height / 2; if (cy < 0 || cy > innerHeight) { e.scrollIntoView({ block: 'center' }); continue; } const q = document.elementFromPoint(cx, cy); if (!q || !(e.contains(q) || q.contains(e))) continue; return [t.slice(0, 30), cx, cy]; } return null; }, AV.source).catch(() => null);
      if (m && !(ult[m[0]] > Date.now() - 2500)) { ult[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } } await sleep(200); }
  const stato = () => page.evaluate(() => { const t = window.__CPM_W3478, c = window.__CPM_W3319, g = window.__CPM_W3320, X = (w, f) => ({ fatte: f, riprese: w.riprese, scritte: w.scritte, ms: w.ms, imp: w.imp }); return { trame: X(t, t.dipinte), calze: X(c, c.dipinte), gesti: X(g, g.calcolate) }; });
  if (scrivi) { const T1 = Date.now(); let prima = '', da = Date.now(); while (Date.now() - T1 < 60000) { const s = await stato(), n = [s.trame.scritte, s.calze.scritte, s.gesti.scritte].join(); if (n !== prima) { prima = n; da = Date.now(); } if (s.trame.scritte >= s.trame.fatte && s.calze.scritte >= s.calze.fatte && s.gesti.scritte >= s.gesti.fatte) break; if (Date.now() - da > 9000) break; await sleep(400); } }
  const S = await stato(); await page.close(); return ok ? S : null; }
const VER = [/const GAME_VERSION ?= ?"[^"]+"/, 'const GAME_VERSION = "7.999.99999"'], TOC = n => [new RegExp('function\\*? ' + n + '\\([^)]*\\) ?\\{'), x => x + 'void 3636;'];
let P = null, D = null, C = null, nota = ''; try { P = await partita([], true); D = await partita([VER]); if (!ROSSO) C = await partita(['_somma2976', '_calza1745', '_lenta2317'].map(TOC)); } catch (e) { nota = String(e.message).slice(0, 200); }
await b.close(); srv.close(); console.log(`\n=== AGGIORNAMENTO 3636${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3636' : ''} ===`);
if (!P || !D || (!ROSSO && !C)) KO.push('non giudicato: ' + (nota || 'partita non arrivata in campo')); else for (const k of ['trame', 'calze', 'gesti']) { const p = P[k], d = D[k];
  const M = new Map(p.imp.filter(x => x[0] !== 'r').map(x => [x[1], x[2]])), r = d.imp.filter(x => x[0] === 'r'), ug = r.filter(x => M.get(x[1]) === x[2]).length;
  console.log(`  ${k}: prima versione ${p.fatte} fatte in ${p.ms.toFixed(0)} ms, ${p.scritte} scritte · dopo l'aggiornamento ${d.riprese} riprese (${ug} identiche), ${d.fatte} rifatte in ${d.ms.toFixed(0)} ms${C ? ` · col pittore cambiato ${C[k].riprese} riprese` : ''}`);
  if (!(p.fatte > 0 && p.scritte > 0)) { KO.push(`non giudicato: ${k}, niente di scritto`); continue; }
  if (!(d.riprese > 0 && d.fatte <= Math.max(1, p.fatte / 10))) KO.push(`A · ${k}: ${d.fatte} rifatte e ${d.riprese} riprese dopo l'aggiornamento`); if (ug !== r.length) KO.push(`B · ${k}: ${r.length - ug} riprese diverse`); if (C && C[k].riprese) KO.push(`C · ${k}: riprese con un pittore diverso`); }
for (const k of KO) console.log('  ✗ ' + k);
if (ROSSO) { const ok = ['trame', 'calze', 'gesti'].every(k => KO.some(x => x.startsWith('A · ' + k))) && !KO.some(k => /non giudicato/.test(k)); console.log(ok ? '✅ braccio rosso: fallisce come deve' : '❌ braccio rosso cieco'); process.exit(ok ? 0 : 1); }
console.log(KO.length ? '❌ rosso' : '✅ verde'); process.exit(KO.length ? 1 : 0);
