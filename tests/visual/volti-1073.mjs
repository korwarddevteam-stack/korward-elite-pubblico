#!/usr/bin/env node
/* [giro 1073 · PO-1303, provvisori] GUARDIANO: I VOLTI IN ARRIVO SI CERCANO SOLO SE CE NE SONO (src/16, _nessunoInArrivo1073).
   Per ogni scena (pagina nuova, 412x915, corpi accesi): autografi (volti in cottura: il velo deve scattare) e una scena senza volti.
     verde: (1) il velo scatta e si alza come col rosso (stesso numero di velate/rivelate, almeno una sugli autografi);
            (2) collaudo __CPM_VER1073: ogni volta che la visita e' saltata, la visita di prima avrebbe detto 0 (errori = 0);
            (3) nei 5 s finali la visita della scena non gira piu' (visite <= 2; nella scena senza volti i salti crescono).
     rosso (CPM_PROVA_ROSSO=1, __CPM_NO_G1073): la (3) deve cadere (la scena si visita a ogni fotogramma).
   [giro 2052] dai giri 1343 e 1521 anche la parata nasce velata e a velo alzato nessuno cerca piu' i volti: la (3) non aveva niente da contare (0 visite, 0
   salti in ogni braccio, rosso gia' su main). Qui la parata si apre senza quei due giri (nessun velo), cioe' nel caso che la regola 1073 protegge.
   [giro 3161] la parata si vela lo stesso (chiede i volti prima del primo disegno, anche alla seconda apertura) e il conto era zero in ogni braccio. Il caso che la
   regola protegge si provoca: una scena di 200 oggetti senza volti, disegnata a ogni fotogramma dallo stesso renderer del gioco. Verde: salti e nessuna visita.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node volti-1073.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
  vuota: null,
};
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function giro(nome, rosso) {
  const [comp, props] = SCENE[nome] || [];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_VER1073 = true; if (r) window.__CPM_NO_G1073 = true; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  if (!comp) await page.evaluate(() => { const T = window.THREE, r = new T.WebGLRenderer(), s = new T.Scene(), c = new T.PerspectiveCamera(); r.setSize(64, 64); for (let i = 0; i < 200; i++) s.add(new T.Object3D());
    const giro = () => { r.render(s, c); requestAnimationFrame(giro); }; giro(); });
  else await page.evaluate(([comp, props]) => { const C = eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); }, [comp, props]);
  await sleep(comp ? 20000 : 2000);
  const a = await page.evaluate(() => ({ v: { ...(window.__CPM_V1073 || {}) }, velo: window.__CPM_VELO1029 || null }));
  await sleep(5000);
  const z = await page.evaluate(() => ({ v: { ...(window.__CPM_V1073 || {}) }, velo: window.__CPM_VELO1029 || null }));
  await ctx.close();
  const r = { velate: (z.velo && z.velo.velate) || 0, rivelate: (z.velo && z.velo.rivelate) || 0, errori: z.v.errori || 0, visite5: (z.v.visite || 0) - (a.v.visite || 0), salti5: (z.v.salti || 0) - (a.v.salti || 0), pe };
  console.log(`[${rosso ? 'rosso' : 'verde'}] ${nome}: velo ${r.velate}/${r.rivelate} · errori ${r.errori} · ultimi 5 s: visite ${r.visite5}, salti ${r.salti5}${pe.length ? ' · ERR ' + pe[0] : ''}`);
  return r;
}
let ok = true, cade = false;
for (const nome of Object.keys(SCENE)) {
  const V = await giro(nome, ROSSO), R = await giro(nome, true);
  const stessoVelo = V.velate === R.velate && V.rivelate === R.rivelate && (nome !== 'autografi' || V.velate >= 1);
  const fermo = V.visite5 <= 2 && (nome !== 'vuota' || V.salti5 > 0); /* gli autografi alzano il velo: da li' il controllo non gira piu' in nessun braccio */
  if (!stessoVelo || V.errori || V.pe.length || R.pe.length) ok = false;
  if (!fermo) { ok = false; cade = true; }
}
await b.close(); srv.close();
if (ROSSO) { if (cade) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza il registro la scena si visita a ogni fotogramma'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'}`); process.exit(ok ? 0 : 1);
