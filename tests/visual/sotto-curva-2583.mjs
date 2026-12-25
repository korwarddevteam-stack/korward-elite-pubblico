#!/usr/bin/env node
/* [giro 2583 PO-2810 «dopo una vittoria importante o una sconfitta fragorosa, che la squadra va sotto la curva a scusarsi o a festeggiare
   con i tifosi»] GUARDIANO DELLA SQUADRA SOTTO LA CURVA. Quattro prove:
   A. QUANDO: la regola (sottoCurva2583, traguardo2583) su una tabella di partite, comprese quelle in cui NON deve succedere niente.
   B. COME: le due scene coi corpi accesi, a tempo di scena inchiodato. Undici in fila, nessuno dentro un altro, mani davvero unite nella
      festa, salto da terra, gesti di scuse, curva che fischia o applaude, le quattro riprese, disegni e triangoli sotto i tetti di budget-1631.
   C. PARTITA VERA: 0-4 in casa -> scuse coi fischi e «Salta» che chiude; derby vinto fuori casa -> festa sotto il settore ospiti, che si
      chiude da sola col tempo di scena arrivato in fondo. Dopo la scena la partita e' finita e non ci sono errori di pagina.
   D. SILENZIO: una vittoria qualunque non porta nessuno sotto la curva.
   ROSSO (CPM_ROSSO=1 -> window.__CPM_NO_G2583): 0-4 in casa e la squadra se ne va: il guardiano deve accorgersene (A e C).
   Uso: npm run sotto-curva-2583 (verde poi rosso) · CPM_SOLO=verde|rosso */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs'); const { partita2583, fuoriScelta2587 } = await import('./curva-2583-partita.mjs');
const TETTI = JSON.parse(fs.readFileSync(new URL('./tetti-1631.json', import.meta.url)));
const righe = []; let rosso = false;
const metti = (nome, ok, dett = '') => { righe.push({ nome, ok }); console.log(`  ${ok ? 'ok ' : 'NO '} ${nome}${dett ? ' · ' + dett : ''}`); };

/* ---- A */
const g = (...l) => l.map(x => ({ min: Math.abs(x), side: x > 0 ? 'home' : 'away' }));
const CASI = [
  ['derby vinto 1-0', { gf: 1, gs: 0, derby: true }, 'festa|derby|festa'], ['big match vinto', { gf: 2, gs: 1, mw: 7, gol: g(10, 20, -30) }, 'festa|big|festa'],
  ['rimonta da 0-2', { gf: 3, gs: 2, gol: g(-5, -20, 50, 60, 80) }, 'festa|rimonta|festa'], ['ribaltata dopo il 75°', { gf: 2, gs: 1, gol: g(-40, 78, 88) }, 'festa|rimonta|festa'],
  ['salvezza', { gf: 1, gs: 0, salvezza: true }, 'festa|salvezza|festa'], ['0-4 in casa', { gf: 0, gs: 4 }, 'scuse|goleada|fischi'], ['0-3 in casa', { gf: 0, gs: 3 }, 'scuse|goleada|applausi'],
  ['0-4 fuori', { gf: 0, gs: 4, casa: false }, 'scuse|goleada|applausi'], ['derby perso 0-1', { gf: 0, gs: 1, derby: true }, 'scuse|derby|applausi'], ['derby perso 0-2', { gf: 0, gs: 2, derby: true }, 'scuse|derby|fischi'],
  ['retrocessi', { gf: 0, gs: 1, retro: true }, 'scuse|retrocessione|applausi'], ['derby perso, patto rotto', { gf: 1, gs: 2, derby: true, patto: 'contro' }, 'scuse|derby|fischi'],
  ['2-0 qualunque', { gf: 2, gs: 0, gol: g(5, 60) }, null], ['0-3 fuori', { gf: 0, gs: 3, casa: false }, null], ['0-1 qualunque', { gf: 0, gs: 1 }, null], ['pari nel derby', { gf: 2, gs: 2, derby: true }, null],
  ['provino 0-5', { gf: 0, gs: 5, ctx: 'trial' }, null], ['finale vinta', { gf: 2, gs: 0, mw: 9, finale: true }, null], ['finale persa', { gf: 0, gs: 4, finale: true }, null],
];
async function regola(p) {
  const v = await p.evaluate(C => C.map(([, a]) => { const r = window.__CPM_CURVA2583(a); return r ? [r.tipo, r.perche, r.tifo].join('|') : null; }), CASI);
  const no = CASI.map((c, i) => v[i] === c[2] ? null : `${c[0]}: ${v[i]} invece di ${c[2]}`).filter(Boolean); metti(`A. la regola su ${CASI.length} partite`, !no.length, no.join(' ; '));
  /* penultima giornata, 18 squadre: con questa vittoria tre non arrivano piu' (salvezza); con questa sconfitta quindici sono irraggiungibili */
  const t = await p.evaluate(() => { const lg = LEAGUE_PAIRS[0][0], sq = (io) => Array.from({ length: 18 }, (_, i) => ({ id: 's' + i, n: 'S' + i, pts: 60 - i * 3, played: 32 })).map(x => x.id === 's14' ? { ...x, pts: io } : x);
    const P = (io) => ({ proStatus: 'pro', season: 1, week: 37, club: { id: 's14', n: 'S14', lg }, standings: sq(io), calendar: [{ week: 37, opponentId: 's3', played: false }, { week: 38, opponentId: 's4', played: false }] });
    return { salvo: window.__CPM_TRAG2583(P(20), 's3', 1, 0), giu: window.__CPM_TRAG2583(P(9), 's3', 0, 1), nulla: window.__CPM_TRAG2583(P(30), 's3', 1, 0) }; });
  metti('A. salvezza e retrocessione matematiche lette dalla classifica', t.salvo.salvezza && !t.salvo.retro && t.giu.retro && !t.giu.salvezza && !t.nulla.salvezza && !t.nulla.retro, JSON.stringify(t));
}
/* ---- B */
const conta = p => p.addInitScript(() => { const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer, F = window.__F2583 = { calls: 0, tri: 0, n: 0 };
  const N = function (x) { const r = new O(x), R = r.render.bind(r); r.render = (s, c) => { const o = R(s, c); if (s && s.isScene) { F.calls += r.info.render.calls; F.tri += r.info.render.triangles; } return o; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
  const giro = () => { F.n++; requestAnimationFrame(giro); }; requestAnimationFrame(giro); }, 5); });
