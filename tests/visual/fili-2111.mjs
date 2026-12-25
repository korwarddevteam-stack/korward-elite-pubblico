#!/usr/bin/env node
/* [giro 2111 · PO-2338 «migliora tutti i dettagli 3D»] GUARDIANO: I CAPELLI CORTI E LISCI SONO FILI, NON VELLUTO A CHIAZZE (banco teste-470.html, cottura vera, due bracci, testa da dietro).
   1) fili: sulla chioma della nuca la grana di fianco (attraverso i fili) contro quella lungo i fili, in foto. I fili scendono: attraverso si cambia tinta, lungo no. Le chiazze valgono circa 1.
   2) cucitura: quota dei punti appena fuori dalle isole della trama dove la copertura della chioma cade di oltre meta' rispetto al vicino (la «cerniera» rossiccia dalla cima alla nuca).
   3) lontano (testa piccola in quadro): le due foto delle teste lisce sono quasi uguali (i riccioli arrivano a pezzi dopo la testa: non si confrontano), i fili si spengono e non fanno sfarfallio. «Non giudicato» (teste non cotte, pochi punti, errori) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), E = process.env, num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const passo = Math.floor(tutti.length / 14), camp = tutti.filter((_, i) => i % passo === 0).slice(0, 14);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { window.__CPM_NO_G2764 = 1;/* [giro 2764] qui si giudicano i fili dipinti, che le ciocche coprono */ if (r) window.__CPM_NO_G2111 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle, foto]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n }; LAB.luce('piatta');
    const leggi = (d) => { LAB.scatta('lod0', 180, 5, d); const k = document.getElementById('c'), t = Object.assign(document.createElement('canvas'), { width: k.width, height: k.height }), g = t.getContext('2d'); g.drawImage(k, 0, 0); return { W: k.width, H: k.height, d: g.getImageData(0, 0, k.width, k.height).data, u: foto ? k.toDataURL('image/jpeg', .92) : null }; };
    const V = leggi(0.6), l = i => .3 * V.d[i] + .59 * V.d[i + 1] + .11 * V.d[i + 2]; let gx = 0, gy = 0, q = 0;
    /* riquadro della nuca: al centro in larghezza, sopra il collo */
    for (let y = Math.floor(V.H * .30); y < V.H * .52; y++) for (let x = Math.floor(V.W * .40); x < V.W * .60; x++) { const i = (y * V.W + x) * 4, a = l(i), r = 4, h = V.W * 4; gx += Math.abs(2 * a - l(i - r) - l(i + r)); gy += Math.abs(2 * a - l(i - h) - l(i + h)); q++; }
    const L = leggi(8), pic = []; for (let i = 0; i < L.d.length; i += 4) pic.push(l.call ? .3 * L.d[i] + .59 * L.d[i + 1] + .11 * L.d[i + 2] : 0);
    const N = S.S, A = S.atl, M = U.rit.mk496 && U.rit.mk496.image.data; let cad = 0, or = 0; if (M) for (let i = N; i < N * N - N; i++) if (!A.cop[i]) for (const v of [-1, 1, -N, N]) if (A.cop[i + v] && M[i + v] > 200) { or++; if (M[i] < 100) cad++; break; }
    return { n, cls: U.mod.cls, gx: +(gx / q).toFixed(2), gy: +(gy / q).toFixed(2), q, orlo: or ? +(100 * cad / or).toFixed(1) : null, or, pic, u: V.u }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null, !!E.CPM_FOGLIO]));
  await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
if (E.CPM_FOGLIO) [V, R].forEach((x, k) => x.out.forEach(o => o.u && fs.writeFileSync(`${E.CPM_FOGLIO}-${o.n}-${k ? 'rosso' : 'verde'}.jpg`, Buffer.from(o.u.split(',')[1], 'base64'))));
const lisce = o => ['S', 'D', 'W', 'L', 'F', 'K'].includes(o.cls), med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const uni = o => ({ rap: med(o.filter(lisce).map(x => x.gx / x.gy)), min: Math.min(...o.filter(lisce).map(x => x.gx / x.gy)), orlo: Math.max(...o.filter(x => x.orlo != null).map(x => x.orlo)) }), v = uni(V.out), r = uni(R.out);
let lon = 0; V.out.forEach((o, k) => { const s = R.out[k]; if (o.cls && !lisce(o)) return; if (!o.pic || !s.pic) { lon = NaN; return; } let d = 0, m = 0; for (let i = 0; i < o.pic.length; i++) { const e = Math.abs(o.pic[i] - s.pic[i]); if (e > 0) { d += e; m++; } } lon = Math.max(lon, m ? d / m : 0); });
for (const [t, x] of [['verde', V], ['rosso', R]]) console.log(t, x.out.map(o => `${o.n}${o.cls}:${o.gx}/${o.gy}`).join(' '));
const dire = u => `fili/chiazze mediana ${u.rap.toFixed(2)} (peggiore ${u.min.toFixed(2)}) · cucitura ${u.orlo} %`;
console.log(`[fili-2111] ROSSO (__CPM_NO_G2111): ${dire(r)}`); console.log(`[fili-2111] VERDE: ${dire(v)} · da lontano differenza media ${lon.toFixed(2)}`);
if (V.err.length || R.err.length || V.out.filter(lisce).length < 5 || [v.rap, r.rap, v.orlo, r.orlo, lon].some(x => !Number.isFinite(x))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.rap >= 2 && v.orlo <= 5 && lon <= 6, okR = r.rap <= 1.5 && r.orlo >= 50; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
