#!/usr/bin/env node
/* [giro 2361 · PO-2588 «migliora tutti i dettagli 3D»] GUARDIANO: LA PELLE DELLA TEMPIA E' PULITA (banco teste-470.html, cottura vera, due bracci), sulla trama cotta:
   1) GRANA (tutte): scarto medio fra punti vicini sulla tempia (50-72 gradi, 14-40 mm sopra gli occhi), in millesimi della luce (verde: ogni testa <= 6; rosso: mediana >= 10).
   2) MACCHIE (cinque figurine con la virgola o la toppa accanto al sopracciglio): lo scuro piu' forte staccato dal sopracciglio (30-46 gradi, 8-40 mm; caselle 2 gradi x 4 mm: piu' scuro
      sia della pelle sia del punto piu' chiaro fra li' e il davanti), in percento (verde: ognuna <= 14; rosso: mediana >= 30).
   3) FASCIA (quattro figurine): di quanto la striscia fra occhio e orecchio (56-72 gradi, da -4 a +8 mm) e' piu' scura della fronte di lato (18-38 mm), in percento (verde <= 3,5; rosso: mediana >= 5).
   4) SOPRACCIGLIA ferme (tutte): luce media fra 20 e 27 gradi, 4-24 mm sopra gli occhi, uguale nei due bracci entro il 3 %.
   «Non giudicato» (teste non cotte, punti non letti, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2361.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const MAC = [488, 476, 903, 285, 179], FAS = [565, 302, 219, 867], ALTRE = [162, 257, 434, 554, 1], camp = [...MAC, ...FAS, ...ALTRE].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r === 1) window.__CPM_NO_G2361 = 1; if (r === 2) window.__CPM_NO_G2503 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, g = Object.assign(document.createElement('canvas'), { width: N, height: N }).getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, lu = i => d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const Z = [0, 1].map(() => Array.from({ length: 9 }, () => Array.from({ length: 13 }, () => [0, 0]))), F = [[0, 0], [0, 0]], B = [0, 0], G = [0, 0, 0], dove = new Uint8Array(N * N); for (const i of A.lista) dove[i] = 1;
    for (const i of A.lista) { if (A.or[i] > .05 || C[i] > 12) continue; const h = A.pos[i * 3 + 1] - S.EY, dx = A.pos[i * 3] - S.CX, az = Math.atan2(Math.abs(dx), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI, l = lu(i);
      if (az >= 20 && az < 46 && h >= .008 && h < .044) { const q = Z[dx > 0 ? 1 : 0][(h - .008) * 250 | 0][(az - 20) / 2 | 0]; q[0] += l; q[1]++; }
      if (az >= 56 && az < 72) { const k = h >= -.004 && h < .008 ? 0 : h >= .018 && h < .038 ? 1 : -1; if (k >= 0) { F[k][0] += l; F[k][1]++; } }
      if (az >= 20 && az < 27 && h >= .004 && h < .024) { B[0] += l; B[1]++; }
      if (az >= 50 && az < 72 && h >= .014 && h < .040 && dove[i + 1] && dove[i + N] && C[i + 1] <= 12 && C[i + N] <= 12) { G[0] += Math.abs(l - lu(i + 1)) + Math.abs(l - lu(i + N)); G[1] += 2; G[2] += l; } }
    let mac = 0; for (const z of Z) { const v = z.flat().filter(q => q[1]).map(q => q[0] / q[1]).sort((p, q) => p - q), m = v[v.length * .6 | 0]; for (const r of z) { let mn = 1; r.forEach((q, x) => { if (!q[1]) return; const D = 1 - q[0] / q[1] / m; if (x >= 5) mac = Math.max(mac, Math.min(D, D - Math.max(0, mn))); mn = Math.min(mn, D); }); } }
    return { n, grana: G[0] / G[1] / (G[2] / (G[1] / 2)) * 1000, mac: mac * 100, fas: (1 - F[0][0] / F[0][1] / (F[1][0] / F[1][1])) * 100, sop: B[0] / B[1], letti: Math.min(G[1], F[0][1], F[1][1], B[1]) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(0), gira(1)]), T = await gira(2)/* [giro 2503] terzo braccio: il 2503 cambia apposta il tono di guancia e tempia; che QUESTO giro lasci fermo il resto si misura senza di lui */; await b.close(); srv.close();
const f = x => (+x).toFixed(1), tr = (o, l) => o.filter(x => !l || l.includes(x.n)), ord = a => a.slice().sort((p, q) => p - q), med = a => ord(a)[a.length >> 1], max = a => ord(a).pop();
if (process.env.CPM_V) V.out.forEach((o, i) => { const q = R.out[i]; console.log(o.n, `grana ${f(o.grana)}/${f(q.grana)} · macchia ${f(o.mac)}/${f(q.mac)} · fascia ${f(o.fas)}/${f(q.fas)} · sopracciglia ${f(o.sop)}/${f(q.sop)} · letti ${o.letti}`); });
const uni = o => ({ gM: max(o.map(x => x.grana)), gm: med(o.map(x => x.grana)), mM: max(tr(o, MAC).map(x => x.mac)), mm: med(tr(o, MAC).map(x => x.mac)), fM: max(tr(o, FAS).map(x => x.fas)), fm: med(tr(o, FAS).map(x => x.fas)) }), v = uni(V.out), r = uni(R.out), sop = max(T.out.map((o, i) => Math.abs(o.sop / R.out[i].sop - 1) * 100));
for (const [k, u] of [['ROSSO (__CPM_NO_G2361)', r], ['VERDE', v]]) console.log(`[tempia-pelle-2361] ${k}: grana mediana ${f(u.gm)} massima ${f(u.gM)} · macchie mediana ${f(u.mm)} % massima ${f(u.mM)} · fascia mediana ${f(u.fm)} % massima ${f(u.fM)}`); console.log(`[tempia-pelle-2361] sopracciglia: scarto massimo fra i bracci ${f(sop)} %`);
if (V.err.length || R.err.length || T.err.length || camp.length < 14 || [...V.out, ...R.out, ...T.out].some(x => !(x.letti >= 30))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.gM <= 6 && v.mM <= 14 && v.fM <= 3.5 && sop <= 3, okR = r.gm >= 10 && r.mm >= 30 && r.fm >= 5; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
