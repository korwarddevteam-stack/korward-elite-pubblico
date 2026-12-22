#!/usr/bin/env node
/* [giro 1029 · PO-1219 «scene 3D molto credibili e di qualita' alta, badando a prestazioni e memoria»] GUARDIANO: GLI ALBERI DEL
   BORDOCAMPO NON SONO PIU' PALLE SU UNO STECCO. La scena (BordoCampoStage876) si monta da sola sul banco (?cpmtest=1, corpi accesi,
   412x915), pagina nuova per braccio. VERDE: (A) 14 alberi con 42 ciuffi di chioma (testimone window.__CPM_BC1029); (B) le chiamate di
   disegno per fotogramma non crescono rispetto al rosso (due InstancedMesh al posto di 28 maglie); (C) nessun errore di pagina.
   ROSSO window.__CPM_NO_G1029B: gli alberi di prima (testimone assente). Foto out/bordocampo-1029/{prima,dopo}.jpg. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OUT = new URL('./out/bordocampo-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029B = 1; window.__CPM_NO_G1173 = 1;/* [giro 1173] la panchina nuova unisce le maglie ferme in una: anche i 28 alberi di prima del rosso diventerebbero una chiamata. Si misurano gli alberi nella scena di prima, in tutti e due i bracci */ }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(CLUB => { try { const W = window.__R1029 = { calls: 0 }, O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { const x = R(s, c); W.calls = r.info.render.calls; return x; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(BordoCampoStage876, { club: CLUB, coachName: 'Rinaldi' })); return true; } catch (e) { return String(e && e.message || e); } }, CLUB);
  const R = { rosso, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__CPM_BC876W && window.__CPM_BC876W.pronta, null, { timeout: 120000 }).catch(() => {});
    await sleep(3000); await page.screenshot({ path: new URL(rosso ? 'prima.jpg' : 'dopo.jpg', OUT).pathname, type: 'jpeg', quality: 80 });
    R.m = await page.evaluate(() => ({ bc: window.__CPM_BC1029 || null, calls: window.__R1029.calls, pronta: !!(window.__CPM_BC876W && window.__CPM_BC876W.pronta) }));
  }
  R.pe = pe; await ctx.close(); return R;
}
const V = await braccio(false), Ro = await braccio(true); await b.close(); srv.close();
console.log(JSON.stringify({ V, Ro }));
const ok = x => x.mont === true && x.m && x.m.pronta;
const A = ok(V) && V.m.bc && V.m.bc.alberi === 14 && V.m.bc.ciuffi === 42, B = ok(V) && ok(Ro) && V.m.calls <= Ro.m.calls, C = V.pe.length === 0;
const rossoOk = ok(Ro) && !Ro.m.bc;
console.log('esiti', JSON.stringify({ A, B, C }), rossoOk ? 'rosso ok' : 'ROSSO NON SEPARA');
if (A && B && C && rossoOk) console.log(`✅ bordocampo-1029 VERDE: 14 alberi a ciuffi, chiamate ${V.m.calls} contro ${Ro.m.calls}`);
else { console.log('❌ bordocampo-1029 ROSSO'); process.exit(1); }
