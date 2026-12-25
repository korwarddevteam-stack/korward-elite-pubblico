/* [giro 2507 · PO-2734 «migliora tutti i dettagli 3D»] AL COLLOQUIO IL VISO DEL MISTER NON E' PIU' SBIANCATO.
   La taratura di prima guardava il primo piano del testimone di pelle-240 (la bocca, in ombra sotto la luce dall'alto): a schermo fronte e guance andavano al bianco.
   COME MISURA: monta l'ufficio con quattro allenatori di carnagione diversa e legge la pelle del viso DAL FOTOGRAMMA CHE VEDE IL GIOCATORE; la confronta (CIE76)
   con la pelle del ritratto della figurina, letta con la stessa regola.
   VERDE  distanza mediana entro LIM.   ROSSO (__CPM_NO_G2507) almeno MIN in piu' del verde.
   ufficio-1311 e ufficio-862 usano la stessa lettura (visoSchermo).
   Uso: node viso-ufficio-2507.mjs · CPM_FOTO=1 scrive out/g2507/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', LIM = 9, MIN = 8, NOMI = ['Kone', 'Rinaldi', 'Moretti', 'Diallo'];
const OUT = new URL('./out/g2507/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const de = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const med = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
/* mediana dei pixel di pelle in un riquadro (frazioni) di un'immagine: la stessa regola per il fotogramma e per il ritratto */
export const pelle = (page, src, box) => page.evaluate(async ([src, B]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'), W = i.naturalWidth, H = i.naturalHeight, w = Math.round((B[2] - B[0]) * W), h = Math.round((B[3] - B[1]) * H); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(i, -Math.round(B[0] * W), -Math.round(B[1] * H)); const d = g.getImageData(0, 0, w, h).data, q = [[], [], []];
  for (let k = 0; k < d.length; k += 4) { const r = d[k], v = d[k + 1], u = d[k + 2]; if (r > v && v > u && r > 90 && r - u > 14 && v > 55 && r - v < 75) { q[0].push(r); q[1].push(v); q[2].push(u); } }
  return { px: q[0].length, c: q.map(a => { a.sort((x, y) => x - y); return a[a.length >> 1]; }) }; }, [src, box]);

/* il viso del mister com'e' a schermo contro il suo ritratto; box = riquadro del viso nel fotogramma (frazioni) */
export async function visoSchermo(page, nome, box) {
  const f = await page.screenshot({ type: 'jpeg', quality: 95 }), file = await page.evaluate(n => { const x = window.__CPM_FIG240(n, 'mister'); return x && x.file; }, nome); if (!file) return { f, dE: null };
  const v = await pelle(page, 'data:image/jpeg;base64,' + f.toString('base64'), box), r = await pelle(page, file, [.25, .2, .75, .65]);
  return { f, reso: v.c, rif: r.c, px: v.px, dE: v.px > 200 && r.px > 200 ? de(v.c, r.c) : null };
}
export const BOX_VISO = [.34, .42, .66, .56];

async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2507: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof UfficioStage862 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; }); const E = [];
  for (const nome of NOMI) {
    /* club grande con sedia e pareti fredde: nel riquadro del viso solo la pelle passa la regola */
    await page.evaluate(nome => { window.__CPM_VELO1029 = null; const club = CLUBS.find(c => c.id === 'atm') || CLUBS[0], el = document.createElement('div'); el.id = 'banco2507'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
      window.__r2507 = ReactDOM.createRoot(el); window.__r2507.render(React.createElement(UfficioStage862, { club, coachName: nome, tema: 'fiducia' })); }, nome);
    const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).then(() => true, () => false); await sleep(1500);
    const m = await visoSchermo(page, nome, BOX_VISO), d = pronta ? m.dE : null; E.push(d); if (FOTO) fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${nome}.jpg`, m.f);
    console.log(`  ${rosso ? 'rosso' : 'verde'} ${nome.padEnd(8)} ritratto ${m.rif} · a schermo ${m.reso} (${m.px} punti) · distanza ${d == null ? 'non misurata' : d.toFixed(1)}`);
    await page.evaluate(() => { window.__r2507.unmount(); document.getElementById('banco2507').remove(); }); await sleep(300);
  }
  await ctx.close(); return E;
}
if (import.meta.url === `file://${process.argv[1]}`) {
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
let v = [], r = []; try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
const ok = E => E.length === NOMI.length && E.every(x => x != null);
if (!ok(v) || !ok(r)) { console.log('❌ viso-ufficio-2507: NON GIUDICATO (visi non misurati)'); process.exit(1); }
const mv = med(v), mr = med(r), sv = mv <= LIM, sr = mr >= mv + MIN;
console.log(`${sv && sr ? '✅' : '❌'} viso-ufficio-2507: distanza dal ritratto nel verde ${mv.toFixed(1)} (entro ${LIM}) · nel rosso ${mr.toFixed(1)} (almeno ${MIN} in piu')`); process.exit(sv && sr ? 0 : 1);
}
