#!/usr/bin/env node
/* [giro 2503 · PO-2730 «migliora tutti i dettagli 3D»] GUARDIANO: NIENTE STACCO FRA IL VISO E IL LATO DELLA TESTA (banco teste-470.html, cottura vera, due bracci), sulla trama cotta:
   1) STACCO: guancia da 24 a 58 gradi, tre fasce di quota (14-50 mm sotto gli occhi), caselle di 2 gradi; per ogni canale il salto di colore fra una casella e quella 6 gradi piu' in la',
      in percento; conta il peggiore (verde: mediana <= 20 e testa peggiore <= 25; rosso: mediana delle teste con lo stacco >= 26).
   2) RESTO FERMO: luce media del davanti della guancia (3-13 gradi) uguale nei due bracci entro l'1 %.
   «Non giudicato» (teste non cotte, punti non letti, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2503. Il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const MAC = [179, 160, 812, 434, 551, 482, 254, 72], ALTRE = [570, 3, 621, 634], camp = [...MAC, ...ALTRE].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2503 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, g = Object.assign(document.createElement('canvas'), { width: N, height: N }).getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, NA = 17, Z = [0, 1].map(() => Array.from({ length: 3 }, () => Array.from({ length: NA }, () => [0, 0, 0, 0]))), F = [0, 0];
    for (const i of A.lista) { const h = A.pos[i * 3 + 1] - S.EY, dx = A.pos[i * 3] - S.CX, az = Math.atan2(Math.abs(dx), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI; if (C[i] > 20 || h < -.050 || h >= -.014) continue;
      if (az >= 24 && az < 58) { const q = Z[dx > 0 ? 1 : 0][Math.min(2, (h + .050) / .012 | 0)][(az - 24) / 2 | 0]; for (let c = 0; c < 3; c++) q[c] += d[i * 4 + c]; q[3]++; } if (az >= 3 && az < 13) { F[0] += d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; F[1]++; } }
    let stacco = 0, letti = 1e9; for (const z of Z) for (const r of z) { for (const q of r) letti = Math.min(letti, q[3]); for (let x = 0; x + 3 < NA; x++) for (let c = 0; c < 3; c++) stacco = Math.max(stacco, Math.abs(Math.log((r[x + 3][c] / r[x + 3][3]) / (r[x][c] / r[x][3]))) * 100); }
    return { n, stacco, dav: F[0] / F[1], letti }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const f = x => (+x).toFixed(1), tr = (o, l) => o.filter(x => !l || l.includes(x.n)), ord = a => a.slice().sort((p, q) => p - q), med = a => ord(a)[a.length >> 1], max = a => ord(a).pop();
if (process.env.CPM_V) V.out.forEach((o, i) => { const q = R.out[i]; console.log(o.n, `stacco ${f(o.stacco)}/${f(q.stacco)} · davanti ${f(o.dav)}/${f(q.dav)} · letti ${o.letti}`); });
const v = max(V.out.map(x => x.stacco)), vm = med(V.out.map(x => x.stacco)), r = med(tr(R.out, MAC).map(x => x.stacco)), sd = max(V.out.map((o, i) => Math.abs(o.dav / R.out[i].dav - 1) * 100));
console.log(`[stacco-guancia-2503] ROSSO (__CPM_NO_G2503): mediana ${f(r)} %`); console.log(`[stacco-guancia-2503] VERDE: mediana ${f(vm)} % · peggiore ${f(v)} % · davanti della guancia ${f(sd)} %`);
if (V.err.length || R.err.length || camp.length < 12 || [...V.out, ...R.out].some(x => !(x.letti >= 5))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = vm <= 20 && v <= 25 && sd <= 1, okR = r >= 26; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
