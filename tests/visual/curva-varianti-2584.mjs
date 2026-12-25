#!/usr/bin/env node
/* [giri 2584-2587 · PO-2811-2814 «I player non devono stufarsi mai di giocare, deve essere una sorpresa continua»] GUARDIANO DELLE VARIANTI
   della squadra sotto la curva (la scena di base la guarda sotto-curva-2583).
   A. LA SCELTA: promozione e salvezza all'ultima giornata (anche col pareggio), trasferta, maglia dell'eroe, fischi e applausi secondo la
      stagione, e mai la stessa versione due volte di fila quando il registro delle scene c'e'.
   B. LA SCENA, coi corpi accesi e il tempo inchiodato: l'onda corre lungo la fila, tutti giu' e poi in piedi, l'applauso alto in trasferta, la
      maglia che parte dalle mani dell'eroe e arriva fra i tifosi, le mani unite e l'inchino nelle scuse, l'eroe un passo avanti. Costo sotto i tetti.
   C. PARTITA VERA: 2-0 in trasferta nel derby -> una versione della festa, con la sua frase, e fine nei tempi.
   ROSSO (__CPM_NO_G2584): nessuna variante, la scena torna sempre quella di prima.
   Uso: npm run curva-varianti-2584 (verde poi rosso) · CPM_SOLO=verde|rosso */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs'); const { partita2583, fuoriScelta2587 } = await import('./curva-2583-partita.mjs');
const TETTI = JSON.parse(fs.readFileSync(new URL('./tetti-1631.json', import.meta.url))), q0 = TETTI.base.notte.gi14, tt = { c: Math.round(q0.chiamate * TETTI.margine.chiamate), t: Math.round(q0.triangoli * TETTI.margine.triangoli) };
const righe = []; const metti = (nome, ok, dett = '') => { righe.push({ nome, ok }); console.log(`  ${ok ? 'ok ' : 'NO '} ${nome}${dett ? ' · ' + dett : ''}`); };

