#!/usr/bin/env node
/* [giro 3988 · PO-4215, Antonio 30/12 «migliora la grafica della riunione tecnica!» e le due foto del 31/12] GUARDIANO — LA LAVAGNA DELLA RIUNIONE TECNICA SI LEGGE.
   Si disegna la lavagna vera (quadro2789) per 60 avversari, col mister a sinistra e a destra, nei due momenti con le pedine nostre, e si misura dove finiscono i cerchi.
     P  nessuna pedina nostra tocca una loro (distanza fra i centri >= due raggi disegnati).
     C  le nostre si distinguono dalle loro e dal prato, e sono del colore del club ogni volta che il colore lo permette (club rosso: rosse).
     L  l'area che attacchiamo sta dalla parte opposta al mister.
   ROSSO __CPM_NO_G3988: P, L devono cadere. ~20 s. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), pe = []; let ko = 0; const dire = (ok, t) => { if (!ok) ko++; console.log((ok ? '✅ ' : '❌ ') + t); };
const giro = async rosso => { const p = await (await b.newContext({ viewport: { width: 393, height: 700 }, deviceScaleFactor: 2.75 })).newPage(); await installCdnRoutes(p); p.on('pageerror', e => pe.push(e.message)); if (rosso) await p.addInitScript(() => { window.__CPM_NO_G3988 = 1; });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' }); await p.waitForFunction(() => typeof quadro2789 === 'function' && typeof dati2789 === 'function', null, { timeout: 90000 });
  const r = await p.evaluate(() => { const A = eval('CLUBS'), C = A.filter(c => c.lg === A[0].lg), me = { ...C[0], c: '#dc2626', c2: '#f5f5f5' }, W = 1024, H = 590, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    const P = { club: me, season: 3, week: 20, proStatus: 'pro', name: 'Marco Ferrante', coach: { name: 'Ezio Marangoni' }, standings: C.map((c, i) => ({ id: c.id, played: 18, pts: 40 - i, gf: 38 - i, ga: 14 + i, gd: 24 - 2 * i })) };
    const q3 = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), lon = (a, z) => { a = q3(a); z = q3(z); return Math.hypot(a[0] - z[0], a[1] - z[1], a[2] - z[2]); }, R = { n: 0, tocca: 0, minimo: 9, colore: 0, club: 0, puo: 0, lato: 0, prove: 0 };
    const cerchi = []; if (typeof _pedina3988 === 'function' && !window.__CPM_NO_G3988) { const f = window._pedina3988; window._pedina3988 = function (G, x, y, r, a, z, n, F) { cerchi.push([x, y, r * 1.14, a]); return f(G, x, y, r, a, z, n, F); }; }
    const arc = g.arc.bind(g); g.arc = (x, y, r, a, z) => { if (window.__CPM_NO_G3988 && Math.abs(r - H * 0.034) < 0.01) cerchi.push([x, y, r, null]); return arc(x, y, r, a, z); }; const fill = g.fill.bind(g); g.fill = (...a) => { const u = cerchi[cerchi.length - 1]; if (u && u[3] === null) u[3] = g.fillStyle; return fill(...a); };
    for (const o of A.filter(c => c.id !== me.id && /^#[0-9a-f]{6}$/i.test(c.c || '')).slice(0, 60)) { R.n++; const d = eval('dati2789')(P, { type: 'league', opponentId: o.id, isHome: true }, o, { tipo: 'big', etichetta: 'x' }, null); d.casa88 = me.c; d.due88 = me.c2;
      for (const lato of [1, -1]) for (const passo of [2, 3]) { d.lato = lato; d.passo = passo; cerchi.length = 0; quadro2789(g, W, H, d, 9, 'sans-serif'); R.prove++; const L = cerchi.slice(0, 11), N = cerchi.slice(11, 16); if (N.length !== 5) { R.rotto = cerchi.length; continue; }
        let m = 9; for (const a of L) for (const z of N) m = Math.min(m, Math.hypot(a[0] - z[0], a[1] - z[1]) / (a[2] + z[2])); if (m < 1) R.tocca++; R.minimo = Math.min(R.minimo, m);
        if (lon(N[0][3], o.c) > 100 && lon(N[0][3], '#237542') > 75) R.colore++; if (lon(me.c, o.c) > 110) { R.puo++; if (N[0][3].toLowerCase() === me.c) R.club++; }
        /* il loro portiere sta davanti alla porta che attacchiamo: dev'essere dalla parte opposta al mister (lato 1 = mister a sinistra) */ if ((L[0][0] - W / 2) * lato > 0) R.lato++; } }
    R.minimo = +R.minimo.toFixed(2); return R; });
  await p.close(); return r; };
const [V, R] = await Promise.all([giro(false), giro(true)]);
dire(V.prove === 240 && !V.rotto && V.tocca === 0, `P: ${V.prove} lavagne, pedine che si toccano ${V.tocca} (distanza minima ${V.minimo} volte i raggi)`);
dire(V.colore === V.prove && V.puo > 100 && V.club === V.puo, `C: distinte ${V.colore}/${V.prove}, col rosso del club ${V.club}/${V.puo} quando si distingue`);
dire(V.lato === V.prove, `L: area attaccata dalla parte libera ${V.lato}/${V.prove}`);
dire(R.prove === 240 && !R.rotto && R.tocca > 60 && R.lato < R.prove, `ROSSO __CPM_NO_G3988: pedine sovrapposte ${R.tocca}/${R.prove}, area libera ${R.lato}/${R.prove} → il guardiano lo vede`);
dire(!pe.length, 'errori di pagina ' + JSON.stringify(pe.slice(0, 3))); await b.close(); srv.close(); console.log(ko ? `❌ ROSSO sala-3988: ${ko}` : '✅ VERDE sala-3988'); process.exit(ko ? 1 : 0);
