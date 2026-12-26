/* [giro 2506 · PO-2733 «migliora tutti i dettagli 3D»] IN INFERMERIA LA PELLE NON E' PIU' ROSSA DEL RITRATTO.
   Visite mediche e fisioterapia: viso e braccia uscivano arancioni accanto alla figurina, perche' la taratura del viso guardava solo la distanza
   media dal colore della figurina, misurata attorno alla bocca (labbra comprese) di un solo volto.
   COME MISURA: monta la fisioterapia con cinque eroi di carnagione diversa, legge il viso reso col testimone misuraPelle240 e confronta la TINTA
   (angolo a/b in CIE Lab: piu' basso = piu' rosso) con quella della figurina.
   VERDE  scarto mediano di tinta fra -LIM e +LIM gradi.   ROSSO (__CPM_NO_G2506) piu' rosso di almeno MIN gradi.
   Uso: node infermeria-pelle-2506.mjs · CPM_FOTO=1 scrive out/g2506/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', LIM = 3, MIN = 4;
const OUT = new URL('./out/g2506/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const hex = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const de = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const tinta = c => { const L = lab(c); return Math.atan2(L[2], L[1]) * 57.2958; };
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();

async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2506: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof InfermeriaStage1018 === 'function' && typeof window.__CPM_FIG240 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Marco Ferrante')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  /* cinque nomi con carnagioni distribuite fra chiara e scura, scelti dalla figurina e sempre gli stessi */
  const nomi = await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const N = []; const A = ['Marco', 'Luca', 'Jon', 'Paul', 'Kevin', 'Omar'], C = ['Ferrante', 'Bassi', 'Diallo', 'Reyes', 'Holm', 'Santos', 'Kone', 'Weber'];
    for (const a of A) for (const c of C) { const f = window.__CPM_FIG240(a + ' ' + c); if (f && f.p) { const n = parseInt(String(f.p).slice(1), 16); N.push([a + ' ' + c, ((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11]); } }
    N.sort((x, y) => x[1] - y[1]); return [0, .25, .5, .75, 1].map(q => N[Math.round(q * (N.length - 1))][0]); });
  const E = [];
  for (const nome of nomi) {
    await page.evaluate(nome => { window.__CPM_VELO1029 = null; window.__CPM_G240W = null; const club = CLUBS.find(c => c.id === 'atm') || CLUBS[0], el = document.createElement('div'); el.id = 'banco2506'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      window.__r2506 = ReactDOM.createRoot(el); window.__r2506.render(React.createElement(InfermeriaStage1018, { tipo: 'fisio', avatarId: 3, club, nome, heroNum: 9 })); }, nome);
    await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
    await page.evaluate(() => { window.__CPM_G240W = { chiedi: true, scena: 'infermeria', esiti: [], raggio: 0.18, foto: [], fotoMax: 0, tutti: false }; });
    await page.waitForFunction(() => window.__CPM_G240W.esiti.length > 0, null, { timeout: 40000 }).catch(() => {});
    const P = await page.evaluate(nome => { const e = window.__CPM_G240W.esiti[0], c = e && e.corpi.find(x => x.ruolo === 'eroe'), f = window.__CPM_FIG240(nome); return { reso: c && c.reso, p: f && f.p }; }, nome);
    const f = P.p ? hex(P.p) : null, d = P.reso && f ? tinta(P.reso) - tinta(f) : null; E.push({ nome, d });
    console.log(`  ${rosso ? 'rosso' : 'verde'} ${nome.padEnd(16)} figurina ${f} · reso ${P.reso} · tinta ${d == null ? 'non misurata' : d.toFixed(1) + ' gradi (distanza ' + de(P.reso, f).toFixed(1) + ')'}`);
    if (FOTO) await sleep(16000), await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}-${nome.replace(' ', '-')}.jpg`, type: 'jpeg', quality: 90 });
    await page.evaluate(() => { window.__r2506.unmount(); document.getElementById('banco2506').remove(); }); await sleep(500);
  }
  await ctx.close(); return E;
}
let v = [], r = []; try { [v, r] = await Promise.all([braccio(false), braccio(true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
const ok = E => E.length === 5 && E.every(x => x.d != null), D = E => E.map(x => x.d);
if (!ok(v) || !ok(r)) { console.log('❌ infermeria-pelle-2506: NON GIUDICATO (visi non misurati)'); process.exit(1); }
const mv = med(D(v)), mr = med(D(r)), vV = Math.abs(mv) <= LIM, stacco = med(v.map((x, i) => x.d - r[i].d))/* [giro 2876] lo stesso viso nei due bracci: la differenza si fa viso per viso, non fra due mediane di visi diversi */, vR = stacco >= MIN;
console.log(`${vV && vR ? '✅' : '❌'} infermeria-pelle-2506: scarto di tinta nel verde ${mv.toFixed(1)} gradi (entro ${LIM}) · nel rosso ${mr.toFixed(1)}, stesso viso piu' rosso di ${stacco.toFixed(1)} (almeno ${MIN})`); process.exit(vV && vR ? 0 : 1);
