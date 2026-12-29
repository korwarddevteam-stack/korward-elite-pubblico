#!/usr/bin/env node
/* [giro 2588 · PO-2815/2817/2818, Antonio 25/12 «Il dirigente o il presidente che in momenti particolari della stagione oppure nel
   periodo natalizio parla con la squadra»] GUARDIANO presidente-2588, gioco vero a 384x758, corpi accesi.
   A) REGOLE   (funzioni vere del gioco) Natale nelle settimane 18-19 (dalla 20 alla 22, se non visto, il brindisi d'inizio anno, senza la parola Natale), conforto solo nel momento nero, grazie solo a obiettivo
               raggiunto e senza titolo; una volta sola a stagione; 12 Natali di fila: nessuna frase d'apertura e nessun saluto ripetuto,
               nessun «undefined/NaN/null» nei testi; in Primavera nessun accenno a figli; effetti esatti e applicati una volta sola
   B) NATALE   Home alla settimana 18: riquadro, scena, scelta «Brinda ai compagni», tutti i bicchieri presi, intesa +2, morale +2, diario, riquadro sparito
   C) CONFORTO quattro sconfitte: riquadro, spogliatoio col presidente che parla (due frasi), morale +4
   D) GRAZIE   campionato finito a obiettivo raggiunto: riquadro, cena, «Salta» subito: morale +3
   E) NON ORA  il riquadro sparisce, nessun effetto; salvataggio vecchio (senza pres2588) aperto senza errori
   F) MEMORIA  [giro 2592] le cinque serate (Natale al club e in trattoria, conforto nello spogliatoio e a cena, grazie) aperte e chiuse due volte:
               a scena chiusa nessuna tela nella pagina, nessun contesto grafico vivo; nel secondo giro oggetti 3D e memoria non crescono piu' rispetto alla fine del primo (cio' che resta sono i modelli tenuti in cache)
   G) VISO     per tre club il presidente ha lo stesso ritratto alla firma del contratto, a tavola e nello spogliatoio, e i club non hanno tutti lo stesso
   H) SCATTI   [giro 2592] a tavola e nello spogliatoio nessuna mano, testa, busto o piede salta in un fotogramma (fluida-2588.mjs, orologio finto a 1/30 s);
               prima della correzione la mano sinistra del presidente ne faceva due (0,20 e 0,10) quando la posa a riposo si spegneva di colpo
   ROSSO window.__CPM_NO_G2588: nessun riquadro in B, C e D.
   Uso: node presidente-2588.mjs · CPM_SOLO=A,B,... (parziale, non vale) · CPM_FOTO=1 foto in out/presidente-2588/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = (process.env.CPM_SOLO || '').split(',').filter(Boolean), FOTO = !!process.env.CPM_FOTO, fa = k => !SOLO.length || SOLO.includes(k);
const OUT = new URL('./out/presidente-2588/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const BASE = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista',
  coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 },
  form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
const esiti = [], add = (b, k, ok, d) => { esiti.push({ b, k, ok }); console.log(`  [${ok ? 'OK ' : 'NO '}] ${b} ${k} — ${d}`); };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

async function apri(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, hasTouch: true }), page = await ctx.newPage(), err = [];
  await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = true; window.__CPM_G2588_ON = 1; window.__CPM_FIS_APERTE = 1; window.__CPM_NO_G912 = 1; window.__CPM_SORTE3524 = false; window.__CPM_NO_G3466 = 1;/* [giro 3687] a campionato finito il gala si prepara dietro la Home (giro 3466): la sua tela in attesa finiva nel conto di F come un resto della cena *//* [giro 3526] niente intervista della settimana a sorte: si prepara di nascosto e il conto delle scene la vedeva */ if (rosso) window.__CPM_NO_G2588 = 1;
    localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  /* stato della carriera scritto a mano sul calendario vero: es = esiti delle ultime gare (V/N/P), pos = posto in classifica */
  await page.evaluate(() => { window.__stato2588 = ({ week, es, pos, ob, tutte }) => { const C = window.__CPM_CAREER, P = C.snapshot();
    let i = 0; const cal = (P.calendar || []).map(m => ({ ...m })), lega = cal.filter(m => !m.type || m.type === 'league').sort((a, b) => a.week - b.week);
    const gioc = lega.filter(m => tutte || m.week < week); for (const m of lega) { m.played = false; m.result = null; }
    for (const m of gioc) { const e = es[Math.max(0, es.length - (gioc.length - i))] || 'N', k = i < gioc.length - es.length ? 'VNP'[i % 3] : e; i++; m.played = true; m.result = { won: k === 'V', drew: k === 'N', homeScore: k === 'P' ? 0 : 1, awayScore: k === 'V' ? 0 : 1 }; }
    const n = (P.standings || []).length, id = P.club.id, altri = P.standings.filter(r => r.id !== id), io = P.standings.find(r => r.id === id), g = gioc.length;
    const pt = k => Math.max(1, Math.round(g * 2.1) - k * Math.max(1, Math.round(g / 14))); altri.splice(pos - 1, 0, io);
    const st = altri.map((r, k) => ({ ...r, played: g, pts: pt(k), wins: Math.floor(pt(k) / 3), draws: pt(k) % 3, losses: Math.max(0, g - Math.floor(pt(k) / 3) - pt(k) % 3), gf: 40 - k, ga: 20 + k, gd: 20 - 2 * k }));
    C.patch({ week, calendar: cal, standings: st, morale: 60, teamChemistry: 55, ...(ob ? { seasonObjectives: [{ type: 'standing', target: ob, label: 'x', bonus: {} }] } : {}) });
    return { n, g, lega: lega.length }; }; });
  return { page, err, ctx };
}
const home = async page => { await page.evaluate(() => { const C = window.__CPM_CAREER; for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }); await sleep(900); await sgombra(page); };
const riq = page => page.evaluate(() => { const c = document.querySelector('[data-cpm="pres2588-card"]'); if (!c) return null; const r = c.getBoundingClientRect(); return { tipo: c.dataset.tipo, t: c.textContent, dentro: r.left >= 0 && r.right <= innerWidth + 0.5 && document.scrollingElement.scrollWidth <= innerWidth }; });
const foto = (page, n) => FOTO ? page.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 86 }) : null;
const snap = page => page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); return { mo: P.morale, tc: P.teamChemistry, pr: P.pres2588 || null, di: (P.diary || []).slice(-1)[0] || null, ra: P.pres870 || null }; });
const clicca = async (page, k) => { const b = page.locator(`[data-cpm="${k}"]`).first(); await b.scrollIntoViewIfNeeded().catch(() => {}); await sleep(250); await b.click({ timeout: 8000 }); };

