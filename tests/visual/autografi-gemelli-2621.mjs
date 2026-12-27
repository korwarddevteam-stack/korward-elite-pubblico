/* [giro 2621 · PO-2848 «migliora tutti i dettagli 3D»] AGLI AUTOGRAFI OTTO TIFOSI DIVERSI, CON LA PELLE DEL LORO RITRATTO.
   Visi e abiti erano sei per otto tifosi: due coppie di gemelli, vicine nella foto ricordo; e la pelle usciva pallida e troppo chiara.
   COME MISURA: monta la scena per due club, segna il ritratto e l'abito dati a ogni tifoso, aspetta le teste cotte e nella foto ricordo legge il viso di
   ciascuno a schermo (la testa proiettata con la camera della scena) contro il suo ritratto. Pallore = blu/rosso a schermo diviso blu/rosso del ritratto
   (come il 2619): si giudica la mediana degli otto, perche' il singolo viso cambia con l'ombra del vicino.
   VERDE  otto ritratti e otto abiti diversi, nessuno col viso dell'eroe, pallore mediano entro PALLIDO.
   ROSSO (__CPM_NO_G2621) meno di otto ritratti e di otto abiti, pallore oltre PALLIDO.
   [giro 3197] il velo aspetta tutti i corpi (__CPM_TETTO1050, solo banco): con tre pagine insieme si alzava al tetto dei 10 s e la foto aveva 0-5 tifosi su 8,
   cioe' si giudicava la velocita' del banco. L'attesa dei tifosi in gioco la giudica autografi-tutti-3197.
   Uso: node autografi-gemelli-2621.mjs · CPM_FOTO=1 scrive out/g2621/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { pelle } from './viso-ufficio-2507.mjs';
const FOTO = process.env.CPM_FOTO === '1', PALLIDO = 1.15, MIN = 5, CASI = [['juve', 'Marco Ferrante'], ['alm', 'Omar Santos']];
const OUT = new URL('./out/g2621/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const med = a => { const s = [...a].sort((x, y) => x - y); return (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2; };

async function braccio(b, url, rosso, [club, eroe]) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, __CPM_TETTO1050: 90000, ...(rosso ? { __CPM_NO_G2621: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof AutografiStage883 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  /* le teste si cuociono prima di montare la scena: col disegno acceso ci mettono piu' di un minuto e si misurerebbe la testa del pacchetto */
  await page.evaluate(([cid, nome, n]) => { document.getElementById('root').style.display = 'none'; const seme = Math.abs(hashStr(cid + '|a883|2|1|' + nome)); preparaTeste502([nome].concat(Array.from({ length: n }, (_, i) => aspettoFigurina225('tifoso1023|' + seme + '|' + i)))); }, [club, eroe, rosso ? 6 : 8]);
  await page.waitForFunction(() => { const p = window.__CPM_PRE502; return p && p.chiesti > 0 && p.pronti >= p.chiesti; }, null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(([cid, nome]) => {
    const W = window.__W2621 = { p: [], abiti: [], cam: null }; window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 }; const F = window.figurina240, M = window.misuraPelle240;
    window.figurina240 = function (av, ch, sc, ru) { const f = F.apply(this, arguments); if (sc === 'autografi-883') W.p.push({ av, ru, file: f && f.file }); return f; };
    window.misuraPelle240 = function (sc, re, s, c) { W.cam = c; return M.apply(this, arguments); };
    for (const k of ['abitoTifoso1902', 'abito2621']) { const A = window[k]; if (A) window[k] = function () { const o = A.apply(this, arguments); W.abiti.push(JSON.stringify(o)); return o; }; }
    const el = document.createElement('div'); el.id = 'banco2621'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(AutografiStage883, { club: CLUBS.find(c => c.id === cid), avatarId: 3, nome, heroNum: 9, stagione: 1, gradino: 2 }));
  }, [club, eroe]);
  const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029, a = window.__CPM_AUT883; return v && v.velate > 0 && v.rivelate >= v.velate && _nessunoInArrivo1073() && a && a.fase === 'foto'; }, null, { timeout: 110000 }).then(() => true, () => false); await sleep(2500);
  /* la testa sta 9 cm sopra il suo osso; il riquadro copre fronte, guance e mento */
  const T = await page.evaluate(() => { const W = window.__W2621, d = document.querySelector('#banco2621 canvas').getBoundingClientRect(), V = () => new THREE.Vector3(); return { abiti: W.abiti, visi: W.p.map(x => {
    let h = null, n = null; x.av.traverse(o => { if (o.isBone && o.name === 'head') h = h || o; if (o.isBone && o.name === 'neck_01') n = n || o; }); if (!h || !n || !W.cam) return { ru: x.ru, file: x.file };
    const a = h.getWorldPosition(V()), z = a.clone().addScaledVector(a.clone().sub(n.getWorldPosition(V())).normalize(), .09), q = z.clone().project(W.cam), u = z.clone(); u.y += .12; u.project(W.cam);
    const X = (d.left + (q.x + 1) / 2 * d.width) / innerWidth, Y = (d.top + (1 - q.y) / 2 * d.height) / innerHeight, ry = Math.abs(u.y - q.y) / 2 * d.height / innerHeight, rx = ry * innerHeight / innerWidth;
    return { ru: x.ru, file: x.file, box: [X - .45 * rx, Y - .7 * ry, X + .45 * rx, Y + .5 * ry] }; }) }; });
  const f = await page.screenshot({ type: 'jpeg', quality: 95 }), src = 'data:image/jpeg;base64,' + f.toString('base64'), L = T.visi.filter(x => x.ru === 'tifoso'), H = T.visi.find(x => x.ru === 'eroe'), pal = [];
  if (FOTO) fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${club}.jpg`, f);
  for (const x of L) { if (!pronta || !x.box || !x.file || x.box.some(v => !(v > 0 && v < 1))) continue; const v = await pelle(page, src, x.box), r = await pelle(page, x.file, [.25, .2, .75, .65]); if (v.px > 40 && r.px > 200) pal.push((v.c[2] / v.c[0]) / (r.c[2] / r.c[0])); }
  await ctx.close(); const R = { n: L.length, visi: new Set(L.map(x => x.file)).size, comeEroe: L.filter(x => H && x.file === H.file).length, abiti: new Set(T.abiti).size, letti: pal.length, pal: pal.length ? med(pal) : null };
  console.log(`  ${rosso ? 'rosso' : 'verde'} ${club.padEnd(5)} tifosi ${R.n} · ritratti diversi ${R.visi} · col viso dell'eroe ${R.comeEroe} · abiti diversi ${R.abiti} · pallore mediano ${R.pal == null ? 'non misurato' : R.pal.toFixed(2)} (${R.letti} visi letti${pronta ? '' : ', teste non pronte'})`); return R;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
let R = []; try { R = await Promise.all([braccio(b, url, false, CASI[0]), braccio(b, url, false, CASI[1]), braccio(b, url, true, CASI[0])]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (R.length !== 3 || R.some(x => x.n !== 8 || x.letti < MIN)) { console.log('❌ autografi-gemelli-2621: NON GIUDICATO (tifosi o visi non misurati)'); process.exit(1); }
const [v1, v2, r] = R, buono = x => x.visi === 8 && x.abiti === 8 && !x.comeEroe && x.pal <= PALLIDO, si = buono(v1) && buono(v2) && r.visi < 8 && r.abiti < 8 && r.pal > PALLIDO;
console.log(`${si ? '✅' : '❌'} autografi-gemelli-2621: verde ${v1.visi} e ${v2.visi} visi diversi su 8, abiti ${v1.abiti} e ${v2.abiti}, pallore ${v1.pal.toFixed(2)} e ${v2.pal.toFixed(2)} (limite ${PALLIDO}) · rosso ${r.visi} visi, ${r.abiti} abiti, pallore ${r.pal.toFixed(2)}`); process.exit(si ? 0 : 1);
