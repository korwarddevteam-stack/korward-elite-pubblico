#!/usr/bin/env node
/* GUARDIANO del giro 883 (PO-1010 «La fila degli autografi al centro sportivo», versione piccola). Corpi accesi (GLB), telefono 390x844.
   Tre prove su salvataggi sintetici:
     S · scena: popolarita' 45 (gradino 3 «Apprezzato») e autografi883 = 2 -> al caricamento parte la scena; si giudica
         A velo [data-cpm=autografi883] col gradino 3, testimone __CPM_AUT883 pronto con eroe + 6 bambini;
         B «Salta» visibile, dentro lo schermo, almeno 44 px;
         C gli otto tifosi sono adulti in tuta (nessuno col TUO numero) alla scala dell'eroe (giro 1023);
         D la regia fa i due tempi: «fila» (clip d'attesa) poi «foto» (eroe che applaude, giro 991 · PO-1191) e la foto ricordo a schermo ([data-cpm=foto883]);
         E pelle: eroe e bambini con figurina, mediana dei visi resi entro CIE76 12 dalla figurina (testimone misuraPelle240);
         F chiusura a tempo fra 9 e 11 s sull'orologio della pagina; campo salvato autografi883 = 3; nessuna seconda scena dopo;
         G statistiche invariate (popolarita', morale, fiducia, conto) fra prima e dopo la scena.
     I · prima volta: salvataggio SENZA il campo, popolarita' 45 -> nessuna scena, campo salvato = 3 (gradino di oggi, in silenzio).
     K · «Salta»: si tocca a ~1,5 s e la scena si chiude subito.
   Rosso: CPM_ROSSO=1 arma window.__CPM_NO_G883 -> nessuna scena e nessun campo: S e K devono cadere su A, I sul campo.
   CPM_FOTO=1 scrive out/g883/883-fila.jpg e 883-foto.jpg. CPM_RESA=r,g,b solo per tarare RESA240['autografi-883']. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contaSalvataggi543, attendiSalvataggio543, attendiEvento543 } from './lib/attese-543.mjs';
import fs from 'node:fs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = !!process.env.CPM_FOTO, DE = 12;
const RESA = process.env.CPM_RESA ? process.env.CPM_RESA.split(',').map(Number) : null;
const base = (extra) => ({ phase: 'career', player: Object.assign({ name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 55,/* [25/12] sotto il tetto dei risultati del giro 2099: con 70 la carriera la portava a 69 da sola, prima della scena */ value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } }, extra || {}) });
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const hex = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const de = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const CAMPI = ['popularity', 'morale', 'coachTrust', 'bankBalance', 'form', 'autografi883'];
async function apri(b, port, save) {
  const w = { __CPM_GLB: true, __CPM_AUTOGRAFI883: 1, ...(ROSSO ? { __CPM_NO_G883: true } : {}), ...(RESA ? { __CPM_RESA240: RESA } : {}) };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { if (!sessionStorage.getItem('g883')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g883', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: save, w });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  return { ctx, page, err };
}
const giocatore = page => page.evaluate(c => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; const o = {}; c.forEach(k => o[k] = p[k]); return o; } catch (e) { return null; } }, CAMPI);
const velo = page => page.evaluate(() => { const d = document.querySelector('[data-cpm=autografi883]'); return d ? +d.getAttribute('data-gradino') : 0; });
async function aspettaVelo(page, ms) { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await velo(page); if (v) return v; await sleep(150); } return 0; }
fs.mkdirSync('out/g883', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
/* ── S: scena ── */
{ const { ctx, page, err } = await apri(b, port, base({ autografi883: 2 })); const E = { prova: 'S', guasti: [] };
  const g = await aspettaVelo(page, 15000); E.gradino = g; if (g !== 3) E.guasti.push('A: scena non partita (gradino ' + g + ')');
  if (FOTO && ROSSO) await page.screenshot({ path: 'out/g883/883-prima.jpg', quality: 82, type: 'jpeg' });/* [giro 954] la foto «prima»: stessa carriera, nessuna scena */
  if (g) {
    await page.waitForFunction(() => window.__CPM_AUT883 && window.__CPM_AUT883.pronta, null, { timeout: 60000 }).catch(() => {});
    const s = await page.evaluate(() => { const s = window.__CPM_AUT883; return s ? { pronta: s.pronta, corpi: s.corpi, bambini: s.bambini, figurina: s.figurina, figBambini: s.figBambini, maglie: s.maglie, fase: s.fase, insegna: s.insegna, t0: s.t0 } : null; });
    E.scena = s; if (!s || !s.pronta || s.corpi !== 9 || s.bambini !== 8/* [giro 1023] otto tifosi adulti */) E.guasti.push('A: corpi ' + JSON.stringify(s && { c: s.corpi, b: s.bambini }));
    const bt = await page.evaluate(() => { const x = document.querySelector('[data-cpm=salta883]'); if (!x) return null; const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, t: x.textContent.trim() }; });
    E.salta = bt; if (!bt || bt.w < 44 || bt.h < 44 || bt.x < 0 || bt.y < 0 || bt.x + bt.w > 390 || bt.y + bt.h > 844 || !/Salta/.test(bt.t)) E.guasti.push('B: «Salta» ' + JSON.stringify(bt));
    if (!s || !s.maglie || s.maglie.length !== 8 || s.maglie.some(n => n === 11)) E.guasti.push('C: maglie dei bambini ' + JSON.stringify(s && s.maglie));/* [giro 991 · PO-1191] i bambini sono vestiti da tifosi: nessuno col numero dell'eroe */
    /* altezze dei corpi dal riquadro (sola lettura): bambini piu' bassi dell'eroe */
    const alt = await page.evaluate(() => { try { const T = THREE; const S = window.__CPM_AUT883; return S && S._alt ? S._alt : null; } catch (e) { return null; } });
    E.altezze = alt; if (!alt || !(alt.eroe > 1.4) || !(alt.bimbiMax > 0.8) || !(alt.bimbiMax > 1.4 && alt.bimbiMax <= alt.eroe + 0.15)/* [giro 1023] tifosi adulti alla scala dell'eroe */) E.guasti.push('C: altezze ' + JSON.stringify(alt));
    const fila = await page.evaluate(() => window.__CPM_AUT883 && { fase: window.__CPM_AUT883.fase, clip: window.__CPM_AUT883.clipEroe.slice() });
    E.fila = fila; if (!fila || fila.fase !== 'fila') E.guasti.push('D: primo tempo non «fila» ' + JSON.stringify(fila));
    /* [giro 954] la foto della fila si scatta SUBITO, prima della misura della pelle: sul banco quella misura puo' durare oltre i 4,6 s del primo tempo e la foto finiva nel secondo */
    if (FOTO && !ROSSO) await page.screenshot({ path: 'out/g883/883-fila.jpg', quality: 82, type: 'jpeg' });
    await page.waitForFunction(() => { const s = window.__CPM_AUT883; return s && s.fase === 'foto' && document.querySelector('[data-cpm=foto883]'); }, null, { timeout: 20000 }).catch(() => {});
    const ft = await page.evaluate(() => { const s = window.__CPM_AUT883; const d = document.querySelector('[data-cpm=foto883] img'); return s ? { fase: s.fase, clip: s.clipEroe.slice(), foto: s.foto, img: !!(d && d.src && d.src.startsWith('data:image')) } : null; });
    E.foto = ft; if (!ft || ft.fase !== 'foto' || !ft.clip.includes('rohr-standing-clapping')/* [giro 991 · PO-1191] applaude, niente selfie storto */ || !ft.img || !(ft.foto && ft.foto.w > 50)) E.guasti.push('D: foto ' + JSON.stringify(ft));
    if (FOTO && !ROSSO) { await sleep(600); await page.screenshot({ path: 'out/g883/883-foto.jpg', quality: 82, type: 'jpeg' }); }
    /* [giro 3284] la pelle si misura nel tempo della foto, coi visi verso la camera: nella fila i tifosi guardano l'eroe, di profilo e in ombra, e la mediana ballava fra 8,7 e 12,2 senza che cambiasse nulla */
    await page.evaluate(() => { window.__CPM_G240W = { chiedi: true, scena: 'autografi', esiti: [], raggio: 0.18, foto: [], fotoMax: 2, tutti: true }; });
    await page.waitForFunction(() => window.__CPM_G240W.esiti.length > 0, null, { timeout: 30000 }).catch(() => {});
    const P = await page.evaluate(() => { const e = window.__CPM_G240W.esiti[0]; if (!e) return null; return e.corpi.filter(c => c.nome && c.reso).map(c => { const f = window.__CPM_FIG240 ? window.__CPM_FIG240(c.nome) : null; return { ruolo: c.ruolo, reso: c.reso, fig: f && f.p }; }); });
    E.grezzi = P;
    const dl = (P || []).filter(c => c.fig).map(c => ({ r: c.ruolo, de: +de(c.reso, hex(c.fig)).toFixed(1) }));
    const v = dl.map(c => c.de).sort((a, c) => a - c); E.pelle = { visi: dl, mediana: v.length ? v[v.length >> 1] : null };
    if (!s || !s.figurina || s.figBambini !== 8) E.guasti.push('E: figurine eroe ' + (s && s.figurina) + ' bambini ' + (s && s.figBambini));
    if (!dl.some(c => c.r === 'eroe') || !(E.pelle.mediana <= DE)) E.guasti.push('E: pelle ' + JSON.stringify(E.pelle));
    await page.waitForFunction(() => !document.querySelector('[data-cpm=autografi883]'), null, { timeout: 25000 }).catch(() => {});
    const d = await page.evaluate(() => { const s = window.__CPM_AUT883; return s && s.tFine ? { durata: Math.round(s.tFine - s.t0), fine: s.fine } : null; });
    E.durata = d; if (!d || d.fine !== 'tempo' || d.durata < 7500/* [giro 2051] 8,5 s, erano 10 */ || d.durata > 9500) E.guasti.push('F: chiusura ' + JSON.stringify(d));
    await sleep(2500); const ancora = await velo(page); if (ancora) E.guasti.push('F: seconda scena dopo la prima');
  }
  await attendiSalvataggio543(page, { motivo: 'autografi883 salvato (F)' });
  const dopo = await giocatore(page); E.dopo = dopo; const pr = base({ autografi883: 2 }).player;
  if (!dopo || dopo.autografi883 !== 3) E.guasti.push('F: campo salvato ' + (dopo && dopo.autografi883));
  for (const k of ['popularity', 'morale', 'coachTrust', 'bankBalance', 'form']) if (dopo && dopo[k] !== pr[k]) E.guasti.push(`G: ${k} ${pr[k]} → ${dopo[k]}`);
  E.errori = err; if (err.length) E.guasti.push('errori pagina: ' + err.join(' | ')); esiti.push(E); await ctx.close(); }
