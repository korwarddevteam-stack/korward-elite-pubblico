/* [giro 2505 · PO-2732 «migliora tutti i dettagli 3D»] LA PELLE DELL'EROE IN SALA STAMPA E' QUELLA DELLA SUA FIGURINA.
   La sala del dopo partita (SalaStampa1187) chiedeva la compensazione delle luci di una scena che nella tabella RESA240 non c'era: valeva [1,1,1]
   e il viso usciva grigio-oliva, molto piu' spento di come lo stesso giocatore si vede in ogni altra scena.
   COME MISURA: monta la sala con eroi di carnagione diversa (dalla piu' chiara alla piu' scura) e legge il viso reso col testimone misuraPelle240;
   distanza CIE76 dalla pelle della figurina.
   VERDE  distanza mediana <= 8 e ogni viso almeno 8 piu' vicino che nel braccio rosso (il testimone inquadra la bocca: con la barba folta la
          distanza assoluta resta alta anche quando il viso e' giusto, quindi per il singolo viso si giudica il guadagno).   ROSSO (__CPM_NO_G2505) distanza mediana >= 12.
   Uso: node sala-pelle-2505.mjs · CPM_RESA=r,g,b solo per tarare · CPM_FOTO=1 scrive out/g2505/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const RESA = process.env.CPM_RESA ? process.env.CPM_RESA.split(',').map(Number) : null, FOTO = process.env.CPM_FOTO === '1', MAX = 8, MEGLIO = 8, ROSSO = 12;
const OUT = new URL('./out/g2505/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const hex = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const de = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();

async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2505: 1 } : {}), ...(RESA && !rosso ? { __CPM_RESA240: RESA } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof SalaStampa1187 === 'function' && typeof window.__CPM_FIG240 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Marco Ferrante')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  /* cinque nomi con carnagioni distribuite fra chiara e scura, scelti dalla figurina e sempre gli stessi */
  const nomi = await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const N = []; const A = ['Marco', 'Luca', 'Jon', 'Paul', 'Kevin', 'Omar'], C = ['Ferrante', 'Bassi', 'Diallo', 'Reyes', 'Holm', 'Santos', 'Kone', 'Weber'];
    for (const a of A) for (const c of C) { const f = window.__CPM_FIG240(a + ' ' + c); if (f && f.p) { const n = parseInt(String(f.p).slice(1), 16); N.push([a + ' ' + c, ((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11]); } }
    N.sort((x, y) => x[1] - y[1]); return [0, .25, .5, .75, 1].map(q => N[Math.round(q * (N.length - 1))][0]); });
  const E = [];
  for (const nome of nomi) {
    await page.evaluate(nome => { window.__CPM_VELO1029 = null; window.__CPM_G240W = null; const club = CLUBS.find(c => c.id === 'atm') || CLUBS[0], el = document.createElement('div'); el.id = 'banco2505'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      window.__r2505 = ReactDOM.createRoot(el); window.__r2505.render(React.createElement(SalaStampa1187, { avatarId: 3, club, ctx: 'win', jName: 'Laura Benni', opp: CLUBS[1], eroe: nome, testate: [] })); }, nome);
    await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
    await page.evaluate(() => { window.__CPM_G240W = { chiedi: true, scena: 'sala1187', esiti: [], raggio: 0.18, foto: [], fotoMax: 0, tutti: false }; });
    await page.waitForFunction(() => window.__CPM_G240W.esiti.length > 0, null, { timeout: 40000 }).catch(() => {});
    const P = await page.evaluate(nome => { const e = window.__CPM_G240W.esiti[0], c = e && e.corpi.find(x => x.ruolo === 'eroe'), f = window.__CPM_FIG240(nome); return { reso: c && c.reso, p: f && f.p }; }, nome);
    const f = P.p ? hex(P.p) : null, d = P.reso && f ? de(P.reso, f) : null; E.push({ nome, d, k: d == null ? null : P.reso.map((v, i) => lin(f[i]) / lin(v)) });
    console.log(`  ${rosso ? 'rosso' : 'verde'} ${nome.padEnd(16)} figurina ${f} · reso ${P.reso} · distanza ${d == null ? 'non misurata' : d.toFixed(1)}`);
    if (FOTO) await sleep(16000), await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}-${nome.replace(' ', '-')}.jpg`, type: 'jpeg', quality: 90 });
    await page.evaluate(() => { window.__r2505.unmount(); document.getElementById('banco2505').remove(); }); await sleep(500);
  }
  await ctx.close(); return E;
}
let v = [], r = []; try { [v, r] = await Promise.all([braccio(false), braccio(true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
const ok = E => E.length === 5 && E.every(x => x.d != null), D = E => E.map(x => x.d);
if (!ok(v) || !ok(r)) { console.log('❌ sala-pelle-2505: NON GIUDICATO (visi non misurati)'); process.exit(1); }
if (RESA) console.log('  fattore mediano per la taratura', [0, 1, 2].map(i => med(v.map(x => x.k[i])).toFixed(3)).join(' · '));
const G = v.map((x, i) => r[i].d - x.d), vV = med(D(v)) <= MAX && Math.min(...G) >= MEGLIO, vR = med(D(r)) >= ROSSO;
console.log(`${vV && vR ? '✅' : '❌'} sala-pelle-2505: verde mediana ${med(D(v)).toFixed(1)} (max ${MAX}) guadagno minimo ${Math.min(...G).toFixed(1)} (minimo ${MEGLIO}) · rosso mediana ${med(D(r)).toFixed(1)} (minimo ${ROSSO})`); process.exit(vV && vR ? 0 : 1);
