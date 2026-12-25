#!/usr/bin/env node
/* [giro 1637] GUARDIANO: UN MATERIALE NUOVO NELLA CRONACA SI COMPILA ENTRO DUE SECONDI. Partita sul percorso vero (banco v2 412x915,
   corpi accesi, __CPM_COMEVERO703) fino al gioco fluido; poi, per 4 volte, la sonda aggiunge alla scena della partita un oggetto NASCOSTO con
   un materiale nuovo (chiave di programma unica): nessun fotogramma lo disegna, quindi lo compila solo la ricompilazione a firma (src/12,
   giri 219 e 1637). Si misura quanto passa prima che il suo programma esista.
   VERDE: il ritardo massimo delle 4 prove <= 2 s (controllo ogni secondo + attesa del tocco). ROSSO (__CPM_NO_G1637 = un controllo ogni 5 s): almeno una prova > 2 s.
   «Non giudicato» (gioco fluido non raggiunto, scena non trovata, programma mai comparso) = rosso. CPM_ROSSO1637=1 giudica solo il rosso. */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const SOLO_ROSSO = process.env.CPM_ROSSO1637 === '1', SOGLIA = 2000, PROVE = 4;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const clic = (page, re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, re.source);
async function braccio(rosso) {
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  if (!page) return { nonGiudicato: 'carriera non aperta' };
  await page.evaluate((rosso) => { if (rosso) window.__CPM_NO_G1637 = 1; window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1;
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); window.__R1637 = r; const rr = r.render; r.render = function (sc, cam) { if (sc && sc.isScene && sc.children.length > 20) window.__S1637 = sc; return rr.apply(this, arguments); }; return r; }; N.prototype = O.prototype; for (const k of Object.keys(O)) N[k] = O[k]; THREE.WebGLRenderer = N; }, rosso);
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  await sleep(4000);
  for (let k = 0; k < 40; k++) { const f = await page.evaluate(() => window.__CPM_PHASE()).catch(() => null); if (f === 'formations') break; await clic(page, /Gioca la partita|Vedi le formazioni/); await sleep(300); }
  await sleep(2000); await clic(page, /Ingresso in campo/);
  const arr = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing' && window.__S1637 && window.__R1637, null, { timeout: 180000, polling: 300 }).then(() => true).catch(() => false);
  const rit = [];
  if (arr) { await page.evaluate(() => { window.__CPM_SPEED_TEST = 0; }); await sleep(6000);
    for (let i = 0; i < PROVE; i++) {
      const d = await page.evaluate((i) => new Promise(ok => { const S = window.__S1637, R = window.__R1637; const m = new THREE.MeshStandardMaterial({ color: 0x336699 }); const key = 'prova1637_' + i + '_' + Math.random().toString(36).slice(2);
        m.customProgramCacheKey = () => key; const o = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m); o.visible = false; S.add(o); const t0 = performance.now();
        const iv = setInterval(() => { if ((R.info.programs || []).some(p => String(p.cacheKey || '').indexOf(key) >= 0)) { clearInterval(iv); S.remove(o); ok(Math.round(performance.now() - t0)); } else if (performance.now() - t0 > 12000) { clearInterval(iv); S.remove(o); ok(null); } }, 50); }), i);
      rit.push(d); await sleep(700 + 900 * i); }
  }
  const fase = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  await ctx.close(); return { arrivata: arr, ritardi: rit, fase, pageerror: errs };
}
const giudica = x => !x.arrivata ? null : x.ritardi.length < PROVE || x.ritardi.some(v => v == null) ? null : Math.max(...x.ritardi);
let ok = true;
if (!SOLO_ROSSO) { const v = await braccio(false); const m = giudica(v); console.log('verde: ' + JSON.stringify(v));
  const bene = m != null && m <= SOGLIA && !v.pageerror.length; console.log(bene ? `  verde ok: ritardo massimo ${m} ms` : `  ✗ verde: ${m == null ? 'non giudicato' : 'ritardo massimo ' + m + ' ms > ' + SOGLIA}`); ok = ok && bene; }
const r = await braccio(true); const mr = giudica(r); console.log('rosso: ' + JSON.stringify(r));
const rok = mr != null && mr > SOGLIA; console.log(rok ? `  rosso ok: col controllo ogni 5 s il ritardo arriva a ${mr} ms` : `  ✗ rosso: ${mr == null ? 'non giudicato' : 'ritardo massimo ' + mr + ' ms, il guardiano non separa'}`); ok = ok && rok;
await b.close(); srv.close();
console.log(ok ? '✅ PASS compila-1637' : '❌ FAIL compila-1637'); process.exit(ok ? 0 : 1);