async function scene(b, port) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await installCdnRoutes(p); await conta(p);
  await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; });
  await openMatch(p, port, { name: 'Curva2583' }); await sleep(2500); await p.evaluate(() => { window.__CPM_TEMPO420 = 2; }); await sleep(1000); await fuoriScelta2587(p);
  await regola(p);
  const T = { festa: [1.2, 3.3, 3.8, 4.2, 5.2, 5.9, 6.1, 6.3, 6.5, 8.9], scuse: [1.5, 3.8, 5, 6.4, 8.6] }; const q = TETTI.base.notte.gi14, tt = { chiamate: Math.round(q.chiamate * TETTI.margine.chiamate), triangoli: Math.round(q.triangoli * TETTI.margine.triangoli) };
  for (const tipo of ['festa', 'scuse']) {
    await p.evaluate(t => { window.__CPM_G2583 = null; window.__CPM_E2583 = null; window.__CPM_FORCE_CEREMONY({ name: 'PROVA', kind: 'curva', light: true, festa: { titolo: 'Prova', riga: 'Prova', punteggio: '3-2', avversario: 'FC Prova', casa: true, voci: [] }, curva: { tipo: t, tifo: t === 'festa' ? 'festa' : 'fischi', perche: 'prova' } }); }, tipo);
    const f = []; for (const t of T[tipo]) { await p.evaluate(x => { window.__CPM_T2583 = x; }, t); await p.waitForFunction(x => window.__CPM_G2583 && window.__CPM_G2583.t === x && window.__CPM_G2583.n > 0, t, { timeout: 90000 }).catch(() => {}); await sleep(900); f.push(await p.evaluate(() => { const w = { ...window.__CPM_G2583 }; delete w.xy; return w; })); }
    const W = f[f.length - 1], er = await p.evaluate(() => window.__CPM_E2583 || null); const fine = f.every((x, i) => x.t === T[tipo][i]);
    metti(`B. ${tipo}: tutti gli istanti visti, nessun errore`, fine && !er, er || f.map(x => x.t).join(' '));
    metti(`B. ${tipo}: undici in fila coi corpi accesi, nessuno dentro un altro`, W.fila === 11 && W.n === 11 && W.dmin >= 0.6, `fila ${W.fila}, corpi ${W.n}, distanza minima ${W.dmin} u (serve 0,60)`);
    metti(`B. ${tipo}: le quattro riprese`, (W.riprese || []).length === 4, (W.riprese || []).join(' '));
    if (tipo === 'festa') { const nm = Math.max(...f.map(x => x.mani || 0));
      metti('B. festa: mani unite davvero', nm >= 10 && W.presa > 0 && W.presa <= 0.16, `coppie ${nm}, scarto massimo fra i due palmi ${(+W.presa).toFixed(3)} u (tetto 0,16)`);
      metti('B. festa: si salta', W.salto >= 0.12 && W.salto <= 0.45, `${(+W.salto).toFixed(2)} u`); }
    else { const ng = Math.max(...f.map(x => x.gesti || 0)); metti('B. scuse: le mani chiedono scusa', ng >= 11, `gesti ${ng}`);
      metti('B. scuse: la curva fischia', W.fischi === true && W.q && Math.abs(W.q[0]) === 1 && W.q[1] === 1, JSON.stringify(W.q)); }
    await p.evaluate(() => { const F = window.__F2583; F.calls = F.tri = F.n = 0; }); await sleep(3000); const c = await p.evaluate(() => { const F = window.__F2583; return { n: F.n, calls: Math.round(F.calls / F.n), tri: Math.round(F.tri / F.n) }; });
    metti(`B. ${tipo}: costo sotto i tetti degli highlights`, c.n > 3 && !!tt && c.calls <= tt.chiamate && c.tri <= tt.triangoli, `disegni ${c.calls}/${tt && tt.chiamate}, triangoli ${c.tri}/${tt && tt.triangoli}, fotogrammi ${c.n}`);
  }
  metti('B. nessun errore di pagina', !err.length, err.join(' | ')); await ctx.close();
}
/* ---- C e D */
async function finoA(r, ms) { const t0 = Date.now(); let l = await r.leggi(); while (Date.now() - t0 < ms && l.fase === 'ceremony') { await sleep(400); l = await r.leggi(); } return l; }
async function persa(b, port, no) {
  const r = await partita2583(b, port, { casa: true, h: 0, a: 4, no }); const l = await r.leggi(); const ok = l.sc && l.sc.away - l.sc.home >= 3;
  if (!ok) metti('C. 0-4 in casa: partita da giudicare', false, 'non giudicata, tabellone ' + JSON.stringify(l.sc));
  else { metti('C. 0-4 in casa: la squadra va a scusarsi', l.fase === 'ceremony' && !!l.riga && /scusa/.test(l.riga), `fase ${l.fase}, ${l.riga || 'nessuna scena'}, tabellone ${l.sc.home}-${l.sc.away}`);
    if (l.fase === 'ceremony' && l.riga) { await sleep(1500); await r.page.evaluate(() => { const s = document.querySelector('[data-cpm="salta"]'); s && s.click(); }); const f = await finoA(r, 6000); metti('C. «Salta» chiude', f.fase === 'ended', f.fase); } }
  if (r.errori.length) metti('C. errori di pagina', false, r.errori.join(' | ')); await r.ctx.close();
}
async function derby(b, port) {
  const r = await partita2583(b, port, { casa: false, h: 3, a: 0, derby: true }); const l = await r.leggi(); metti('C. derby vinto fuori: tutti sotto il settore ospiti', l.fase === 'ceremony' && !!l.riga && /curva|settore ospiti|tifosi/.test(l.riga) && l.sc.home > l.sc.away, `fase ${l.fase}, ${l.riga}, tabellone ${l.sc && l.sc.home}-${l.sc && l.sc.away}`);
  const f = await finoA(r, 20000); metti('C. la festa finisce da sola, intera', f.fase === 'ended' && f.w && f.w.t >= 7.5, `fase ${f.fase}, tempo di scena ${f.w && f.w.t} s (servono 7,5)`); if (r.errori.length) metti('C. errori di pagina', false, r.errori.join(' | ')); await r.ctx.close();
}
async function normale(b, port) { const r = await partita2583(b, port, { casa: true, h: 1, a: 0, glb: false }); const l = await r.leggi(); metti('D. una vittoria qualunque: nessuno sotto la curva', !l.riga && l.sc && l.sc.home > l.sc.away && l.sc.home - l.sc.away < 9, `fase ${l.fase}, tabellone ${l.sc && l.sc.home}-${l.sc && l.sc.away}`); await r.ctx.close(); }

