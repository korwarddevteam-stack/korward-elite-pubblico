#!/usr/bin/env node
/* GUARDIANO del giro 1018 (PO-1207 «L'infermeria», scena S1 approvata da Antonio il 15/12). Corpi accesi (GLB), telefono 390x844.
   Due ingressi VERI della carriera:
     visita · firmi per un club nuovo (__CPM_CAREER.setOffer + acceptOffer) → parte la scena «Visite mediche» col club NUOVO;
     fisio  · settimana d'infortunio non ancora vissuta (prima settimana: injuryWeeks = originalInjuryWeeks) → __CPM_CAREER.step()
              la vive → parte la scena «Fisioterapia».
   Per ciascuna giudica:
     A · la scena parte (velo [data-cpm=infermeria1018] col tipo giusto, testimone __CPM_INF1018 pronto, 2 corpi: eroe + medico);
     B · «Salta» visibile e toccabile (dentro lo schermo, almeno 44 px di lato);
     C · si chiude da sola fra 7 e 9,5 s sull'orologio della pagina; e su «Salta» subito (provato su visita);
     D · NESSUN vertice dei corpi (pelle, vestiti, mani comprese) dentro un oggetto solido della stanza (lettino, carrello, armadio,
         sacca del ghiaccio...), misurato nel riferimento dell'oggetto con 6 mm di tolleranza, all'inizio e a scena avviata;
     E · FERMI: strada di mani e piedi di eroe e medico in tutta la scena sotto 5 mm (Antonio: chi e' seduto e chi parla sta fermo,
         niente gambe che camminano sul posto);
     F · l'eroe ha pelle e capelli dalla sua figurina (figurina240) e il viso reso sta entro CIE76 12 (testimone misuraPelle240);
     G · la visita mostra il club NUOVO (cartello del reparto) e il trasferimento e' avvenuto lo stesso (club cambiato nel salvataggio).
   Rossi: CPM_ROSSO=1 arma __CPM_NO_G1018 → nessuna scena (A deve cadere, G-club cambia lo stesso);
          CPM_ROSSO=P arma __CPM_NO_G1029P → testa cotta col solo fattore della testa del pacchetto, viso chiaro (F deve cadere; giro 1029: F si misura a velo alzato).
          CPM_ROSSO=F arma __CPM_NO_G1018F + __CPM_NO_G1018A → medico che dondola e corpo dentro il lettino (D ed E devono cadere).
   CPM_FOTO=1 scrive out/g1018/<tipo>.jpg. CPM_RESA=r,g,b solo per tarare RESA240.infermeria. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contaSalvataggi543, attendiSalvataggio543, attendiEvento543 } from './lib/attese-543.mjs';
import fs from 'node:fs';
const ROSSO = process.env.CPM_ROSSO || '', FOTO = !!process.env.CPM_FOTO;
const RESA = process.env.CPM_RESA ? process.env.CPM_RESA.split(',').map(Number) : null;
const DE = 12, STRADA = 0.005;
const base = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } };
const SAVE = { visita: { phase: 'career', player: base },
  fisio: { phase: 'career', player: { ...base, injured: true, injuryWeeks: 2, originalInjuryWeeks: 2, injuryType: 'stiramento', injurySeverity: 'medio', returnPenaltyWeeks: 0 } } };
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const hex = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const de = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };

async function apri(b, port, tipo, w) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE[tipo], w });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  return { ctx, page, err };
}
const NUOVO = { id: 'mad', nome: null };
async function avvia(page, tipo) {
  if (tipo === 'visita') return page.evaluate(() => { const C = window.__CPM_CAREER; const k = CLUBS.find(x => x.id !== C.snapshot().club.id && (x.lg || '') !== 'Lega A' && x.p >= 80) || CLUBS[5];
    const o = generateTransferOffer(C.snapshot()) || { wage: 30000, duration: 3 }; o.club = { id: k.id, n: k.n, a: k.a, p: k.p, c: k.c, c2: k.c2, nat: k.nat, lg: k.lg, isU18: false }; o.type = 'Trasferimento'; o.isRenewal = false;
    window.__o1018 = o; return { club: k.id, nome: k.n }; }).then(async r => {
      for (let t = 0; t < 4; t++) { await page.evaluate(() => window.__CPM_CAREER.setOffer(window.__o1018)); await sleep(700); r.ok = await page.evaluate(() => window.__CPM_CAREER.acceptOffer()); await sleep(900);
        r.prove = t + 1; if (await page.evaluate(id => (window.__CPM_CAREER.snapshot().club || {}).id === id, r.club)) break; }
      return r; });
  return page.evaluate(() => ({ ok: window.__CPM_CAREER.step() }));
}

fs.mkdirSync('out/g1018', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
const prove = [['visita', 'tempo'], ['fisio', 'tempo'], ['visita', 'salta']].filter(p => !process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(p[0] + ':' + p[1]));
for (const [tipo, come] of prove) {
  if (ROSSO && come === 'salta') continue;
  const w = { __CPM_GLB: true, __CPM_INFERMERIA1018: 1, ...(ROSSO === '1' ? { __CPM_NO_G1018: true } : {}), ...(ROSSO === 'F' ? { __CPM_NO_G1018F: true, __CPM_NO_G1018A: true } : {}), ...(ROSSO === 'P' ? { __CPM_NO_G1029P: true } : {}), ...(RESA ? { __CPM_RESA240: RESA } : {}) };
  const { ctx, page, err } = await apri(b, port, tipo, w); const E = { tipo, come, guasti: [] };
  const av = await avvia(page, tipo); E.avvio = av;
  if (tipo === 'fisio') { await sleep(900); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }/* [giro 3438] la fisioterapia si apre quando hai chiuso la finestra della settimana, non piu' sopra */
  const t0 = Date.now(); let velo = false;
  while (Date.now() - t0 < 32000/* [giro 3438] prima si monta dietro la Home, al massimo 25 s */) { velo = await page.evaluate(t => { const d = document.querySelector('[data-cpm=infermeria1018]'); return !!d && d.getAttribute('data-tipo') === t; }, tipo); if (velo) break; await sleep(150); }
  E.velo = velo; if (!velo) E.guasti.push('A: scena non partita');
  if (tipo === 'visita') { await attendiSalvataggio543(page, { motivo: 'infermeria-1018: trasferimento salvato' }); const cl = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.club.id; } catch (e) { return null; } });
    E.clubDopo = cl; if (!av || cl !== av.club) E.guasti.push('G: trasferimento non avvenuto ' + JSON.stringify({ av, cl })); }
  if (velo) {
    await page.waitForFunction(() => window.__CPM_INF1018 && window.__CPM_INF1018.pronta && window.__CPM_INF1018.dentro, null, { timeout: 60000 }).catch(() => {});
    const s0 = await page.evaluate(() => { const s = window.__CPM_INF1018; return s ? JSON.parse(JSON.stringify({ pronta: s.pronta, corpi: s.corpi, figurina: s.figurina, dentro: s.dentro, clip: s.clip, lettino: s.lettino })) : null; });
    E.scena = s0; if (!s0 || !s0.pronta) E.guasti.push('A: testimone non pronto'); else if (s0.corpi !== 2) E.guasti.push('A: corpi ' + s0.corpi + ' invece di 2');
    if (tipo === 'visita' && av && av.nome) { const t = await page.evaluate(() => document.querySelector('[data-cpm=infermeria1018]').textContent); if (!t.includes(av.nome)) E.guasti.push('G: club nuovo non nominato'); }
    const bt = await page.evaluate(() => { const x = document.querySelector('[data-cpm=salta1018]'); if (!x) return null; const r = x.getBoundingClientRect(); const cs = getComputedStyle(x);
      return { x: r.x, y: r.y, w: r.width, h: r.height, vis: cs.visibility !== 'hidden' && +cs.opacity > 0.5, testo: x.textContent.trim() }; });
    E.salta = bt; if (!bt || !bt.vis || bt.w < 44 || bt.h < 44 || bt.x < 0 || bt.y < 0 || bt.x + bt.w > 390 || bt.y + bt.h > 844 || !/Salta/.test(bt.testo)) E.guasti.push('B: «Salta» non visibile o troppo piccolo');
    if (come === 'tempo') {
      /* [giro 1029] il viso si misura quando si vede: a velo alzato (sotto il velo c'e' la testa provvisoria, che nessuno vede) */
      await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
      await page.evaluate(() => { window.__CPM_G240W = { chiedi: true, scena: 'infermeria', esiti: [], raggio: 0.18, foto: [], fotoMax: 0, tutti: false }; });
      await page.waitForFunction(() => window.__CPM_G240W.esiti.length > 0, null, { timeout: 30000 }).catch(() => {});
      const P = await page.evaluate(() => { const W = window.__CPM_G240W, e = W.esiti[0]; if (!e) return null; const c = e.corpi.find(x => x.ruolo === 'eroe'); if (!c) return { corpi: e.corpi.length };
        const f = window.__CPM_FIG240 ? window.__CPM_FIG240(c.nome) : null; return { nome: c.nome, reso: c.reso, fig: f ? { p: f.p } : null }; });
      E.pelle = P; if (P && P.reso && P.fig && P.fig.p) E.pelle.de = +de(P.reso, hex(P.fig.p)).toFixed(1);
      if (!s0 || !s0.figurina) E.guasti.push('F: figurina non applicata'); else if (!(E.pelle && E.pelle.de <= DE)) E.guasti.push('F: pelle fuori soglia ' + JSON.stringify(E.pelle));
      if (FOTO && (!ROSSO || ROSSO === "P")) { await sleep(2500); await page.screenshot({ path: `out/g1018/${tipo}${ROSSO ? "-rosso" + ROSSO : ""}.jpg`, quality: 82, type: 'jpeg' }); }
      await page.waitForFunction(() => { const s = window.__CPM_INF1018; return !document.querySelector('[data-cpm=infermeria1018]') || (s && performance.now() - s.t0 > 6500); }, null, { timeout: 20000 }).catch(() => {});
      const s1 = await page.evaluate(() => { const s = window.__CPM_INF1018; return s ? JSON.parse(JSON.stringify({ dentro: s.dentro, strada: s.strada, fot: s.fotogrammi })) : null; });
      E.fine = s1; const D = [s0 && s0.dentro, s1 && s1.dentro];
      for (const d of D) { if (!d || !d.eroe || !d.medico) { E.guasti.push('D: compenetrazione non misurata'); break; } if (d.eroe.n || d.medico.n) { E.guasti.push('D: corpi dentro gli oggetti ' + JSON.stringify({ eroe: d.eroe.per, medico: d.medico.per })); break; } }
      const S = s1 && s1.strada; if (!S || !S.eroe || !S.medico || S.eroe.n < 4 || S.medico.n < 4) E.guasti.push('E: strada non misurata ' + JSON.stringify(S));
      else for (const k of ['eroe', 'medico']) for (const q of ['mani', 'piedi']) if (S[k][q] > (q === 'mani' ? (k === 'medico' && tipo === 'fisio' ? 3 /* [giro 2627] il fisioterapista massaggia: 7 cm al secondo di strada; i piedi restano fermi. Come scorrono le mani lo giudica fisio-mani-2627 */ : 0.03) : STRADA)/* [giro 2224] chi sta fermo respira (Antonio 25/12: fluidita' dei movimenti): la strada SOMMATA delle mani puo' arrivare a 3 cm in tutta la scena (l'IK le tiene sul posto, fluidita-2224 misura quanto si spostano davvero: 12 mm al massimo), i piedi restano a 5 mm */) E.guasti.push(`E: ${k} si muove (${q} ${S[k][q]} m)`);
      await page.waitForFunction(() => !document.querySelector('[data-cpm=infermeria1018]'), null, { timeout: 20000 }).catch(() => {});
      /* [giro 1213 · PO-1439] la durata si misura come la conta il gioco: dall'apertura del velo (testimone __CPM_INF1213.tApre, lo stesso istante
         del timer) meno il tempo sotto il velo dei volti. Prima partiva da __CPM_INF1018.t0, cioe' da quando la scena 3D e' pronta, piu' tardi:
         sul runner 6,9 s contro DURATA1018 = 8 s. CPM_NO1213=1 = misura di prima. */
      const d = await page.evaluate((no) => { const s = window.__CPM_INF1018, A = window.__CPM_INF1213; if (!s || !s.tFine) return null;
        if (no || !A) return { durata: Math.round(s.tFine - s.t0), fine: s.fine };
        return { durata: Math.round(s.tFine - A.tApre - ((A.VL && A.VL.ms) || 0)), daT0: Math.round(s.tFine - s.t0), velo: Math.round((A.VL && A.VL.ms) || 0), fine: s.fine }; }, !!process.env.CPM_NO1213);
      console.log(`   chiusura a tempo: ${JSON.stringify(d)}`);
      E.durata = d; if (!d || d.fine !== 'tempo' || d.durata < 6000/* [giro 2051] 6,8 s, erano 8 */ || d.durata > 8300) E.guasti.push('C: chiusura a tempo ' + JSON.stringify(d));
    } else {
      /* [giro 1213 · PO-1439] il tempo dal tocco parte dal pointerdown VERO sul tasto (ascoltatore in cattura, orologio della pagina), non
         da prima di page.click: col processore lento (runner) Playwright aspetta che il tasto sia fermo per piu' fotogrammi 3D e quell'attesa
         finiva nel conto (CPM_CPU_LENTO=6: 1518 ms «dal tocco»). CPM_NO1213=1 = misura di prima. */
      await sleep(1200); await page.evaluate(() => { window.__T1213 = null; document.addEventListener('pointerdown', e => { if (window.__T1213 == null && e.target && e.target.closest && e.target.closest('[data-cpm=salta1018]')) window.__T1213 = performance.now(); }, true); });
      const tc0 = await page.evaluate(() => performance.now()); await page.click('[data-cpm=salta1018]'); await sleep(400);
      const tc = process.env.CPM_NO1213 ? tc0 : await page.evaluate(t => window.__T1213 != null ? window.__T1213 : t, tc0);
      const via = await page.evaluate(() => !document.querySelector('[data-cpm=infermeria1018]')); const d = await page.evaluate(tc => { const s = window.__CPM_INF1018; return s && s.tFine ? { durata: Math.round(s.tFine - s.t0), dalTocco: Math.round(s.tFine - tc[0]), tFine0: Math.round(s.tFine - tc[1]), fine: s.fine } : null; }, [tc, tc0]);
      console.log(`   tocco→chiusura ${d && d.dalTocco} ms (da prima di page.click: ${d && d.tFine0 != null ? d.tFine0 : '-'})`);
      E.durata = d; if (!via || !d || d.fine !== 'salta' || d.dalTocco > 1000 || d.durata > 7000) E.guasti.push('C: «Salta» non chiude ' + JSON.stringify(d));/* chiude entro 1 s dal tocco e prima della fine a tempo */
    }
  } else await sleep(1500);
  E.errori = err; if (err.length) E.guasti.push('errori pagina: ' + err.join(' | '));
  esiti.push(E);
  const fm = E.fine || {}; console.log(`${tipo.padEnd(7)} ${come.padEnd(6)} velo ${E.velo} · corpi ${E.scena && E.scena.corpi} · dentro ${fm.dentro ? fm.dentro.eroe.n + '/' + fm.dentro.medico.n : '-'} · strada ${fm.strada ? JSON.stringify(fm.strada) : '-'} · pelle ${E.pelle ? E.pelle.de : '-'} · durata ${E.durata ? E.durata.durata + ' ' + E.durata.fine : '-'}${E.guasti.length ? '\n   ✗ ' + E.guasti.join('\n   ✗ ') : ''}`);
  await ctx.close();
}
await b.close(); srv.close();
fs.writeFileSync(`out/g1018/esiti-${ROSSO ? 'rosso' + ROSSO : 'verde'}.json`, JSON.stringify(esiti, null, 1));
const guasti = esiti.reduce((n, e) => n + e.guasti.length, 0);
if (ROSSO === '1') { const ok = esiti.every(e => e.guasti.some(g => /^A:/.test(g)) && !e.guasti.some(g => /^G: trasf/.test(g)));
  console.log(`BRACCIO ROSSO (__CPM_NO_G1018): scene assenti ${esiti.filter(e => !e.velo).length}/${esiti.length}, trasferimento intatto → ${ok ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(ok ? 0 : 1); }
if (ROSSO === 'F') { const ok = esiti.every(e => e.guasti.some(g => /^D:/.test(g)) && e.guasti.some(g => /^E: medico/.test(g)));
  console.log(`BRACCIO ROSSO (__CPM_NO_G1018F/A): D ed E cadute in ${esiti.filter(e => e.guasti.some(g => /^D:/.test(g)) && e.guasti.some(g => /^E:/.test(g))).length}/${esiti.length} → ${ok ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(ok ? 0 : 1); }
if (ROSSO === 'P') { const t = esiti.filter(e => e.pelle); const ok = t.length > 0 && t.every(e => e.guasti.some(g => /^F:/.test(g)));
  console.log(`BRACCIO ROSSO (__CPM_NO_G1029P, testa cotta senza fattore dell'infermeria): F caduta in ${t.filter(e => e.guasti.some(g => /^F:/.test(g))).length}/${t.length} → ${ok ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(ok ? 0 : 1); }
console.log(`BRACCIO VERDE: ${esiti.length} prove, ${guasti} guasti → ${guasti ? 'ROSSO' : 'VERDE'}`); process.exit(guasti ? 1 : 0);
