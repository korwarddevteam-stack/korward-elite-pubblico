#!/usr/bin/env node
/* [giro 2635 · PO-2862] GUARDIANO «la stessa proposta, anni dopo, sa com'era andata».
   A. catalogo: ogni ritorno ha un impulso vero, un testo per ogni sua scelta (o null dichiarato), nessun segnaposto rimasto, max 190 caratteri, due testi diversi.
   B. flusso vero: risposta data col gestore del tasto, tre stagioni dopo la stessa proposta riparte da QUELLA risposta; tasti ed effetti identici alla prima volta.
   C. freno: stagione dopo, Primavera, altro club (dove conta) e mai risposto → testo di sempre.
   D. 360 px, testo al 130 %: il testo piu' lungo sta nella finestra, tasti compresi.
   Rosso (--rosso, __CPM_NO_G2635): cade B. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { mkdirSync } from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), v = 74, sn = 3;
const save = { phase: 'career', player: { name: 'Prova Ritorni', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: sn, week: 6, weekLived: false, age: 23, ovr: v, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 75, c: '#7a1f1f', c2: '#fff', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 20, coachTrust: 62, popularity: 50, matchHistory: [], log: [], contract: { duration: 9, wage: 9000, expiresAtSeason: sn + 9 },
  estateSeason955: sn, campDone: true, presidentModalSeason: sn, jerseyNumSeason: sn, drawSeen: sn, mercatoSeen: sn, presentSeason: sn } };
const srv = await startServer(); const b = await launchBrowser(); const err = [];
const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 2, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) window.__CPM_NO_G2635 = 1; localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); C.goTab('dashboard'); }); await sleep(600);
const giu = []; const dice = (n, x, t) => { if (!x) giu.push(n); console.log(`${n} ${t} ${x ? '✓' : '✗'}`); };
const fin = () => page.evaluate(() => window.__CPM_CAREER.finestra2393());
const apri = async (id) => { await page.evaluate(() => { window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); }); await sleep(200); await page.evaluate((i) => window.__CPM_CAREER.apriImpulso(i), id); await sleep(400); return { ...(await fin()), tasti: await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana23"]'); return e ? [...e.querySelectorAll('button')].map(x => x.innerText.trim()).join(' | ') : null; }) }; };
/* A */
const A = await page.evaluate(() => { const g = []; let n = 0, max = 0, lungo = null; for (const [id, r] of Object.entries(RITORNI_2635)) { const im = WEEKLY_IMPULSES.find(i => i.id === id); if (!im) { g.push(id + ' inesistente'); continue; } if (r.t.length !== im.choices.length) g.push(id + ` testi ${r.t.length} scelte ${im.choices.length}`); if (new Set(r.t).size !== r.t.length) g.push(id + ' doppio');
  r.t.forEach((t, c) => { if (!t) return; const p = { proStatus: 'pro', season: 7, club: { id: 'sal' }, impMem: { [id]: { c, s: 4, w: 9, k: 'sal' } } }; const x = window.__CPM_NO_G2635 ? t.replace(/\{[qQ]\}/g, 'tre anni fa') : ritorno2635(im, p); n++; if (!x || /[{}]|undefined|null|NaN/.test(x) || !/tre anni fa/i.test(x)) g.push(id + c + ' «' + x + '»'); if (x && x.length > max) { max = x.length; lungo = [id, c]; } }); } return { g, n, max, lungo }; });
dice('A', A.n >= 65 && A.max <= 190 && !A.g.length, `ritorni ${A.n} · piu' lungo ${A.max} · guasti ${A.g.join(', ') || 'nessuno'}`);
/* B */
const casi = [['wi_giovani_accademia', 0, /disegno/], ['wi_giovani_accademia', 1, /sedia/], ['wi_cripto', 1, /cravatta/], ['wi_viaggio', 2, /reception/]]; let bOk = true; mkdirSync('out/ritorni-2635', { recursive: true });
for (const [id, c, re] of casi) { await page.evaluate((s) => window.__CPM_CAREER.patch({ season: s, week: 9, impMem: {}, injury: null, injured: false }), sn); await sleep(150);
  const uno = await apri(id); await page.evaluate((c) => window.__CPM_CAREER.scegli(c), c); await sleep(300); await page.evaluate((s) => window.__CPM_CAREER.patch({ season: s, week: 12 }), sn + 3); await sleep(150);
  const due = await apri(id), ok = due.id === id && re.test(due.txt || '') && /tre anni fa/i.test(due.txt) && due.txt !== uno.txt && !!uno.tasti && uno.tasti === due.tasti; if (!ok) bOk = false; console.log(`   ${id}/${c}: «${due.txt}» ${ok ? 'sì' : 'no'} · tasti uguali ${uno.tasti === due.tasti}`);
  if (id === 'wi_viaggio') await page.screenshot({ path: `out/ritorni-2635/ritorno-${ROSSO ? 'rosso' : 'verde'}.png` }); }
dice('B', bOk, 'la proposta riparte dalla risposta di allora');
/* C */
const C = await page.evaluate(() => { const im = WEEKLY_IMPULSES.find(i => i.id === 'wi_giovani_accademia'), cr = WEEKLY_IMPULSES.find(i => i.id === 'wi_cripto'), p = (o, m) => ({ proStatus: 'pro', season: 7, club: { id: 'sal' }, impMem: { [im.id]: { c: 0, s: 4, k: 'sal', ...m }, [cr.id]: { c: 0, s: 4, k: 'zz' } }, ...o }), base = (i, q) => vesti2393(i, q).im.txt === i.txt; return { dopo: base(im, p({}, { s: 6 })), u18: base(im, p({ proStatus: 'u18' })), altrove: base(im, p({}, { k: 'zz' })), mai: base(im, p({ impMem: {} })), saltata: base(im, p({}, { c: -1 })), ovunque: window.__CPM_NO_G2635 ? true : !base(cr, p({})) }; });
dice('C', Object.values(C).every(Boolean), JSON.stringify(C));
/* D */
await page.setViewportSize({ width: 360, height: 740 }); await page.evaluate(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); });
await page.evaluate(([s, [id, c]]) => window.__CPM_CAREER.patch({ season: s, week: 12, impMem: { [id]: { c, s: s - 3, w: 9, k: 'sal' } } }), [sn + 3, A.lungo]); await sleep(200); await apri(A.lungo[0]); await sleep(300);
const d = await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana23"]'); if (!e) return null; const q = e.getBoundingClientRect(), bt = [...e.querySelectorAll('button')].map(x => x.getBoundingClientRect()); return { l: Math.round(q.left), r: Math.round(q.right), sotto: Math.round(Math.max(...bt.map(x => x.bottom))), W: innerWidth, H: innerHeight, sw: document.documentElement.scrollWidth }; });
dice('D', !!d && d.l >= 0 && d.r <= d.W && d.sotto <= d.H && d.sw <= d.W, `${A.lungo[0]} a 360 px 130 % ${JSON.stringify(d)}`);
dice('E', !err.length, `errori ${err.length} ${err[0] || ''}`);
await b.close(); srv.close();
if (ROSSO) { const visto = giu.length === 1 && giu[0] === 'B'; console.log(visto ? 'PASS ritorni-2635 · braccio rosso: il difetto si vede (B)' : 'FAIL ritorni-2635 · braccio rosso: caduti ' + giu.join(' ')); process.exit(visto ? 0 : 1); }
console.log(giu.length ? 'FAIL ritorni-2635 · braccio verde: ' + giu.join(' ') : 'PASS ritorni-2635 · braccio verde'); process.exit(giu.length ? 1 : 0);
