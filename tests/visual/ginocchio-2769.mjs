#!/usr/bin/env node
/* [giro 2769 · PO-2996] GUARDIANO «il ginocchio non scatta» (Antonio 25/12 20:10), orologio finto a 1/30 s, sonda corpo-2629.
   Presentazione della squadra (il protagonista esce dalla fila e ci torna) e spogliatoio (si alza e va al tunnel): si contano i fotogrammi in cui il
   ginocchio va 3,5 cm piu' svelto dei due prima e dei due dopo (presentazione 0, spogliatoio al massimo 2 e sotto i 6 cm); la suola resta sul pavimento (punto piu' basso entro 1,5 cm dal braccio rosso).
   Rosso __CPM_NO_G2769: almeno 3 scatti e uno oltre 7,5 cm nella presentazione, oltre 4,5 nello spogliatoio ([giro 3163] li' il massimo e' 5,1-5,2 cm anche sul main 760, il verde 0 scatti). */
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const { SCENE } = await import('./zfight-scene-1241.mjs'), { apri } = await import('./braccia-passi-1610.mjs'), { startServer, launchBrowser } = await import('./lib/harness.mjs'), { conta, leggi, OSSA, CLUB } = await import('./corpo-2629.mjs');
SCENE.pres2769 = ['PresentationStage3D', { club: CLUB, beat: 5, avatarId: 3, heroNum: 9, nomi: ['Luca Bassani', 'Tiago Moreira', 'Jonas Keller', 'Marco Ferrante'] }, 915];
const I = Object.fromEntries(OSSA.map((n, i) => [n, 4 + i * 3])), srv = await startServer(), b = await launchBrowser(), falli = [];
const gira = async (nome, sec, flag) => { let W; const r = await apri(b, srv.address().port, nome, { sec, conta, flag: flag ? [flag] : [], eti: flag ? 'r' : 'v', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__K29; return w && { L: w.L, cop: w.cop }; }).catch(() => null); return k(); }; } });
  const x = W && leggi(W).find(q => /Ferrante/.test(q.n)); if (!r.su || !x || r.pe.length) { falli.push(`${nome}: non giudicato ${r.pe[0] || r.mont}`); return null; } const X = W.L[x.n], s = (x.scatti || []).filter(q => /calf/.test(q[0]));
  return { fot: X.length, passo: +(Math.max(x.alzal, x.alzar)).toFixed(0), scatti: s.length, max: Math.max(0, ...s.map(q => q[1])), suola: +(Math.min(...X.map(q => Math.min(q[I.ball_l + 1], q[I.ball_r + 1]))) * 100).toFixed(1) }; };
const ok = (c, m) => { console.log((c ? '  ok   ' : '  NO   ') + m); if (!c) falli.push(m); };
for (const [n, sec] of [['pres2769', 15], ['spogliatoio', 19]]) { const v = await gira(n, sec), r = await gira(n, sec, '__CPM_NO_G2769'); if (!v || !r) continue;
  ok(v.passo > 12 && v.scatti <= (n === 'pres2769' ? 0 : 2) && v.max <= 6 && Math.abs(v.suola - r.suola) <= 1.5, `${n} verde ${JSON.stringify(v)}`); ok(r.passo > 12 && r.scatti >= 3 && r.max > (n === 'pres2769' ? 7.5 : 4.5), `${n} rosso ${JSON.stringify(r)}`); }
await b.close(); srv.close(); console.log(falli.length ? `ROSSO ginocchio-2769\n${falli.join('\n')}` : 'VERDE ginocchio-2769'); process.exit(falli.length ? 1 : 0);
