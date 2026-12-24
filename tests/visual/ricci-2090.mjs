#!/usr/bin/env node
/* [giro 2090 · PO-2317 «migliora tutti i dettagli 3D»] GUARDIANO: I RICCI SONO CIOCCHE PIENE, NON ANELLINI COL BORDO NERO (banco teste-470.html, atlante vero dei riccioli, due bracci).
   1) bordo: tinta media dei punti trasparenti a contatto col disegno contro quella del disegno (0 = nero sotto il filtro, 1 = stessa tinta). Verde >= 0,85, rosso <= 0,15.
   2) pieno: spessore del disegno = lato del quadrato piu' grande che ci sta, media dei 16 disegni, in punti su 64. Verde >= 16, rosso <= 11 (misurati 21,5 e 9,8).
   3) costo: su una testa riccia le lamine sono le stesse nei due bracci. «Non giudicato» (atlante o ricci assenti, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url)));
const m = J('../../assets/portraits/ai/manifest.json').find(x => x.categoria === 'giocatore' && +x.id.replace(/\D/g, '') === 125), pelle = J('../../tools/ritratti/pelle-225.json')[125] || null;
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const misura = async rosso => { const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2090 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  const o = await p.evaluate(async ([file, pelle]) => { const c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n: 125, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.ricci) && performance.now() - t0 < 20000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470, t = TESTE470.atl478; if (!U || !U.ricci || !t) return null;
    const N = 256, im = t.image; let d; if (im.data) d = im.data; else d = im.getContext('2d').getImageData(0, 0, N, N).data;
    const op = (x, y) => x >= 0 && y >= 0 && x < N && y < N && d[(y * N + x) * 4 + 3] > 128; let a = 0, na = 0, v = 0, nv = 0;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; if (op(x, y)) { a += d[i]; na++; } else if (d[i + 3] < 8 && [-2, 0, 2].some(q => [-2, 0, 2].some(r => op(x + r, y + q)))) { v += d[i]; nv++; } }
    let sp = 0; for (let k = 0; k < 16; k++) { const ox = (k % 4) * 64, oy = (k >> 2) * 64, D = new Uint8Array(4096); let mx = 0; for (let y = 1; y < 64; y++) for (let x = 1; x < 64; x++) if (op(ox + x, oy + y)) { const w = D[y * 64 + x] = 1 + Math.min(D[(y - 1) * 64 + x], D[y * 64 + x - 1], D[(y - 1) * 64 + x - 1]); if (w > mx) mx = w; } sp += mx / 16; }
    return { bordo: nv ? +(v / nv / (a / na)).toFixed(3) : null, pieno: +sp.toFixed(1), lamine: U.ricci.n }; }, ['../../' + m.file, pelle]);
  await p.close(); return { o, err }; };
const V = await misura(false), R = await misura(true); await b.close(); srv.close();
if (!V.o || !R.o || V.o.bordo == null || R.o.bordo == null || V.err.length || R.err.length || !(V.o.lamine > 200)) { console.log('[ricci-2090] NON GIUDICATO = rosso', JSON.stringify([V, R])); process.exit(1); }
const v = V.o.bordo >= 0.85 && V.o.pieno >= 16 && V.o.lamine === R.o.lamine, r = R.o.bordo <= 0.15 && R.o.pieno <= 11, dire = o => `bordo ${o.bordo} · spessore ${o.pieno} punti · ${o.lamine} lamine`;
console.log(`[ricci-2090] braccio ROSSO (__CPM_NO_G2090): ${dire(R.o)} → ${r ? 'rosso come atteso' : 'NON separa'}`); console.log(`[ricci-2090] braccio VERDE: ${dire(V.o)} → ${v ? 'VERDE' : 'ROSSO'}`); process.exit(v && r ? 0 : 1);
