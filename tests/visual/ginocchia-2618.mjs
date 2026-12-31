/* [giro 2618 · PO-2845 «migliora tutti i dettagli 3D»] LE GINOCCHIA NON HANNO PIU' CHIAZZE SCURE.
   La trama delle gambe del pacchetto e' macchiata di scuro e di rosso sotto la rotula: da vicino sembravano lividi, accanto a braccia pulite.
   COME MISURA: monta la visita medica con quattro eroi di carnagione diversa (seduti, ginocchia in piena luce) e legge a schermo la pelle delle due ginocchia: la
   MACCHIA e' lo scarto di chiarezza (CIE L*) fra il 5 e il 95 per cento dei punti di pelle, luce compresa.
   VERDE macchia mediana almeno MIN punti piu' piccola che nel ROSSO (__CPM_NO_G2618) e non oltre LIM.
   Uso: node ginocchia-2618.mjs · CPM_FOTO=1 scrive out/g2618/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', LIM = 18, MIN = 8, NOMI = ['Marco Ferrante', 'Luca Reyes', 'Kevin Holm', 'Omar Santos'], BOX = [[.166, .545, .212, .567], [.324, .545, .37, .567]];
const OUT = new URL('./out/g2618/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const med = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
const macchia = (page, src) => page.evaluate(async ([src, BOX]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = i.width; c.height = i.height; g.drawImage(i, 0, 0);
  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  return BOX.map(b => { const d = g.getImageData(b[0] * i.width | 0, b[1] * i.height | 0, (b[2] - b[0]) * i.width | 0, (b[3] - b[1]) * i.height | 0).data, L = [];
    for (let k = 0; k < d.length; k += 4) { const r = d[k], v = d[k + 1], u = d[k + 2]; if (r > v && v > u && r - u > 14 && v > .4 * r && r - v < 90) { const y = .2126 * lin(r) + .7152 * lin(v) + .0722 * lin(u); L.push(y > .008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y); } }
    L.sort((a, b) => a - b); return { px: L.length, s: L.length > 300 ? L[L.length * .95 | 0] - L[L.length * .05 | 0] : null }; }); }, [src, BOX]);

async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, __CPM_NO_G3987: 1/* giro 3987: qui si giudica il pantalone di prima */, ...(rosso ? { __CPM_NO_G2618: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof InfermeriaStage1018 === 'function' && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; }); const E = [];
  for (const nome of NOMI) {
    await page.evaluate(nome => { window.__CPM_VELO1029 = null; const club = CLUBS.find(c => c.id === 'atm') || CLUBS[0], el = document.createElement('div'); el.id = 'banco2618'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
      window.__r2618 = ReactDOM.createRoot(el); window.__r2618.render(React.createElement(InfermeriaStage1018, { tipo: 'visita', club, avatarId: 3, nome, heroNum: 9 })); }, nome);
    const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).then(() => true, () => false); await sleep(1500);
    const f = await page.screenshot({ type: 'jpeg', quality: 95 }), m = await macchia(page, 'data:image/jpeg;base64,' + f.toString('base64')); if (FOTO) fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${nome.replace(' ', '_')}.jpg`, f);
    for (const q of m) E.push(pronta ? q.s : null);
    console.log(`  ${rosso ? 'rosso' : 'verde'} ${nome.padEnd(15)} ${m.map(q => q.s == null ? `non misurata (${q.px} punti)` : `macchia ${q.s.toFixed(1)} (${q.px} punti)`).join(' · ')}`);
    await page.evaluate(() => { window.__r2618.unmount(); document.getElementById('banco2618').remove(); }); await sleep(300);
  }
  await ctx.close(); return E;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
let v = [], r = []; try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
const ok = E => E.length === NOMI.length * 2 && E.every(x => x != null);
if (!ok(v) || !ok(r)) { console.log('❌ ginocchia-2618: NON GIUDICATO (ginocchia non misurate)'); process.exit(1); }
const mv = med(v), mr = med(r), si = mv <= LIM && mr >= mv + MIN;
console.log(`${si ? '✅' : '❌'} ginocchia-2618: macchia mediana ${mv.toFixed(1)} nel verde (entro ${LIM}) · ${mr.toFixed(1)} nel rosso (almeno ${MIN} in piu')`); process.exit(si ? 0 : 1);
