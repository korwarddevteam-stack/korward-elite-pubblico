#!/usr/bin/env node
/* [giri 2393-2396 · PO-2620-2623] GUARDIANO «le scelte della settimana tornano».
   A. catalogo: ogni seguito nuovo ha un'origine vera con quella scelta, e nessun testo resta con un segnaposto vuoto.
   B. flusso vero (scelta con il gestore del tasto, poi le settimane vissute col passo della carriera): 1 ragazzo non aiutato (impulso);
      2 promessa mantenuta e 3 mancata (verifica del mister, media dei voti presi da allora); 4 risposta scomoda (intervista); 5 compagno (spogliatoio).
   C. freno: con un altro seguito uscito la settimana prima, nessuno di questi e' pronto; in un altro club nemmeno.
   D. 360 px, testo al 130 %: la finestra del seguito sta nello schermo e dice quale scelta torna.
   Rosso (--rosso, __CPM_NO_G2393…2396): cadono B e D. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { mkdirSync } from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), v = 74, sn = 3;
const save = { phase: 'career', player: { name: 'Prova Memoria', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: sn, week: 6, weekLived: false, age: 23, ovr: v, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 75, c: '#7a1f1f', c2: '#fff', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 20, coachTrust: 62, popularity: 30, matchHistory: [], log: [], contract: { duration: 3, wage: 9000, expiresAtSeason: sn + 3 },
  estateSeason955: sn, campDone: true, presidentModalSeason: sn, jerseyNumSeason: sn, drawSeen: sn, mercatoSeen: sn, presentSeason: sn } };
const srv = await startServer(); const b = await launchBrowser(); const err = [];
const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 2, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) for (const g of [2393, 2394, 2395, 2396]) window['__CPM_NO_G' + g] = 1; localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); C.goTab('dashboard'); }); await sleep(600);
/* il caso: [a,b) per tutte le estrazioni. Alto = niente intervista e niente spogliatoio, resta l'impulso; basso = spogliatoio */
const caso = (a, z) => page.evaluate(([a, z]) => { let x = 12345; Math.random = () => { x = (x * 48271) % 2147483647; return a + (z - a) * (x / 2147483647); }; }, [a, z]);
const giu = []; const dice = (n, x, t) => { if (!x) giu.push(n); console.log(`${n} ${t} ${x ? '✓' : '✗'}`); };
const patch = async (o) => { await page.evaluate((o) => window.__CPM_CAREER.patch(o), o); await sleep(200); }, snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot()), fin = () => page.evaluate(() => window.__CPM_CAREER.finestra2393());
const via = async () => { await page.evaluate(() => { window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); }); await sleep(150); };
const gare = (w, r, vinte) => Array.from({ length: 4 }, (_, i) => ({ season: sn, week: w + i, opponent: 'X', homeScore: 1, awayScore: 0, won: i < vinte, drew: false, goals: 0, assists: 0, rating: r }));
/* vive la settimana w e dice che finestra esce; una pagina con altro in coda si riprova, dichiarato */
const vivi = async (w, extra) => { for (let k = 0; k < 4; k++) { await via(); await patch({ week: w + k, weekLived: false, injured: false, injury: null, isSuspended: false, ...(extra || {}) }); const r = await page.evaluate(() => String(window.__CPM_CAREER.step())); await sleep(350); const f = await fin(); if (f && f.id) return { r, w: w + k, ...f }; if (r.startsWith('blocked')) await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); } return { id: null }; };
/* A */
const A = await page.evaluate(() => { const g = []; for (const x of SEGUITI_2393) { const da = x.seg.da, o = WEEKLY_IMPULSES.find(i => i.id === da) || SPOGLIATOIO_MOMENTS.find(i => i.id === da); if (!o && !['pr_2394', 'iv_2395'].includes(da)) g.push(x.id + ' senza origine'); if (o && !o.choices[x.seg.c]) g.push(x.id + ' scelta inesistente'); if (x.choices.length < 2) g.push(x.id + ' senza scelte');
  const p = { season: 3, week: 20, club: { id: 'sal' }, teammates: [{ name: 'Rocco Landi' }], matchHistory: [1, 2, 3].map(i => ({ season: 3, week: 14 + i, rating: 7, won: true })), impMem: { [da]: { c: x.seg.c, a: 90, n: 'Rocco Landi', r: 'Da domani alzo il ritmo', t: 'Elena Greco' } } }; const t = vesti2393(x, p).im.txt; if (/[{}]|undefined|null/.test(t)) g.push(x.id + ' testo «' + t + '»'); for (const c of x.choices) for (const k in c.ef) if (k !== 'bank' && Math.abs(c.ef[k]) > 6) g.push(x.id + ' effetto ' + k + c.ef[k]); } return { n: SEGUITI_2393.length, g }; });