const srv = await startServer(), port = srv.address().port; let b = await launchBrowser(); let esito = 0;
if (E.CPM_SOLO !== 'rosso' && E.CPM_ROSSO !== '1') {
  console.log('VERDE'); await scene(b, port); await persa(b, port, []); await b.close(); b = await launchBrowser(); await derby(b, port); await normale(b, port);
  const no = righe.filter(x => !x.ok); if (no.length) esito = 1; console.log(`VERDE: ${righe.length - no.length} su ${righe.length}${no.length ? ' · falliti: ' + no.map(x => x.nome).join(' ; ') : ''}`);
}
if (E.CPM_SOLO !== 'verde') {
  console.log('ROSSO (__CPM_NO_G2583)'); righe.length = 0; await b.close(); b = await launchBrowser(); await persa(b, port, ['__CPM_NO_G2583']);
  const visto = righe.some(x => !x.ok && /va a scusarsi/.test(x.nome)); if (!visto) esito = 1; console.log(visto ? 'ROSSO: difetto visto' : 'ROSSO NON VISTO: il guardiano e\' cieco');
}
await b.close(); srv.close(); console.log(esito ? 'SOTTO-CURVA-2583 ROSSO' : 'SOTTO-CURVA-2583 VERDE'); process.exit(esito);