/* ── I: prima volta, campo assente ── */
{ const { ctx, page, err } = await apri(b, port, base({})); const E = { prova: 'I', guasti: [] };
  const g = await aspettaVelo(page, 6000); if (g) E.guasti.push('I: scena partita su un salvataggio senza il campo');
  await attendiSalvataggio543(page, { motivo: 'autografi883 salvato (I)' }); const dopo = await giocatore(page); E.campo = dopo && dopo.autografi883; if (E.campo !== 3) E.guasti.push('I: campo ' + E.campo + ' invece di 3');
  E.errori = err; if (err.length) E.guasti.push('errori pagina: ' + err.join(' | ')); esiti.push(E); await ctx.close(); }
/* ── K: «Salta» ── */
{ const { ctx, page, err } = await apri(b, port, base({ autografi883: 1, popularity: 25 })); const E = { prova: 'K', guasti: [] };
  const g = await aspettaVelo(page, 15000); if (g !== 2) E.guasti.push('A: scena non partita (gradino ' + g + ')');
  if (g) { await sleep(1500); await page.click('[data-cpm=salta883]'); await sleep(400);
    const d = await page.evaluate(() => { const s = window.__CPM_AUT883; return { via: !document.querySelector('[data-cpm=autografi883]'), fine: s && s.fine, durata: s && s.tFine ? Math.round(s.tFine - s.t0) : null }; });
    E.salta = d; if (!d.via || d.fine !== 'salta' || !(d.durata < 6000)) E.guasti.push('K: «Salta» ' + JSON.stringify(d)); }
  E.errori = err; if (err.length) E.guasti.push('errori pagina: ' + err.join(' | ')); esiti.push(E); await ctx.close(); }