async function apri(b, port, no) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await installCdnRoutes(p);
  await p.addInitScript(no => { for (const k of no) window[k] = 1; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; if (no.includes('__FOLLA')) window.__CPM_CROWD_OVERRIDE = { tier: 'big', fill: 0.92, awayFill: 0.8, intensity: 0.9, capacity: 40000, attendance: 37000, seed: 7, meteo23: '' };/* il provino ha la curva vuota: li' la scena non c'e' mai. Solo per la maglia donata: i tetti di costo sono misurati sul provino */
    const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer, F = window.__F = { c: 0, t: 0, n: 0 }; const N = function (x) { const r = new O(x), R = r.render.bind(r); r.render = (s, c) => { const o = R(s, c); if (s && s.isScene) { F.c += r.info.render.calls; F.t += r.info.render.triangles; } return o; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; const giro = () => { F.n++; requestAnimationFrame(giro); }; requestAnimationFrame(giro); }, 5); }, no);
  await openMatch(p, port, { name: 'Curva2584' }); await sleep(2500); await p.evaluate(() => { window.__CPM_TEMPO420 = 2; }); await sleep(1000); await fuoriScelta2587(p); return { ctx, p, err };
}
async function scelta(p) {
  const r = await p.evaluate(() => { const C = window.__CPM_CURVA2583, V = window.__CPM_VAR2584, f = (a, o) => { const r = V.scegli(C(a), o); return r ? r : {}; }, N = V.nomi;
    const lg = LEAGUE_PAIRS[0], sq = (io, id) => Array.from({ length: 18 }, (_, i) => ({ id: 's' + i, n: 'S' + i, p: 90 - i, pts: 60 - i * 3, played: 33 })).map(x => x.id === id ? { ...x, pts: io } : x);
    const P = (l, id, io, mh = []) => ({ proStatus: 'pro', season: 1, week: 38, club: { id, n: id.toUpperCase(), lg: l }, standings: sq(io, id), matchHistory: mh, calendar: [{ week: 38, opponentId: 's9', played: false }] }), T = window.__CPM_TRAG2583;
    const giri = []; let k = []; for (let i = 0; i < 6; i++) { const x = f({ gf: 2, gs: 1, derby: true }, { viste: k }); giri.push(x.variante); k = [...k, x.idx]; }
    const scuse = []; k = []; for (let i = 0; i < 6; i++) { const x = f({ gf: 0, gs: 3 }, { viste: k }); scuse.push(x.variante); k = [...k, x.idx]; }
    const pers = n => Array.from({ length: n }, () => ({ season: 1, won: false, drew: false })), pt = a => ({ gf: 0, gs: 4, ...a });
    return { promo: T(P(lg[1], 's3', 55), 's9', 1, 0), promoNo: T(P(lg[1], 's3', 48), 's9', 1, 0), promoV: f({ gf: 1, gs: 0, promozione: true, ultima: true }, { viste: [] }), salvaPari: T(P(lg[0], 's14', 18), 's9', 1, 1), salvaV: f({ gf: 1, gs: 1, salvezza: true, ultima: true }, { viste: [] }), pari: C({ gf: 1, gs: 1, derby: true }),
      fuori: f({ gf: 2, gs: 0, derby: true, casa: false }, { casa: false, viste: [] }), eroe: f({ gf: 3, gs: 1, derby: true }, { golEroe: 2, scarto: 2, viste: [] }), eroe2: f({ gf: 3, gs: 1, derby: true }, { golEroe: 2, scarto: 2, viste: [N.indexOf('maglia')] }), giri, scuse,
      bene: V.stagione(P(lg[0], 's9', 58)), male: V.stagione(P(lg[0], 's2', 20)), serie: V.stagione(P(lg[0], 's9', 33, pers(3))), norma: V.stagione(P(lg[0], 's9', 33)),
      tBene: C(pt({ stagione: 'bene' })), tNorma: C(pt({})), tMale: C(pt({ gs: 3, stagione: 'male' })), tDerby: C(pt({ stagione: 'bene', derby: true })), solo: f(pt({ gs: 3 }), { viste: [5, 6] }), soloF: f(pt({}), { viste: [5, 6] }), senza: [0, 1, 2, 3, 4, 5].map(g => f({ gf: 2, gs: 1, derby: true }, { giro: g }).variante) }; });
  const J = JSON.stringify;
  metti('A. promozione: solo se le terze non ti prendono piu\'', !!r.promo.promozione && !r.promoNo.promozione && r.promoV.titolo === 'Promossi' && r.promoV.variante === 'giu', J([r.promo, r.promoNo, r.promoV.titolo, r.promoV.variante]));
  metti('A. salvezza all\'ultima giornata, anche col pareggio', !!r.salvaPari.salvezza && r.salvaV.tipo === 'festa' && /ultima giornata/.test(r.salvaV.titolo) && r.pari === null, J([r.salvaPari, r.salvaV.titolo]));
  metti('A. in trasferta si va dal settore ospiti', r.fuori.variante === 'trasferta' && /settore ospiti/.test(r.fuori.riga), r.fuori.riga);
  metti('A. l\'eroe decisivo dona la maglia, ma non ogni volta', r.eroe.variante === 'maglia' && r.eroe.dona === true && r.eroe2.variante !== 'maglia', J([r.eroe.variante, r.eroe2.variante]));
  metti('A. mai due volte di fila la stessa', r.giri.every((x, i) => !i || x !== r.giri[i - 1]) && new Set(r.giri).size === 3 && r.scuse.every((x, i) => !i || x !== r.scuse[i - 1]) && new Set(r.scuse).size === 3 && new Set(r.senza).size === 3, J([r.giri, r.scuse, r.senza]));
  metti('A. come va la stagione', r.bene === 'bene' && r.male === 'male' && r.serie === 'male' && r.norma === null, J([r.bene, r.male, r.serie, r.norma]));
  metti('A. fischi e applausi seguono la stagione', r.tBene.tifo === 'applausi' && r.tNorma.tifo === 'fischi' && r.tMale.tifo === 'fischi' && r.tDerby.tifo === 'fischi', J([r.tBene.riga, r.tMale.riga]));
  metti('A. si fa avanti da solo: maglia con gli applausi, niente coi fischi', r.solo.variante === 'solo' && r.solo.dona === true && r.soloF.variante === 'solo' && r.soloF.dona === false, J([r.solo.riga, r.soloF.riga]));
}
async function scena(p, tipo, v, f, T) {
  await p.evaluate(([t, v, f]) => { window.__CPM_G2583 = null; window.__CPM_E2583 = null; window.__CPM_FORCE_CEREMONY({ name: 'PROVA', kind: 'curva', light: true, festa: { titolo: 'Prova', riga: 'Prova', punteggio: '3-2', avversario: 'FC Prova', casa: true, voci: [] }, curva: { tipo: t, tifo: f ? 'fischi' : t === 'festa' ? 'festa' : 'applausi', perche: 'prova', variante: v, dona: v === 'maglia' || (v === 'solo' && !f) } }); }, [tipo, v, f]);
  const o = []; for (const t of T) { await p.evaluate(x => { window.__CPM_T2583 = x; }, t); await p.waitForFunction(([x, v]) => window.__CPM_G2583 && window.__CPM_G2583.t === x && window.__CPM_G2583.var === v, [t, v], { timeout: 90000 }).catch(() => {}); await sleep(900); o.push(await p.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_G2583 || {})))); }
  await p.evaluate(() => { const F = window.__F; F.c = F.t = F.n = 0; }); await sleep(2000); const c = await p.evaluate(() => { const F = window.__F; return { n: F.n, c: Math.round(F.c / F.n), t: Math.round(F.t / F.n), e: window.__CPM_E2583 || null }; });
  const u = o[o.length - 1]; metti(`B. ${tipo} ${v}${f ? ' coi fischi' : ''}: undici in campo, istanti visti, costo e nessun errore`, o.every((x, i) => x.t === T[i]) && u.n === 11 && u.dmin >= 0.6 && !c.e && c.n > 1 && c.c <= tt.c && c.t <= tt.t, c.e || `distanza ${u.dmin}, disegni ${c.c}/${tt.c}, triangoli ${c.t}/${tt.t}`); return o;
}
const mx = a => Math.max(...a), mn = a => Math.min(...a);
/* la maglia donata, con la curva piena: deve arrivare a qualcuno */
async function doni(p) {
  let o;
  const eroe = x => x.xy.find(k => k[2]), dono = (o, n) => { const T = o[2].tela || [0, 0, 0, 9, 9, 9]; metti(`B. ${n}: la maglia arriva a un tifoso vero, davanti a lui, e la stoffa non si allunga`, !!o[2].tg && o[2].tg[3] <= 6 && T[4] - T[1] < 1.6 && T[3] - T[0] < 1.4, `posto ${o[2].tg && o[2].tg[3]} · alta ${(T[4] - T[1]).toFixed(2)}`); const e = eroe(o[0]), a = o[0].stoffa, b = o[2].stoffa; metti(`B. ${n}: la maglia va dalle sue mani ai tifosi`, !!a && !!b && Math.hypot(a[0] - e[0], a[2] - e[1]) < 0.9 && a[1] > 1 && Math.abs(b[0]) > 52 && b[1] > 3 && Math.abs(b[2] - e[1]) < 5 && o[0].nuda > 0 && !!o[1].stoffa && Math.abs(o[1].stoffa[0]) > Math.abs(a[0]) + 0.8, JSON.stringify([a, o[1].stoffa, b])); };
  const avanti = o => { const e = eroe(o), l = o.xy.filter(k => !k[2]).map(k => Math.abs(k[0])); return Math.abs(e[0]) - mx(l); };
  o = await scena(p, 'festa', 'maglia', false, [4.2, 6, 7.2]); metti('B. l\'eroe e\' un passo avanti', avanti(o[0]) > 0.8, avanti(o[0]).toFixed(2) + ' u'); dono(o, 'festa');
  o = await scena(p, 'scuse', 'solo', false, [5, 7, 8.2]); metti('B. scuse: si fa avanti da solo', avanti(o[0]) > 0.8); dono(o, 'scuse');
  o = await scena(p, 'scuse', 'solo', true, [5, 8.2]); metti('B. coi fischi niente maglia: palmi alzati, la curva fischia', !o[0].stoffa && !o[0].nuda && !o[1].stoffa && o[0].gesti === 1 && o[1].fischi === true, `gesti ${o[0].gesti}`);
}
/* [giro 2587, Antonio 25/12 «occhio sempre alle braccia, migliora il lancio della maglia»] mostra dritta, carica, distacco e presa, tutto in quadro */
async function lancio(p) {
  for (const [tipo, v, d] of [['festa', 'maglia', 0], ['scuse', 'solo', 0.85]]) { const t = x => +(x + d).toFixed(2), o = await scena(p, tipo, v, false, [t(4), t(4.3), t(4.95), t(5.2), t(5.3), t(5.45), t(5.7), t(6.1), t(7.1)]), D = o.map(x => x.dono || [0, 9, 999, 9]);
    metti(`B. ${tipo}: la maglia si mostra dritta, mani alla stessa altezza`, D.slice(0, 2).every(x => Math.abs(x[0] - x[1]) <= 0.05), D.slice(0, 2).map(x => `${x[0]}/${x[1]}`).join(' '));
    metti(`B. ${tipo}: polsi dritti mentre mostra, carica e lancia (tetto 50 gradi)`, D.slice(0, 6).every(x => x[2] >= 0 && x[2] <= 50), D.slice(0, 6).map(x => x[2]).join(' '));
    metti(`B. ${tipo}: la maglia sta in mano fino al lancio, poi se ne stacca`, D.slice(0, 5).every(x => x[3] <= 0.15) && D[5][3] > 0.4 && D[6][3] > 1.2, D.map(x => x[3]).join(' '));
    metti(`B. ${tipo}: carica, lancio, volo e presa nella stessa ripresa e dentro il quadro`, new Set(o.slice(2).map(x => x.rip)).size === 1 && o.slice(2).every(x => x.quadro && Math.abs(x.quadro[0]) < 0.9 && Math.abs(x.quadro[1]) < 0.8), o.slice(2).map(x => (x.quadro || []).join(',')).join(' '));
    metti(`B. ${tipo}: un tifoso la prende e la tiene con le due mani`, o[8].braccia > 0.3 && o[8].braccia <= 0.8, `braccia ${o[8].braccia} u`); }
  const o = await scena(p, 'scuse', 'insieme', false, [8.2, 8.3, 8.4, 8.5]), a = o.flatMap(x => x.polsi.filter((q, i) => i % 4 !== 3)); await p.evaluate(() => { window.__CPM_NO_G2587 = 1; }); const w = await scena(p, 'scuse', 'insieme', false, [8.2, 8.4]), z = mx(w.flatMap(x => x.polsi)); await p.evaluate(() => { window.__CPM_NO_G2587 = 0; });
  metti('B. scuse: applauso coi polsi dritti (tetto 50 gradi), e il difetto di prima si vede', mn(a) >= 0 && mx(a) <= 50 && z >= 65, `polso piu' piegato ${mx(a)} gradi, com'era ${z}`);
}
async function scene(p, dono2) {
  if (dono2) { await doni(p); return lancio(p); }
  let o = await scena(p, 'festa', 'onda', false, [3.6, 4.1, 5.9]); const cima = x => x.quote.indexOf(mx(x.quote)); metti('B. l\'onda corre lungo la fila e finisce con tutti su', mx(o[0].quote) - mn(o[0].quote) > 0.6 && cima(o[1]) - cima(o[0]) >= 3 && mn(o[2].quote) > 1.6 && o[2].presa <= 0.16, `onda dal posto ${cima(o[0])} al ${cima(o[1])}, dislivello ${(mx(o[0].quote) - mn(o[0].quote)).toFixed(2)} u, prese ${(+o[2].presa).toFixed(3)}`);
  o = await scena(p, 'festa', 'giu', false, [3.2, 4.6, 5.9]); metti('B. tutti giu\', poi in piedi', o[0].bacino.every((x, i) => o[1].bacino[i] < x * 0.72) && o[2].bacino.every((x, i) => x > o[1].bacino[i] * 1.3), `bacino ${mx(o[0].bacino)} -> ${mx(o[1].bacino)} -> ${mn(o[2].bacino)}`);
  o = await scena(p, 'festa', 'trasferta', false, [4, 4.1, 4.2, 4.3, 4.4, 4.5]); { const g = o.flatMap(x => x.polsi || [999]), m = mx(g); await p.evaluate(() => { window.__CPM_NO_G2587 = 1; }); const v = await scena(p, 'festa', 'trasferta', false, [4, 4.2, 4.4]), mr = mx(v.flatMap(x => x.polsi || [0])); await p.evaluate(() => { window.__CPM_NO_G2587 = 0; });
    metti('B. applauso alto: polsi dritti (tetto 50 gradi), e il difetto di prima si vede', mn(g) >= 0 && m <= 50 && mr >= 70, `polso piu' piegato ${m} gradi, com'era ${mr}`); }
  o = await scena(p, 'festa', 'trasferta', false, [4, 5.9]); metti('B. applauso alto a chi e\' venuto, poi le mani unite', o[0].gesti === 11 && /* alto per la sua statura: in metri il piu' basso (1,55-1,56) stava sul filo */ o[0].quote.every((q, i) => q / o[0].bacino[i] > 1.65) && o[1].mani === 10 && o[1].presa <= 0.16, `mani a ${mn(o[0].quote)}-${mx(o[0].quote)} u, coppie ${o[1].mani}`);
  o = await scena(p, 'scuse', 'mano', false, [4.3, 5.3]); metti('B. scuse mano nella mano', o[1].mani === 10 && o[1].presa <= 0.16 && o[1].quote.every((y, i) => y < o[1].bacino[i] + 0.35), `coppie ${o[1].mani}, scarto ${(+o[1].presa).toFixed(3)} u`);
}
async function vera(b, port, no) {
  const r = await partita2583(b, port, { casa: false, h: 2, a: 0, derby: true, no }); let l = await r.leggi(); await sleep(4000); const v = await r.page.evaluate(() => ({ c: window.__CPM_CUR2583, v: window.__CPM_G2583 && window.__CPM_G2583.var }));
  const n = String(v.c || '').split('|')[2] || null; metti('C. derby vinto fuori: la partita sceglie una versione e la mette in scena', l.fase === 'ceremony' && !!n && v.v === n, `${v.c}, in scena ${v.v}, «${l.riga}»`);
  const tx = await r.page.evaluate(() => ({ box: (document.querySelector('[data-cpm="box-fischio"]') || {}).innerText || '', str: (document.querySelector('[data-cpm="striscia"]') || {}).innerText || '' })); metti('C. niente doppioni: risultato e avversario solo in testata, nessuna zona del campo', tx.box.length > 5 && !/in trasferta contro|\d\s*[–-]\s*\d/.test(tx.box) && /⚽/.test(tx.str) && !/📍/.test(tx.str), JSON.stringify(tx));
  const t0 = Date.now(); while (Date.now() - t0 < 20000 && l.fase === 'ceremony') { await sleep(400); l = await r.leggi(); } metti('C. finisce da sola, senza allungarsi', l.fase === 'ended' && l.w && l.w.t >= 7.5 && l.w.t < 10.6, `tempo di scena ${l.w && l.w.t}`); metti('C. nessun errore di pagina', !r.errori.length, r.errori.join(' | ')); await r.ctx.close();
}
const srv = await startServer(), port = srv.address().port; let b = await launchBrowser(), esito = 0;
if (E.CPM_SOLO !== 'rosso' && E.CPM_ROSSO !== '1') { console.log('VERDE'); const a = await apri(b, port, []); await scelta(a.p); await scene(a.p); await a.ctx.close(); const a2 = await apri(b, port, ['__FOLLA']); await scene(a2.p, true); a.err.push(...a2.err); metti('B. nessun errore di pagina', !a.err.length, a.err.join(' | ')); await b.close(); b = await launchBrowser(); await vera(b, port, []);
  const no = righe.filter(x => !x.ok); if (no.length) esito = 1; console.log(`VERDE: ${righe.length - no.length} su ${righe.length}${no.length ? ' · falliti: ' + no.map(x => x.nome).join(' ; ') : ''}`); }
if (E.CPM_SOLO !== 'verde') { console.log('ROSSO (__CPM_NO_G2584)'); righe.length = 0; await b.close(); b = await launchBrowser(); await vera(b, port, ['__CPM_NO_G2584']); const visto = righe.some(x => !x.ok && /sceglie una versione/.test(x.nome)); if (!visto) esito = 1; console.log(visto ? 'ROSSO: difetto visto' : 'ROSSO NON VISTO: il guardiano e\' cieco'); }
await b.close(); srv.close(); console.log(esito ? 'CURVA-VARIANTI-2584 ROSSO' : 'CURVA-VARIANTI-2584 VERDE'); process.exit(esito);
