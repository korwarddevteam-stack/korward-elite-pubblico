#!/usr/bin/env node
/* [giro 2504 · PO-2731 «migliora tutti i dettagli 3D»] GUARDIANO: FRONTE PULITA (banco teste-470.html, cottura vera, due bracci), sulla trama cotta, da 34 a 88 mm sopra gli occhi:
   1) GRIGIO: quota di pelle fra 16 e 50 gradi meno rossa della pelle accanto (rosso su luce oltre il 5 % sotto la mediana della fronte), lato peggiore (verde: ogni testa <= 1,5 %; rosso: mediana di nove figurine con lo sfondo >= 6 %).
   2) ISOLE: nei rasati, punti coperti di capelli staccati da tempia e cima (verde: nessuno; rosso: almeno una testa con piu' di 60).
   3) RESTO FERMO: luce media del centro della fronte (0-10 gradi) uguale nei due bracci entro l'1,5 %.
   «Non giudicato» (teste non cotte, punti non letti, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2504. Il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const MAC = process.env.CPM_TUTTI ? process.env.CPM_TUTTI.split(',').map(Number) : [981, 793, 257, 549, 329, 405, 545, 741, 821], ALTRE = [482, 812, 179, 434, 72, 384, 697], camp = [...MAC, ...ALTRE].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2504 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, g = Object.assign(document.createElement('canvas'), { width: N, height: N }).getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, K = [[], []], F = [0, 0], Q = [0, 1].map(() => new Float32Array(400)), QN = [0, 1].map(() => new Float32Array(400)); let letti = 0;
    for (const i of A.lista) { const h = A.pos[i * 3 + 1] - S.EY, dx = A.pos[i * 3] - S.CX, az = Math.atan2(Math.abs(dx), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI, s = dx > 0 ? 1 : 0, l = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
      if (h >= .012 && h < .092 && az >= 20 && az < 60) { const k = ((h - .012) * 250 | 0) * 20 + ((az - 20) / 2 | 0); Q[s][k] += C[i]; QN[s][k]++; }
      if (C[i] > 12 || h < .034 || h >= .088) continue; if (az < 10) { F[0] += l; F[1]++; } if (az >= 16 && az < 50) { K[s].push(d[i * 4] / Math.max(1, l)); letti++; } }
    const mm = [...K[0], ...K[1]].sort((a, b) => a - b), md = mm[mm.length >> 1], grigio = Math.max(...K.map(k => k.length < 200 ? 0 : k.filter(x => x < md * .95).length / k.length * 100)); let isole = 0;
    if (U.mod.cls === 'R') for (const s of [0, 1]) { const v = k => QN[s][k] ? Q[s][k] / QN[s][k] : 0, T = new Set(), q = []; for (let k = 0; k < 400; k++) if ((k % 20 >= 18 || k >= 360) && v(k) > 8) { T.add(k); q.push(k); }
      while (q.length) { const k = q.pop(); for (const g of [-1, 1, -20, 20, -21, -19, 19, 21]) { const j = k + g; if (j >= 0 && j < 400 && Math.abs(j % 20 - k % 20) <= 1 && !T.has(j) && v(j) > 8) { T.add(j); q.push(j); } } } for (let k = 0; k < 400; k++) if (v(k) > 12 && !T.has(k)) isole += QN[s][k]; }
    return { n, grigio, isole, dav: F[1] > 20 ? F[0] / F[1] : 1, letti }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const f = x => (+x).toFixed(1), tr = (o, l) => o.filter(x => !l || l.includes(x.n)), ord = a => a.slice().sort((p, q) => p - q), med = a => ord(a)[a.length >> 1], max = a => ord(a).pop();
if (process.env.CPM_V) V.out.forEach((o, i) => { const q = R.out[i]; console.log(o.n, `grigio ${f(o.grigio)}/${f(q.grigio)} · isole ${o.isole}/${q.isole} · centro ${f(o.dav)}/${f(q.dav)} · letti ${o.letti}`); });
const v = max(V.out.map(x => x.grigio)), r = med(tr(R.out, MAC).map(x => x.grigio)), iv = max(V.out.map(x => x.isole)), ir = max(R.out.map(x => x.isole)), sd = max(V.out.map((o, i) => Math.abs(o.dav / R.out[i].dav - 1) * 100));
console.log(`[fronte-pulita-2504] ROSSO (__CPM_NO_G2504): grigio mediana ${f(r)} % · isole ${ir}`); console.log(`[fronte-pulita-2504] VERDE: grigio peggiore ${f(v)} % · isole ${iv} · centro della fronte ${f(sd)} %`);
if (V.err.length || R.err.length || camp.length < 12 || [...V.out, ...R.out].some(x => !(x.letti >= 400))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v <= 1.5 && iv === 0 && sd <= 1.5, okR = r >= 6 && ir > 60; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