await b.close(); srv.close();
fs.writeFileSync(`out/g883/esiti-${ROSSO ? 'rosso' : 'verde'}.json`, JSON.stringify(esiti, null, 1));
for (const E of esiti) console.log(`${E.prova} · ${JSON.stringify({ gradino: E.gradino, corpi: E.scena && E.scena.corpi, pelle: E.pelle && E.pelle.mediana, durata: E.durata, campo: E.campo, salta: E.salta && E.salta.durata })}${E.guasti.length ? '\n   ✗ ' + E.guasti.join('\n   ✗ ') : ''}`);
const guasti = esiti.reduce((n, e) => n + e.guasti.length, 0);
if (ROSSO) { const cadS = esiti[0].guasti.some(g => /^A:/.test(g)), cadK = esiti[2].guasti.some(g => /^A:/.test(g)), cadI = esiti[1].guasti.some(g => /^I: campo/.test(g));
  const vede = cadS && cadK && cadI; console.log(`BRACCIO ROSSO (__CPM_NO_G883): scena S ${cadS ? 'caduta' : 'presente'} · K ${cadK ? 'caduta' : 'presente'} · campo I ${cadI ? 'assente' : 'presente'} → ${vede ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(vede ? 0 : 1); }
console.log(`BRACCIO VERDE: ${esiti.length} prove, ${guasti} guasti → ${guasti ? 'ROSSO' : 'VERDE'}`); process.exit(guasti ? 1 : 0);