/* la carriera vera propone anche altre finestre (rivale, storie): si risponde come farebbe un giocatore, prima di misurare */
const sgombra = async page => { for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0 && !x.querySelector('[data-cpm="discorso2588"]')).pop(); if (!d) return 0; const b = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (b) b.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(600); } };
async function regoleA(page) {
  const ris = { momenti: {}, falli: [], ape: [], sal: [] };
  const caso = async (n, o) => { await page.evaluate(o => window.__stato2588(o), o); await sleep(250); ris.momenti[n] = await page.evaluate(() => { const m = window.__CPM_2588.momento(window.__CPM_CAREER.snapshot()); return m ? m.tipo + (m.anno ? '+anno' : '') : null; }); };
  await caso('w17', { week: 17, es: ['V'], pos: 5 }); await caso('w18', { week: 18, es: ['V'], pos: 5 }); await caso('w20', { week: 20, es: ['V'], pos: 5 }); await caso('w23', { week: 23, es: ['V'], pos: 5 });
  await caso('bene', { week: 13, es: ['V', 'V'], pos: 5 }); await caso('nero', { week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 }); await caso('zona', { week: 13, es: ['P', 'P', 'N'], pos: 19 });
  await caso('fine', { week: 38, es: ['V'], pos: 4, ob: 6, tutte: true }); await caso('fineTitolo', { week: 38, es: ['V'], pos: 1, ob: 6, tutte: true }); await caso('fineMale', { week: 38, es: ['V'], pos: 11, ob: 6, tutte: true });
  for (const [cat, o] of [['alto', { week: 18, es: ['V'], pos: 4 }], ['meta', { week: 18, es: ['V'], pos: 10 }], ['zona', { week: 18, es: ['V'], pos: 19 }]]) {
    await page.evaluate(o => window.__stato2588(o), o); await sleep(250);
    const r = await page.evaluate((cat) => { const A = window.__CPM_2588; let P = window.__CPM_CAREER.snapshot(); const out = { ape: [], sal: [], scel: [], falli: [], eff: null };
      const testi = D => [D.frase1, D.parole, D.brindisi, ...(D.scelte || []).map(x => x.dici)].filter(Boolean);
      for (let k = 0; k < 12; k++) { P = { ...P, season: 3 + k, week: 18, pres870: { ...(P.pres870 || {}) } }; const m = A.momento(P); if (!m) { out.falli.push(cat + ' stagione ' + k + ' senza momento'); break; }
        const D = A.dati(P, m), D2 = A.dati(P, m); if (JSON.stringify(D) !== JSON.stringify(D2)) out.falli.push('dati diversi alla seconda lettura');
        for (const t of testi(D)) if (/undefined|NaN|null|\[object/.test(t)) out.falli.push(t);
        out.ape.push(D.frase1); out.sal.push(D.parole); out.scel.push(D.scelte[0].dici);
        const Q = A.applica(P, D, 'fine', k % 2 ? 'presidente' : 'compagni'); if (k === 0) out.eff = [Q.morale - P.morale, Q.teamChemistry - P.teamChemistry]; if (k === 1) { out.rap = rapporto1008(Q) - rapporto1008(P); if (out.rap !== 3) out.falli.push('rapporto col presidente +' + out.rap); } if (A.momento(Q)) out.falli.push('due volte nella stessa stagione'); if (A.applica(Q, D, 'fine', 'compagni').morale !== Q.morale) out.falli.push('effetto doppio'); P = Q; }
      const U = { ...P, proStatus: 'u18', season: 20, week: 18 }; for (let k = 0; k < 14; k++) { const m = A.momento({ ...U, season: 20 + k }); if (!m) { out.falli.push('Primavera senza Natale'); break; } const D = A.dati({ ...U, season: 20 + k }, m); if (/figli/.test(testi(D).join(' '))) out.falli.push('Primavera: figli'); if (!/dirigente/i.test(D.chi)) out.falli.push('Primavera: ' + D.chi); }
      return out; }, cat);
    const u = a => new Set(a).size; r.apU = u(r.ape); r.saU = u(r.sal); ris[cat] = r; ris.falli.push(...r.falli);
  }
  /* il brindisi d'inizio anno per 12 stagioni: mai la parola Natale, luoghi alternati; il secondo conforto della carriera e' a cena */
  for (const pos of [4, 19]) { await page.evaluate(o => window.__stato2588(o), { week: 20, es: ['V'], pos }); await sleep(250);
    const r = await page.evaluate(() => { const A = window.__CPM_2588; let P = window.__CPM_CAREER.snapshot(); const falli = [], luo = [], ape = [], sal = [];
      for (let k = 0; k < 12; k++) { P = { ...P, season: 3 + k, week: 20 }; const m = A.momento(P); if (!m || !m.anno) { falli.push('inizio anno assente'); break; } const D = A.dati(P, m), t = [D.testata, D.frase1, D.parole, D.brindisi, ...(D.scelte || []).map(x => x.dici)].join(' | '); if (/natale|feste|undefined|NaN|\[object/i.test(t)) falli.push(t); luo.push(D.luogo); ape.push(D.frase1); sal.push(D.parole); P = A.applica(P, D, 'fine', 'compagni'); }
      return { falli, luo: luo.filter(x => x === 'trattoria').length, ape: new Set(ape).size, sal: new Set(sal).size, rip: ape.some((x, i) => i && x === ape[i - 1]) }; });
    ris['anno' + pos] = r; ris.falli.push(...r.falli); if (r.luo !== 4 || r.rip) ris.falli.push('inizio anno: luoghi o aperture ' + JSON.stringify(r)); }
  /* la cena recuperata: solo se la corsa e' partita prima di Natale ed e' finita dopo le feste, una volta, senza parole di festa */
  for (const pos of [4, 19]) { await page.evaluate(o => window.__stato2588(o), { week: 26, es: ['V'], pos }); await sleep(250);
    ris.falli.push(...await page.evaluate(() => { const A = window.__CPM_2588, f = []; let P = { ...window.__CPM_CAREER.snapshot(), pres2588: undefined }; const S = P.season || 1;
      if (A.momento(P)) f.push('cena senza corsa'); if (recupera2588(P, S, 18) !== P || recupera2588(P, S - 1, 10) !== P || recupera2588({ ...P, week: 21 }, S, 10).pres2588) f.push('cena segnata a torto');
      for (let k = 0; k < 6; k++) { P = recupera2588({ ...P, season: S + k }, S + k, 10); const m = A.momento(P); if (!m || !m.cena) { f.push('cena assente'); break; } const D = A.dati(P, m), t = [D.testata, D.frase1, D.parole, D.brindisi, ...D.scelte.map(x => x.dici)].join(' | '); if (/natale|feste|\banno\b|undefined|NaN|\[object/i.test(t) || D.luogo !== 'trattoria') f.push(t); P = A.applica(P, D, 'fine', 'compagni'); if (A.momento(P)) f.push('cena due volte'); }
      return f; })); }
  await page.evaluate(o => window.__stato2588(o), { week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 }); await sleep(250);
  ris.conf = await page.evaluate(() => { const A = window.__CPM_2588; let P = window.__CPM_CAREER.snapshot(); const o = []; for (let k = 0; k < 4; k++) { P = { ...P, season: 3 + k, week: 13 }; const m = A.momento(P), D = A.dati(P, m); o.push(D.luogo + (D.f2588 ? '+spogliatoio' : '') + (D.brindisi ? '+brindisi' : '')); P = A.applica(P, D, 'fine', null); } return o; });
  /* [giro 2592] il tono segue quello che il club chiedeva ad agosto; la coppa vinta si nomina; due visite del presidente mai a meno di cinque settimane */
  const cat = async o => { await page.evaluate(o => window.__stato2588(o), o); await sleep(250); return page.evaluate(() => { const A = window.__CPM_2588, P = { ...window.__CPM_CAREER.snapshot(), pres2588: undefined }, m = A.momento(P); return m ? A.dati(P, m).ids[0].replace(/\d+$/, '') : null; }); };
  ris.toni = [await cat({ week: 18, es: ['V'], pos: 7, ob: 3 }), await cat({ week: 18, es: ['V'], pos: 5, ob: 3 }), await cat({ week: 18, es: ['V'], pos: 7, ob: 12 }), await cat({ week: 18, es: ['V'], pos: 3, ob: 3 }), await cat({ week: 38, es: ['V'], pos: 4, ob: 6, tutte: true })].join(',');
  if (await page.evaluate(() => { const A = window.__CPM_2588, P = { ...window.__CPM_CAREER.snapshot(), pres2588: undefined }; return !/^Il (presidente|dirigente)$/.test(A.dati(P, A.momento(P)).chi); })) ris.falli.push('nome del club sopra la frase');
  if (ris.toni !== 'n_sotto,n_meta,n_sopra,n_alto,g_ob') ris.falli.push('toni: ' + ris.toni);
  ris.falli.push(...await page.evaluate(() => { const A = window.__CPM_2588, P = { ...window.__CPM_CAREER.snapshot(), pres2588: undefined }, f = [], T = t => ({ ...P, trophies: [t] }), S = P.season, m = q => A.dati(q, A.momento(q)).ids[0];
    if (!/^g_coppa/.test(m(T({ season: S, club: P.club.n, type: 'cup' })))) f.push('coppa della stagione non nominata'); if (/^g_coppa/.test(m(T({ season: S - 1, club: P.club.n, type: 'cup' })))) f.push('coppa di un anno fa'); if (/^g_coppa/.test(m(T({ season: S, club: P.club.n, type: 'cup', isNational: true })))) f.push('coppa della Nazionale'); return f; }));
  await page.evaluate(o => window.__stato2588(o), { week: 21, es: ['P', 'P', 'N', 'P'], pos: 12 }); await sleep(250);
  ris.falli.push(...await page.evaluate(() => { const A = window.__CPM_2588, P = window.__CPM_CAREER.snapshot(), S = P.season, q = w => A.momento({ ...P, week: 23, pres2588: { v: [{ s: S, w, t: 'natale' }], u: [] } }); return [q(19) ? 'conforto quattro settimane dopo il brindisi' : null, q(18) ? null : 'conforto negato dopo cinque settimane', A.momento({ ...P, week: 15, pres2588: undefined }) ? 'conforto a ridosso del brindisi' : null].filter(Boolean); }));
  await page.evaluate(o => window.__stato2588(o), { week: 12, es: ['P', 'P', 'N', 'P'], pos: 2, ob: 6 }); await sleep(250); if (await page.evaluate(() => window.__CPM_2588.momento({ ...window.__CPM_CAREER.snapshot(), pres2588: undefined }))) ris.falli.push('conforto a una squadra seconda');
  if (JSON.stringify(ris.conf) !== '["club+spogliatoio","trattoria+brindisi","club+spogliatoio","trattoria+brindisi"]') ris.falli.push('conforto: ' + ris.conf);
  return ris;
}
async function scena(page, tipo) {
  const o = {}; const t0 = Date.now(), G = tipo === 'conforto' ? '__CPM_G854' : '__CPM_G2588';
  o.pronta = await page.waitForFunction(g => window[g] && (window[g].pronta || window[g].errore), G, { timeout: 150000 }).then(() => true).catch(() => false);
  o.righe = []; let f = 0;
  while (Date.now() - t0 < 260000) {
    const c = await page.evaluate(({ g, tipo }) => { const x = window[g] || {}, q = k => document.querySelector(`[data-cpm="${k}"]`); return { b: x.beat, fine: window.__CPM_FINE2588 || null, err: x.errore || null, beats: x.beats, bic: x.bicchieri || x.presi, corpi: x.corpi, gom: x.gomito, scelta: !!q('scelta2588') || !!q('scelta2588-compagni'), t: (q(tipo === 'conforto' ? 'parole2588' : 'frase2588') || {}).textContent || '' }; }, { g: G, tipo });
    if (c.gom) o.gom = c.gom; Object.assign(o, { beats: c.beats, corpi: c.corpi, bic: c.bic, err: c.err }); if (c.t && !o.righe.includes(c.t)) o.righe.push(c.t);
    if (c.fine) { o.fine = c.fine; break; }
    if (tipo === 'natale' && c.scelta && !o.scelto) { await foto(page, 'natale-scelta'); const ok = await page.evaluate(() => { const b = document.querySelector('[data-cpm="scelta2588-compagni"]'); if (!b) return false; b.click(); return true; }); if (ok) o.scelto = 1; }
    if (FOTO && c.b !== f) { f = c.b; await sleep(700); await foto(page, `${tipo}-b${c.b}`); }
    await sleep(200);
  }
  await sleep(900); return o;
}
/* [giro 2592] F: ogni serata si chiude e libera la memoria. Oggetti contati dal motore del browser (Runtime.queryObjects, come memoria-275), dopo la pulizia */
async function memoria(page, ctx) {
  const cdp = await ctx.newCDPSession(page);
  const conta = async (proto, f = 'function(){return this.length}') => { const p = await cdp.send('Runtime.evaluate', { expression: proto, objectGroup: 'm2588' }); if (!p.result.objectId) return 0; const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId, objectGroup: 'm2588' }); const r = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, returnByValue: true, functionDeclaration: f }); await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'm2588' }); return r.result.value; };
  const stato = async () => { await sleep(2500); const tele = await page.evaluate(() => document.querySelectorAll('canvas').length);/* per prima: il conto degli oggetti e' lento e lo spogliatoio finisce da solo */ for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(250); }
    const vivi = 'function(){return this.filter(c=>{try{return !c.isContextLost()}catch(e){return false}}).length}';
    const o = { ogg: await conta('THREE.Object3D.prototype'), scene: await conta('THREE.Scene.prototype'), gl: await conta('WebGL2RenderingContext.prototype', vivi) + await conta('WebGLRenderingContext.prototype', vivi), tele };
    o.mb = Math.round((await cdp.send('Runtime.getHeapUsage')).usedSize / 1e6); return o; };
  const nat = { week: 18, es: ['V'], pos: 5 }, nero = { week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 };
  const S = [['natale al club', 'natale', 3, nat], ['natale in trattoria', 'natale', 5, nat], ['conforto nello spogliatoio', 'conforto', 3, nero], ['conforto a cena', 'conforto', 3, nero, [{ s: 1, w: 9, t: 'conforto' }]], ['grazie', 'grazie', 3, { week: 38, es: ['V', 'V'], pos: 4, ob: 6, tutte: true }]];
  const base = await stato(), T = {}, falli = []; console.log('  F prima', JSON.stringify(base));
  for (let g = 1; g <= 2; g++) for (const [nome, tipo, season, st, v] of S) {
    await page.evaluate(({ st, v, season }) => { window.__CPM_FINE2588 = window.__CPM_G2588 = window.__CPM_G854 = null; window.__CPM_CAREER.patch({ season, pres2588: v ? { v, u: [] } : undefined, regia2593: undefined });/* [giro 2602] la prova torna indietro nelle settimane: la regia delle scene (giro 2593) vedeva una scena «vicina» e teneva fermo il conforto */ window.__stato2588(st); }, { st, v, season }); await home(page);
    const r = await riq(page); if (!r || r.tipo !== tipo) { falli.push(nome + ': riquadro assente'); continue; }
    const spo = nome.includes('spogliatoio'), G = spo ? '__CPM_G854' : '__CPM_G2588'; await clicca(page, 'pres2588-vai');
    if (!await page.waitForFunction(k => window[k] && window[k].pronta, G, { timeout: 150000 }).then(() => 1).catch(() => 0)) { falli.push(nome + ': scena non pronta'); break; }
    /* [giro 2568] le tele si contano appena la scena e' pronta: a macchina carica la pulizia della memoria dura piu' del discorso, che nel frattempo finisce da solo */
    const viva = await page.evaluate(() => document.querySelectorAll('canvas').length), a = await stato(), luogo = await page.evaluate(() => (window.__CPM_G2588 || {}).luogo || 'spogliatoio');
    await page.getByText('Salta', { exact: false }).first().click({ timeout: 20000 }).catch(() => {}); if (!await page.waitForFunction(() => window.__CPM_FINE2588, null, { timeout: 60000 }).then(() => 1).catch(() => 0)) falli.push(nome + ': non si chiude');
    await page.evaluate(() => { delete window.__CPM_G854_DBG; });/* il testimone di prova dello spogliatoio 854 tiene la scena per i suoi guardiani: e' del banco, non del gioco */
    const c = await stato(); (T[nome] = T[nome] || []).push(c); console.log(`  F giro ${g} ${nome} (${luogo}) aperta ${JSON.stringify(a)} chiusa ${JSON.stringify(c)}`);
    if (!(a.scene > 0 && viva > base.tele && (a.tele <= base.tele || a.gl > base.gl))) falli.push(nome + ': scena aperta non misurata');
    if (c.tele !== base.tele || c.gl > base.gl || c.scene > 2/* al massimo l'ultima chiusa per ciascuno dei due componenti (React ne tiene la chiusura), mai una in piu' a ogni giro */) falli.push(`${nome}: a scena chiusa tele ${c.tele} contesti ${c.gl} scene ${c.scene}`);
    if (g === 2 && T.grazie && c.ogg > T.grazie[0].ogg * 1.02 + 5) falli.push(`${nome}: oggetti ${T.grazie[0].ogg} (fine del primo giro) → ${c.ogg}`);
  }
  const f = k => { const x = T['grazie'] && T['grazie'][k]; return x ? x.mb : null; }; if (!(f(1) <= f(0) + 12)) falli.push(`memoria a fine giro ${f(0)} → ${f(1)} MB`);
  return { base, fine: [T.grazie && T.grazie[0], T.grazie && T.grazie[1]], falli };
}
/* [giro 2592 bis] IL PRESIDENTE E' UNA PERSONA SOLA: per tre club il viso della tavolata, quello del discorso nello spogliatoio e quello della firma del contratto (scena vera) sono lo stesso ritratto */
async function visoG(page) {
  return page.evaluate(async () => { const F = window.figurina240, out = []; let P = {};
    window.figurina240 = function (av, chiave, scena, ruolo, tipo) { const fg = F.apply(this, arguments); if (ruolo === 'presidente' || (typeof tipo === 'string' && tipo === 'dirigente')) P[scena] = fg && fg.file; return fg; };
    const mister = { name: 'Carlo Bruni' }, compagni = ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map((n, i) => ({ name: 'A. ' + n, num: 12 + i })), S0 = window.__CPM_CAREER.snapshot();
    const monta = async (C, props, pronta) => { P = {}; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(el); const r = ReactDOM.createRoot(el); r.render(React.createElement(C, props)); const t0 = Date.now(); while (!Object.values(P).length && Date.now() - t0 < 60000) await new Promise(q => setTimeout(q, 200)); const v = { ...P }; r.unmount(); el.remove(); await new Promise(q => setTimeout(q, 400)); return v; };
    for (const id of ['juve', 'alm', 'ata']) { const club = CLUBS.find(c => c.id === id) || S0.club, D = t => ({ tipo: t, vr: 0, testata: 'x', chi: 'x', frase1: 'x', frase2: 'x', brindisi: 'x' }), com = { club, mister, compagni, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante' };
      const dc = window.__CPM_2588.dati({ ...S0, club, pres2588: undefined }, { tipo: 'conforto', F: window.__F2588 });
      out.push({ id, firma: Object.values(await monta(FirmaStage1019, { club, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }))[0] || null, tavola: Object.values(await monta(DiscorsoStage2588, { ...com, dati: D('natale') }))[0] || null, spogliatoio: Object.values(await monta(Spogliatoio854, { ...com, tipo: 'sconfitta', dopo: dc }))[0] || null }); }
    window.figurina240 = F; return out; });
}
async function giro(rosso) {
  const b = rosso ? 'rosso' : 'verde', { page, err, ctx } = await apri(rosso); console.log(`── braccio ${b}`);
  if (!rosso && fa('A')) { const r = await regoleA(page), M = r.momenti;
    add(b, 'A REGOLE', M.w17 === null && M.w18 === 'natale' && M.w20 === 'natale+anno' && M.w23 === null && M.bene === null && M.nero === 'conforto' && M.zona === 'conforto' && M.fine === 'grazie' && M.fineTitolo === null && M.fineMale === null
      && !r.falli.length && ['alto', 'meta', 'zona'].every(k => r[k].saU >= 12 && r[k].ape.every((x, i) => !i || x !== r[k].ape[i - 1])) && r.alto.eff[0] === 2 && r.alto.eff[1] === 2,
      `momenti ${JSON.stringify(M)} · aperture diverse su 12 Natali ${['alto', 'meta', 'zona'].map(k => r[k].apU)} · saluti ${['alto', 'meta', 'zona'].map(k => r[k].saU)} · effetti ${r.alto.eff} · falli ${JSON.stringify(r.falli.slice(0, 5))}`); }
  const casi = { B: ['natale', { week: 18, es: ['V', 'N', 'V'], pos: 5 }, 2], C: ['conforto', { week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 }, 4], D: ['grazie', { week: 38, es: ['V', 'V'], pos: 4, ob: 6, tutte: true }, 3] };
  for (const k of ['B', 'C', 'D']) if (fa(k)) { const [tipo, st, mo] = casi[k], nome = k + ' ' + tipo.toUpperCase();
    await page.evaluate(o => { window.__CPM_FINE2588 = null; window.__CPM_CAREER.patch({ pres2588: undefined, regia2593: undefined }); window.__stato2588(o); }, st); await home(page); const r = await riq(page);
    if (!r) { add(b, nome, false, 'riquadro assente'); continue; }
    if (FOTO && !rosso) { await page.locator('[data-cpm="pres2588-card"]').scrollIntoViewIfNeeded(); await sleep(300); await foto(page, 'home-' + tipo); }
    const p0 = await snap(page); await clicca(page, 'pres2588-vai'); let o;
    if (k === 'D' && !FOTO) { await page.waitForFunction(() => window.__CPM_G2588 && window.__CPM_G2588.pronta, null, { timeout: 150000 }).catch(() => {}); await page.getByText('Salta', { exact: false }).first().click({ timeout: 20000 }).catch(() => {}); await page.waitForFunction(() => window.__CPM_FINE2588, null, { timeout: 40000 }).catch(() => {}); o = { fine: await page.evaluate(() => window.__CPM_FINE2588), pronta: true, righe: ['-'] }; await sleep(900); }
    else o = await scena(page, tipo);
    const p1 = await snap(page), r1 = await riq(page);
    add(b, nome, r.tipo === tipo && r.dentro && o.pronta && !o.err && !!o.fine && p1.mo - p0.mo === mo && (k !== 'B' || (Object.values(o.gom || {}).length === 2 && Object.values(o.gom).every(g => g.giu >= 0.12 && g.lato <= 0.12) && p1.tc - p0.tc === 2 && o.scelto && o.fine.k === 'compagni')) && (k !== 'C' || o.righe.length > 0) && p1.pr && p1.pr.v.length === 1 && p1.pr.v[0].t === tipo && !!p1.di && !r1 && !err.length,
      `riquadro «${r.t.slice(0, 120)}» dentro ${r.dentro} · scena ${JSON.stringify(o).slice(0, 420)} · morale +${p1.mo - p0.mo} · intesa +${p1.tc - p0.tc} · diario «${p1.di && p1.di.headline}: ${p1.di && p1.di.body}» · riquadro dopo ${!!r1} · gomiti ${JSON.stringify(o.gom || null)} · errori ${JSON.stringify(err)}`); }
  if (!rosso && fa('E')) { await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ pres2588: undefined, regia2593: undefined }); window.__stato2588({ week: 18, es: ['V'], pos: 8 }); }); await home(page);
    const p0 = await snap(page), r0 = await riq(page); if (r0) await clicca(page, 'pres2588-no'); await sleep(700); const p1 = await snap(page), r1 = await riq(page);
    add(b, 'E NON ORA', !!r0 && !r1 && p1.mo === p0.mo && p1.tc === p0.tc && p1.pr && p1.pr.v.length === 1 && !err.length, `riquadro ${!!r0} → ${!!r1} · morale +${p1.mo - p0.mo} · ${JSON.stringify(p1.pr)} · errori ${JSON.stringify(err)}`); }
  if (!rosso && fa('F')) { const m = await memoria(page, ctx); add(b, 'F MEMORIA', !m.falli.length && !err.length, `prima ${JSON.stringify(m.base)} · dopo 5 scene ${JSON.stringify(m.fine[0])} · dopo 10 ${JSON.stringify(m.fine[1])} · falli ${JSON.stringify(m.falli)} · errori ${JSON.stringify(err)}`); }
  if (!rosso && fa('G')) { await page.evaluate(() => { window.__CPM_CAREER.patch({ pres2588: undefined, regia2593: undefined }); window.__stato2588({ week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 }); }); await sleep(400);
    await page.evaluate(() => { const m = window.__CPM_2588.momento(window.__CPM_CAREER.snapshot()); window.__F2588 = m && m.F; }); const v = await visoG(page);
    add(b, 'G STESSO VISO', v.length === 3 && v.every(x => x.firma && x.firma === x.tavola && x.firma === x.spogliatoio) && new Set(v.map(x => x.firma)).size >= 2 && !err.length, `${JSON.stringify(v)} · errori ${JSON.stringify(err)}`); }
  await ctx.close();
}
for (const r of (process.env.CPM_BRACCIO === 'verde' ? [false] : process.env.CPM_BRACCIO === 'rosso' ? [true] : [false, true])) await giro(r);
if (fa('H') && process.env.CPM_BRACCIO !== 'rosso') { const { scatti } = await import('./fluida-2588.mjs'), h = {}; for (const s of ['pres2588', 'conf2588']) h[s] = await scatti(browser, port, s);
  add('verde', 'H SCATTI', h.pres2588.corpi >= 7 && h.conf2588.corpi >= 7 && !h.pres2588.sc.length && !h.conf2588.sc.length, JSON.stringify(h)); }
await browser.close(); srv.close();
const V = esiti.filter(x => x.b === 'verde'), R = esiti.filter(x => x.b === 'rosso'), parz = SOLO.length || process.env.CPM_BRACCIO;
const verde = V.length === 8 && V.every(x => x.ok), cade = R.length === 3 && R.every(x => !x.ok), ok = !parz && verde && cade;
console.log(`\npresidente-2588: ${parz ? 'PARZIALE (non vale)' : ok ? 'VERDE' : 'ROSSO'} — verde ${V.filter(x => x.ok).length}/${V.length} · rosso ${R.length ? (cade ? 'cade su Natale, conforto e grazie' : 'NON cade') : 'non girato'}`);
process.exit(ok ? 0 : 1);
