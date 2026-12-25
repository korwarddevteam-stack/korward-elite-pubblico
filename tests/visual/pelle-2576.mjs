#!/usr/bin/env node
/* [giri 2576-2578] SONDA (non guardiano): il viso dell'eroe a schermo nelle scene dello staff accanto al suo ritratto, cinque carnagioni. Stampa tinta (gradi Lab, + = piu' giallo),
   distanza e il fattore lineare che la pareggerebbe. Uso: node pelle-2576.mjs trainer,mental,inv,prep [liv] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/pelle-2576/', import.meta.url).pathname;
const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const lab = c => { const [R, G, B] = c.map(lin), t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116, x = t((R * .4124 + G * .3576 + B * .1805) / .95047), y = t(R * .2126 + G * .7152 + B * .0722), z = t((R * .0193 + G * .1192 + B * .9505) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const tinta = c => { const L = lab(c); return Math.atan2(L[2], L[1]) * 57.2958; }, med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), liv = +(process.argv[3] || 2);
await Promise.all((process.argv[2] || 'trainer,mental,inv,prep').split(',').map(async tipo => {
  const page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(page); await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof StaffStage2576 === 'function' && typeof window.__CPM_FIG240 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Marco Ferrante')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  const nomi = await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const N = []; for (const a of ['Marco', 'Luca', 'Jon', 'Paul', 'Kevin', 'Omar']) for (const c of ['Ferrante', 'Bassi', 'Diallo', 'Reyes', 'Holm', 'Santos', 'Kone', 'Weber']) { const f = window.__CPM_FIG240(a + ' ' + c); if (f && f.p) { const n = parseInt(String(f.p).replace('#', ''), 16); N.push([a + ' ' + c, ((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11]); } } N.sort((x, y) => x[1] - y[1]); return [0, .25, .5, .75, 1].map(q => N[Math.round(q * (N.length - 1))][0]); });
  const F = [[], [], []], D = [], E = [];
  /* mediana dei pixel di pelle: la stessa regola per il fotogramma del giocatore e per il ritratto (viso-ufficio-2507) */
  const pelle = (src, B) => page.evaluate(async ([src, B]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'), W = i.naturalWidth, H = i.naturalHeight, w = Math.round((B[2] - B[0]) * W), h = Math.round((B[3] - B[1]) * H); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(i, -Math.round(B[0] * W), -Math.round(B[1] * H)); const d = g.getImageData(0, 0, w, h).data, q = [[], [], []];
    for (let k = 0; k < d.length; k += 4) { const r = d[k], v = d[k + 1], u = d[k + 2]; if (r > v && v > u && r > 90 && r - u > 14 && v > 35 && r - v < 105) { q[0].push(r); q[1].push(v); q[2].push(u); } } return { px: q[0].length, c: q.map(a => { a.sort((x, y) => x - y); return a[a.length >> 1]; }) }; }, [src, B]);
  fs.mkdirSync(OUT, { recursive: true });
  for (const nome of nomi) {
    await page.evaluate(([nome, tipo, liv]) => { window.__CPM_S2576 = null; window.__CPM_VELO1029 = null; window.__CPM_S2576_C = null; window.__CPM_S2576_T = tipo === 'trainer' ? 4 : 0.2; const el = document.createElement('div'); el.id = 'bp'; el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el); window.__rp = ReactDOM.createRoot(el);
      window.__rp.render(React.createElement(StaffStage2576, { tipo, liv, avatarId: 3, club: CLUBS[0], nome, heroNum: 9, fuoco: 'velocità', variante: 0, val: { vel: 70, fis: 70, forma: 70, fatica: 20, bpm: 170, riposo: 55, inv: { amt: 1e5, gain: 3e4 } } })); }, [nome, tipo, liv]);
    await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return window.__CPM_S2576 && window.__CPM_S2576.testa && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).catch(() => console.log(tipo, nome, 'velo non aperto')); await sleep(1500);
    let P = null; for (const a of [0, -0.45, 0.45]) { await page.evaluate(a => { const h = window.__CPM_S2576.testa, y = h[3] + a; window.__CPM_S2576_C = [h[0] + Math.sin(y) * 0.75, h[1] + 0.05, h[2] + Math.cos(y) * 0.75, h[0], h[1] + 0.02, h[2]]; const c = document.querySelector('#bp canvas'); if (c) c.style.filter = 'none'; }, a); await sleep(900);
      const f = await page.screenshot({ type: 'jpeg', quality: 95 }), v = await pelle('data:image/jpeg;base64,' + f.toString('base64'), [.32, .4, .68, .58]); if (!P || v.px > P.px) P = { ...v, f }; }
    const file = await page.evaluate(n => window.__CPM_FIG240(n).file, nome), R = await pelle(file, [.25, .2, .75, .65]);
    fs.writeFileSync(`${OUT}${tipo}-${nomi.indexOf(nome)}.jpg`, P.f); fs.writeFileSync(`${OUT}fig-${nomi.indexOf(nome)}.jpg`, Buffer.from(await page.evaluate(async f => [...new Uint8Array(await (await fetch(f)).arrayBuffer())], file)));
    if (P.px > 200) { const A = lab(P.c), B = lab(R.c), d = tinta(P.c) - tinta(R.c), e = Math.hypot(...A.map((v, i) => v - B[i])); D.push(d); E.push(e); for (let i = 0; i < 3; i++) F[i].push(lin(R.c[i]) / lin(P.c[i])); console.log(tipo, nome.padEnd(15), 'ritratto', R.c, 'a schermo', P.c, P.px, 'tinta', d.toFixed(1), 'distanza', e.toFixed(1)); } else console.log(tipo, nome, 'non misurato', P.px);
    await page.evaluate(() => { window.__rp.unmount(); document.getElementById('bp').remove(); }); await sleep(300);
  }
  if (D.length) console.log(`== ${tipo} L${liv}: tinta mediana ${med(D).toFixed(1)} · distanza mediana ${med(E).toFixed(1)} · fattore ${F.map(x => med(x).toFixed(3))}`); await page.close();
}));
await b.close(); srv.close();
