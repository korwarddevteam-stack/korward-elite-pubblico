/* [giro 2665 · PO-2892 «migliora tutti i dettagli 3D»] IN ZONA MISTA EROE E GIORNALISTA HANNO IL COLORE DELLA LORO FIGURINA.
   Prima il giornalista era quasi bianco e l'eroe pallido: la taratura leggeva la bocca, in ombra.
   COME MISURA: cuoce prima i volti, monta la zona mista con quattro coppie eroe/giornalista, trova le due teste a schermo (proiettate con la camera della scena) e le legge contro il
   ritratto dopo l'assestamento: pallore = blu/rosso a schermo diviso blu/rosso del ritratto, luce = chiarezza a schermo diviso ritratto; mediana per ruolo.
   VERDE  pallore di tutti e due entro 0,88-1,07, luce del giornalista sotto 1,2.   ROSSO (__CPM_NO_G2665) giornalista oltre 1,15 di pallore e 1,2 di luce, eroe piu' pallido del verde di oltre 0,05 (sullo stesso volto e fotogramma).
   Uso: node viso-zona-2665.mjs · CPM_FOTO=1 scrive out/g2665/. «Non giudicato» = rosso. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { pelle } from './viso-ufficio-2507.mjs';
const FOTO = process.env.CPM_FOTO === '1', OUT = new URL('./out/g2665/', import.meta.url).pathname;
const COPPIE = [['alm', 'Paolo Benni', 'Marco Ferrante'], ['juve', 'Marco Rizzi', 'Omar Santos'], ['alm', 'Luca Ferri', 'Luca Moretti'], ['juve', 'Carlo Dini', 'Kone']];
const med = a => { const s = [...a].sort((x, y) => x - y); return (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2; };

async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2665: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof ZonaMista2048 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(C => { document.getElementById('root').style.display = 'none'; window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 }; const F = window.figurina240, M = window.misuraPelle240; window.__W2665 = { p: {} };
    window.figurina240 = function (av, ch, sc, ru) { const f = F.apply(this, arguments); window.__W2665.p[ru] = { av, file: f && f.file }; return f; };
    window.misuraPelle240 = function (sc, re, s, c) { window.__W2665.cam = c; return M.apply(this, arguments); }; preparaTeste502(C.map(x => x[2]).concat(C.map(x => aspettoFigurina225(x[1], 'giornalista')))); }, COPPIE);
  await page.waitForFunction(() => { const p = window.__CPM_PRE502; return p && p.chiesti > 0 && p.pronti >= p.chiesti; }, null, { timeout: 60000 }).catch(() => {});
  const E = { eroe: [], giornalista: [] };
  for (const [club, jName, eroe] of COPPIE) {
    await page.evaluate(([club, jName, eroe]) => { window.__CPM_VELO1029 = null; window.__W2665.p = {}; window.__W2665.cam = null; const el = document.createElement('div'); el.id = 'banco2665'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
      window.__r2665 = ReactDOM.createRoot(el); window.__r2665.render(React.createElement(ZonaMista2048, { club: CLUBS.find(c => c.id === club), avatarId: 3, jName, eroe, testate: [] })); }, [club, jName, eroe]);
    const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029, w = window.__W2665, k = r => w.p[r] && w.p[r].av.userData.testa470 && w.p[r].av.userData.testa470.pronta; return v && v.velate > 0 && v.rivelate >= v.velate && w.cam && k('eroe') && k('giornalista'); }, null, { timeout: 60000 }).then(() => 1, () => 0);
    if (pronta) { await sleep(3000);
      /* riquadro del viso: la testa sta 9 cm sopra il suo osso */
      const X = await page.evaluate(() => { const W = window.__W2665, d = document.querySelector('#banco2665 canvas').getBoundingClientRect(), V = () => new THREE.Vector3(), o = {}; for (const ru of ['eroe', 'giornalista']) { let h = null, n = null; W.p[ru].av.traverse(q => { if (q.isBone && q.name === 'head') h = h || q; if (q.isBone && q.name === 'neck_01') n = n || q; });
        const a = h.getWorldPosition(V()), z = a.clone().addScaledVector(a.clone().sub(n.getWorldPosition(V())).normalize(), .09), q = z.clone().project(W.cam), u = z.clone(); u.y += .12; u.project(W.cam);
        const x = (d.left + (q.x + 1) / 2 * d.width) / innerWidth, y = (d.top + (1 - q.y) / 2 * d.height) / innerHeight, ry = Math.abs(u.y - q.y) / 2 * d.height / innerHeight, rx = ry * innerHeight / innerWidth; o[ru] = { file: W.p[ru].file, box: [x - .45 * rx, y - .7 * ry, x + .45 * rx, y + .5 * ry] }; } return o; });
      const f = await page.screenshot({ type: 'jpeg', quality: 95 }); if (FOTO) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${eroe.replace(' ', '')}.jpg`, f); }
      for (const ru of ['eroe', 'giornalista']) { const v = await pelle(page, 'data:image/jpeg;base64,' + f.toString('base64'), X[ru].box), r = await pelle(page, X[ru].file, [.25, .2, .75, .65]), S = c => c[0] + c[1] + c[2]; if (v.px > 40 && r.px > 200) E[ru].push([(v.c[2] / v.c[0]) / (r.c[2] / r.c[0]), S(v.c) / S(r.c)]); } }
    await page.evaluate(() => { window.__r2665.unmount(); document.getElementById('banco2665').remove(); }); await sleep(300);
  }
  await ctx.close(); const R = {};
  for (const ru of ['eroe', 'giornalista']) { R[ru] = E[ru].length === COPPIE.length ? { p: med(E[ru].map(x => x[0])), l: med(E[ru].map(x => x[1])) } : null; console.log(`  ${rosso ? 'rosso' : 'verde'} ${ru.padEnd(11)} pallore ${E[ru].map(x => x[0].toFixed(2)).join(' · ')} · luce ${E[ru].map(x => x[1].toFixed(2)).join(' · ')}`); }
  return R;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let Q = null;
try { Q = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!Q || Q.some(x => !x.eroe || !x.giornalista)) { console.log('❌ viso-zona-2665: NON GIUDICATO'); process.exit(1); }
const [v, r] = Q, sano = x => x.p >= .88 && x.p <= 1.07, si = sano(v.eroe) && sano(v.giornalista) && v.giornalista.l < 1.2 && r.giornalista.p > 1.15 && r.giornalista.l > 1.2 && r.eroe.p > v.eroe.p + .05;
console.log(`${si ? '✅' : '❌'} viso-zona-2665: pallore eroe ${v.eroe.p.toFixed(2)} (rosso ${r.eroe.p.toFixed(2)}), giornalista ${v.giornalista.p.toFixed(2)} (rosso ${r.giornalista.p.toFixed(2)}) · luce giornalista ${v.giornalista.l.toFixed(2)} (rosso ${r.giornalista.l.toFixed(2)})`); process.exit(si ? 0 : 1);
