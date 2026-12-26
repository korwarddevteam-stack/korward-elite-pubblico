/* [giro 2663 · PO-2890 «migliora tutti i dettagli 3D»] ALLO SPOT E A SCUOLA CALCIO IL VISO DELL'EROE HA IL COLORE DELLA SUA FIGURINA.
   Era tarato col primo piano della bocca, in ombra perche' l'eroe guarda il pallone: a schermo fronte e guance uscivano pallide, piu' chiare delle braccia.
   COME MISURA: cuoce prima i volti, monta la scena con tre eroi di carnagione diversa, trova la testa a schermo (proiettata con la camera della scena) e
   la legge contro il ritratto in tre momenti del palleggio, dal terzo secondo (all'inizio l'inquadratura si sta ancora sistemando e il viso e' sul bordo): pallore = blu/rosso a schermo diviso blu/rosso del ritratto, mediana.
   VERDE  pallore mediano di ogni scena entro PALLIDO e non sotto ACCESO (ne' pallido ne' arancione).   ROSSO (__CPM_NO_G2663) oltre PALLIDO in ogni scena.
   [giro 2962] A OROLOGIO FERMO: la scena correva in tempo vero e la foto cadeva ogni volta in un punto diverso del palleggio (spot verde 0,71-1,00, rosso 1,02-1,23:
   rosso 3 volte su 3 senza che il gioco fosse cambiato). Ora i tre momenti sono sempre 3 / 3,9 / 4,8 secondi di scena dall'alzata del velo. Soglie non toccate.
   Uso: node viso-impegni-2663.mjs · CPM_FOTO=1 scrive out/g2663/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { pelle } from './viso-ufficio-2507.mjs';
import { orologio2962, fermo2962, avanti2962 } from './misura-1043.mjs';
const FOTO = process.env.CPM_FOTO === '1', PALLIDO = 1.085, ACCESO = 0.85, NOMI = ['Marco Ferrante', 'Omar Santos', 'Luca Moretti'], OUT = new URL('./out/g2663/', import.meta.url).pathname;
const med = a => { const s = [...a].sort((x, y) => x - y); return (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2; };

async function braccio(b, url, tipo, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2663: 1 } : {}) });
  await orologio2962(page);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof ImpegnoStage863 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(N => { document.getElementById('root').style.display = 'none'; window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 }; const F = window.figurina240, M = window.misuraPelle240;
    window.figurina240 = function (av, ch, sc, ru) { const f = F.apply(this, arguments); if (ru === 'eroe') window.__W2663 = { av, file: f && f.file }; return f; };
    window.misuraPelle240 = function (sc, re, s, c) { if (window.__W2663) window.__W2663.cam = c; return M.apply(this, arguments); }; preparaTeste502(N); }, NOMI);
  await page.waitForFunction(() => { const p = window.__CPM_PRE502; return p && p.chiesti > 0 && p.pronti >= p.chiesti; }, null, { timeout: 60000, polling: 100 }).catch(() => {}); const E = [];
  await fermo2962(page);
  for (const nome of NOMI) { await page.evaluate(() => { window.__P1610.d = 1; });
    await page.evaluate(([tipo, nome]) => { window.__CPM_VELO1029 = null; window.__W2663 = null; const el = document.createElement('div'); el.id = 'banco2663'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
      window.__r2663 = ReactDOM.createRoot(el); window.__r2663.render(React.createElement(ImpegnoStage863, { club: CLUBS.find(c => c.id === 'alm'), tipo, avatarId: 3, nome, heroNum: 9, stagione: 1 })); }, [tipo, nome]);
    const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029, w = window.__W2663; return v && v.velate > 0 && v.rivelate >= v.velate && w && w.cam && w.av.userData.testa470 && w.av.userData.testa470.pronta; }, null, { timeout: 60000, polling: 50 }).then(() => true, () => false), P = [];
    for (let k = 0; pronta && k < 3; k++) { await avanti2962(page, k ? 900 : 3000); await sleep(150);
      /* riquadro del viso: la testa sta 9 cm sopra il suo osso */
      const x = await page.evaluate(() => { const W = window.__W2663, d = document.querySelector('#banco2663 canvas').getBoundingClientRect(), V = () => new THREE.Vector3(); let h = null, n = null; W.av.traverse(o => { if (o.isBone && o.name === 'head') h = h || o; if (o.isBone && o.name === 'neck_01') n = n || o; });
        const a = h.getWorldPosition(V()), z = a.clone().addScaledVector(a.clone().sub(n.getWorldPosition(V())).normalize(), .09), q = z.clone().project(W.cam), u = z.clone(); u.y += .12; u.project(W.cam);
        const X = (d.left + (q.x + 1) / 2 * d.width) / innerWidth, Y = (d.top + (1 - q.y) / 2 * d.height) / innerHeight, ry = Math.abs(u.y - q.y) / 2 * d.height / innerHeight, rx = ry * innerHeight / innerWidth; return { file: W.file, box: [X - .45 * rx, Y - .7 * ry, X + .45 * rx, Y + .5 * ry] }; });
      const f = await page.screenshot({ type: 'jpeg', quality: 95 }); if (FOTO && !k) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${tipo}-${nome.replace(' ', '')}.jpg`, f); }
      const v = await pelle(page, 'data:image/jpeg;base64,' + f.toString('base64'), x.box), r = await pelle(page, x.file, [.25, .2, .75, .65]); if (v.px > 40 && r.px > 200) P.push((v.c[2] / v.c[0]) / (r.c[2] / r.c[0])); }
    E.push(P.length ? med(P) : null); await page.evaluate(() => { window.__r2663.unmount(); document.getElementById('banco2663').remove(); }); await sleep(300);
  }
  await ctx.close(); const ok = E.every(x => x != null), m = ok ? med(E) : null; console.log(`  ${rosso ? 'rosso' : 'verde'} ${tipo.padEnd(6)} pallore ${E.map(x => x == null ? 'non misurato' : x.toFixed(2)).join(' · ')} · mediana ${m == null ? '-' : m.toFixed(2)}`); return m;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), R = {};
try { for (const [a, z] of [[['spot', 0], ['spot', 1]], [['scuola', 0], ['scuola', 1]]]) { const q = await Promise.all([a, z].map(([t, r]) => braccio(b, url, t, !!r))); R[a[0]] = q; } } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
const L = Object.entries(R); if (L.length !== 2 || L.some(([, q]) => q.some(x => x == null))) { console.log('❌ viso-impegni-2663: NON GIUDICATO'); process.exit(1); }
const si = L.every(([, [v, r]]) => v <= PALLIDO && v >= ACCESO && r > PALLIDO); console.log(`${si ? '✅' : '❌'} viso-impegni-2663: ${L.map(([t, [v, r]]) => `${t} verde ${v.toFixed(2)}, rosso ${r.toFixed(2)}`).join(' · ')} (fra ${ACCESO} e ${PALLIDO})`); process.exit(si ? 0 : 1);