dice('A', A.n >= 25 && !A.g.length, `seguiti nuovi ${A.n} · guasti ${A.g.join(', ') || 'nessuno'}`);
/* B1 */
await caso(0.5, 0.99);
await page.evaluate(() => window.__CPM_CAREER.apriImpulso('wi_giovane_aiuto')); await sleep(400); await page.evaluate(() => window.__CPM_CAREER.scegli(1)); await sleep(300);
const b1 = await vivi(11); dice('B1', b1.id === 'wi_s93_ragazzo_no' && !!b1.ric && /settimane fa/.test(b1.ric.q) && /Non oggi/.test(b1.ric.s), 'ragazzo non aiutato: ' + JSON.stringify(b1).slice(0, 260));
/* D, sulla finestra vera */
mkdirSync('out/memoria-2393', { recursive: true }); await page.screenshot({ path: `out/memoria-2393/seguito-${ROSSO ? 'rosso' : 'verde'}.png` });
await page.setViewportSize({ width: 360, height: 740 }); await page.evaluate(() => { const st = document.createElement('style'); st.id = 't130'; st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); }); await sleep(300);
const d = await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana23"]'), r = document.querySelector('[data-cpm="ricorda2396"]'); if (!e) return null; const q = e.getBoundingClientRect(), bt = [...e.querySelectorAll('button')].map(x => x.getBoundingClientRect()); return { l: Math.round(q.left), r: Math.round(q.right), sotto: Math.round(Math.max(...bt.map(x => x.bottom))), W: innerWidth, H: innerHeight, sw: document.documentElement.scrollWidth, riga: r ? r.innerText : null }; });
dice('D', !!d && !!d.riga && d.l >= 0 && d.r <= d.W && d.sotto <= d.H && d.sw <= d.W, 'finestra a 360 px 130 % ' + JSON.stringify(d));
await page.evaluate(() => { document.getElementById('t130').remove(); window.__CPM_CAREER.scegli(0); }); await page.setViewportSize({ width: 384, height: 758 }); await sleep(300);
if (!ROSSO) { await via(); await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana1265-apri"]'); if (e && e.getAttribute('aria-expanded') !== 'true') e.click(); }); await sleep(300); const box = await page.evaluate(() => { const e = document.querySelector('[data-cpm="ricorda2396-box"]'); return e && e.innerText; }); dice('D2', /Non oggi/.test(box || ''), 'in Home: ' + box); await page.screenshot({ path: 'out/memoria-2393/home-verde.png' }); }
/* B2, B3 */
for (const [n, voto, id] of [['B2', 7.2, 'wi_s93_mantenuta'], ['B3', 5.9, 'wi_s93_mancata']]) {
  await patch({ week: 12, weekLived: true, impMem: {}, matchHistory: [], form: 60 }); let detta = null;
  for (let k = 0; k < 40 && !detta; k++) { await page.evaluate(() => window.__CPM_CAREER.apriVerifica421()); await sleep(120); await page.evaluate((k) => window.__CPM_CAREER.verifica2394(k), k); await sleep(120); const m = ((await snap()).impMem || {}).pr_2394; if (m) detta = m.r; else if (ROSSO && k > 12) break; }
  const f = await vivi(18, { matchHistory: gare(13, voto, 2) }); dice(n, f.id === id && !!detta && f.txt.includes(detta) && f.txt.includes(String(voto).replace('.', ',')), `promessa «${detta}» coi voti ${voto}: ${f.id} «${(f.txt || '').slice(0, 170)}»`);
  if (!ROSSO && n === 'B2') await page.screenshot({ path: 'out/memoria-2393/promessa-verde.png' }); await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(200); }
/* B4 */
await via(); await patch({ week: 12, weekLived: true, impMem: {}, matchHistory: [] });
await page.evaluate(() => window.__CPM_CAREER.forceIv1660({ q: 'Qual è il tuo obiettivo personale per questa stagione?', a: [{ tone: 'diretto', txt: 'Raggiungere i miei massimi statistici.', ef: { m: 7, p: 6, t: -4 } }] })); await sleep(500);
await page.evaluate(() => { const e = document.querySelector('[data-cpm="risposta24"]'); if (e) e.click(); }); await sleep(400);
const b4 = await vivi(17); dice('B4', b4.id === 'wi_s93_titolo' && /massimi statistici/.test(b4.txt || ''), 'intervista: ' + JSON.stringify(b4).slice(0, 300)); await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(200);
/* B5: lo spogliatoio vero, finche' non esce un momento che ha un seguito senza condizioni di risultato */
await via(); { const q = await snap(); await patch({ week: 8, impMem: {}, matchHistory: [], smLast: null, smSeen: {}, teammates: (q.teammates || []).slice(0, 1).map(m => ({ ...m, archetype: 'amico' })) }); }
await page.evaluate(() => { window.__vita2393 = window.VITA_EVENTS.splice(0); });/* gli eventi di vita passano prima dello spogliatoio: qui si mettono da parte */
await caso(0.1, 0.119); let sp = null;
for (let w = 8; w < 30 && !sp; w++) { await via(); await patch({ week: w, weekLived: false, injured: false, smLast: 'sm_friend_joke' }); const r = await page.evaluate(() => String(window.__CPM_CAREER.step())); await sleep(250); const f = await fin(); if (f && ['sm_amico_problema', 'sm_rival_tension'].includes(f.id)) { await page.evaluate(() => window.__CPM_CAREER.scegli(1)); await sleep(250); sp = { w, chi: f.chi, id: f.id }; } else if (process.env.CPM_DETT) console.log('  ', w, r, f && f.id); if (r.startsWith('blocked')) await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); }
await page.evaluate(() => { window.VITA_EVENTS.push(...window.__vita2393); }); await caso(0.5, 0.99); const b5 = sp ? await vivi(sp.w + 4) : { id: null }; dice('B5', !!sp && ['wi_s93_amico_no', 'wi_s93_rivale_no'].includes(b5.id) && b5.txt.includes(sp.chi) && b5.chi === sp.chi, `spogliatoio ${JSON.stringify(sp)}: ${JSON.stringify(b5).slice(0, 300)}`);
/* C */
if (!ROSSO) { const c = await page.evaluate(() => { const x = SEGUITI_2393.find(i => i.id === 'wi_s93_ragazzo'), p = (e, club) => ({ season: 3, week: 20, club: { id: club || 'sal' }, impMem: { wi_giovane_aiuto: { c: 0, a: 90, k: 'sal' }, ...e } }); return { solo: x.cond(p({})), dopo: x.cond(p({ wi_seg_fan: { c: 0, a: 95 } })), lontano: x.cond(p({ wi_seg_fan: { c: 0, a: 92 } })), altrove: x.cond(p({}, 'zz')) }; });
  dice('C', c.solo && !c.dopo && c.lontano && !c.altrove, 'freno ' + JSON.stringify(c)); }
dice('E', !err.length, `errori ${err.length} ${err[0] || ''}`);
await b.close(); srv.close();
const attesi = ['B1', 'B2', 'B3', 'B4', 'B5', 'D'];
if (ROSSO) { const visto = attesi.every(x => giu.includes(x)); console.log(visto ? 'PASS memoria-2393 · braccio rosso: il difetto si vede (' + giu.join(' ') + ')' : 'FAIL memoria-2393 · braccio rosso cieco: caduti solo ' + giu.join(' ')); process.exit(visto ? 0 : 1); }
console.log(giu.length ? 'FAIL memoria-2393 · braccio verde: ' + giu.join(' ') : 'PASS memoria-2393 · braccio verde'); process.exit(giu.length ? 1 : 0);
