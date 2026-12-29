#!/usr/bin/env node
/* [giro 3635 · PO-3862] GUARDIANO — LA PARTE DELLA TRAMA UGUALE PER TUTTI I COLORI SI FA UNA VOLTA, E I VESTITI SONO IDENTICI

   DA DOVE VIENE. Richiesta del PO del 28/12 («Spingi tanto sull'ottimizzazione delle scene 3D»). La contestazione dei tifosi colora 19 trame di
   giacche e pantaloni (0,60-0,75 s di lavoro a CPU x2), il matrimonio 12 (0,72 s): lo stesso conto su 262.144 punti per ogni colore.

   COSA GIUDICA. Apre contestazione e matrimonio due volte, a parita' di tutto: senza il giro (riferimento) e col gioco com'e' (nel braccio rosso
   resta spento anche li'). Per ogni trama dipinta prende l'impronta di trama, maschera, punti vestiti e punti della mano (testimone __CPM_W3478).
     A · le trame del gioco com'e' sono IDENTICHE al riferimento, almeno 15 confrontate;
     B · la ricetta e' stata usata davvero: riusi almeno il doppio delle ricette fatte nella contestazione;
     C · tempo per trama, sulle due scene insieme, al massimo 0,75 volte il riferimento (le due pagine girano insieme, stesse trame).
   «Non giudicato» = rosso. BRACCIO ROSSO (CPM_ROSSO=1): __CPM_NO_G3635 acceso, B e C falliscono.
     CPM_CHROME=… node trama-colori-3635.mjs [CPM_ROSSO=1]                                                                                    */
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const S = [['tensione', 'contesta'], ['vita', 'matrimonio']];
const giro = async spento => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), R = [];
  await page.addInitScript(([s, no]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_SCENE2569: 1, __CPM_IMPEGNI863: 1, __CPM_NO_G3437: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }); if (no) window.__CPM_NO_G3635 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, spento]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 }); await sleep(1200);
  for (const [fam, k] of S) { await page.evaluate(([f, k]) => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const W = window.__CPM_W3478; W.imp = []; W.d0 = W.dipinte; W.ms0 = W.ms; const X = window.__CPM_W3635 || {}; window.__X0 = [X.fatte | 0, X.riusate | 0]; window.__CPM_CAREER.apriScelta3437(f, k); }, [fam, k]);
    const T0 = Date.now(); let ult = -1, da = Date.now(); while (Date.now() - T0 < 30000) { const n = await page.evaluate(() => window.__CPM_W3478.dipinte - window.__CPM_W3478.d0); if (n !== ult) { ult = n; da = Date.now(); } if (n > 3 && Date.now() - da > 4000) break; await sleep(200); }
    R.push(await page.evaluate(k => { const W = window.__CPM_W3478, X = window.__CPM_W3635 || {}; return { k, n: W.dipinte - W.d0, ms: W.ms - W.ms0, imp: W.imp.filter(x => x[0] === 'd').map(x => [x[1].replace(/__CPM_NO_G3635(=\w+)?,?/g, ''), x[2]]), fatte: (X.fatte | 0) - window.__X0[0], riusate: (X.riusate | 0) - window.__X0[1], prep: X.ms }; }, k));
    await page.locator('[data-cpm="salta2569"]').last().click({ timeout: 8000 }).catch(() => {}); await sleep(600); }
  await ctx.close(); return R; };
let rif = null, ora = null, nota = ''; try { [rif, ora] = await Promise.all([giro(true), giro(ROSSO)]); } catch (e) { nota = String(e.message).slice(0, 200); }
await b.close(); srv.close(); console.log(`\n=== TRAMA E COLORI 3635${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3635' : ''} ===`); const KO = [];
if (!rif || !ora) KO.push('non giudicato: ' + nota); else {
  for (let i = 0; i < S.length; i++) for (const [c, r] of [['riferimento', rif[i]], ['gioco', ora[i]]]) console.log(`  ${r.k.padEnd(11)} ${c.padEnd(12)} ${r.n} trame · ${r.ms.toFixed(0)} ms (${(r.ms / Math.max(1, r.n)).toFixed(1)} l'una) · ricette fatte ${r.fatte}, riusate ${r.riusate}`);
  let ug = 0, div = []; for (let i = 0; i < S.length; i++) { const M = new Map(rif[i].imp); for (const [k, h] of ora[i].imp) if (M.has(k)) { if (M.get(k) === h) ug++; else div.push(k.slice(0, 90)); } }
  console.log(`  identiche ${ug} · diverse ${div.length}`); if (div.length) KO.push('A · trame diverse dal riferimento: ' + div.slice(0, 3).join(' · ')); if (ug < 15) console.log('   chiavi', rif[0].imp[0], ora[0].imp[0]), KO.push(`A · non giudicato: solo ${ug} trame confrontate`);
  const C = ora[0]; if (!(C.fatte > 0 && C.riusate >= 2 * C.fatte)) KO.push(`B · ricetta non riusata: fatte ${C.fatte}, riusate ${C.riusate}`);
  const T = R => R.reduce((a, r) => a + r.ms, 0) / R.reduce((a, r) => a + r.n, 0), q = T(ora) / T(rif); console.log(`  tempo per trama, due scene insieme: ${q.toFixed(2)} volte il riferimento`); if (!(q <= 0.75)) KO.push(`C · tempo per trama ${q.toFixed(2)} volte il riferimento (tetto 0,75)`); }
for (const k of KO) console.log('  ✗ ' + k);
if (ROSSO) { const ok = KO.some(k => /^B/.test(k)) && !KO.some(k => /non giudicato/.test(k)); console.log(ok ? '✅ braccio rosso: fallisce come deve' : '❌ braccio rosso cieco'); process.exit(ok ? 0 : 1); }
console.log(KO.length ? '❌ rosso' : '✅ verde'); process.exit(KO.length ? 1 : 0);
