#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 «Il pullman nelle scene 3D va modernizzato, sembra una scatoletta di tonno»] GUARDIANO: IL PULLMAN
   SCOPERTO DELLA PARATA HA UNA SAGOMA VERA. La parata (ParataBus3D) si monta da sola sul banco (?cpmtest=1, corpi accesi, 412x915), pagina
   nuova per braccio. VERDE: (A) la scocca nuova c'e' e le scatole di prima sono nascoste (testimone __CPM_BUS1029: sagoma, almeno 4 fasce
   e il parabrezza vecchio nascosti); (B) stesso ingombro di prima (larga 6,4, lunga 16, piano scoperto a 5,4: la squadra sul tetto non si sposta; parata-705 misura l'eroe); (C) nessun
   errore di pagina. ROSSO window.__CPM_NO_G1029P2: il pullman di prima. Foto out/pullman-1029/{prima,dopo}-{fronte,fianco}.jpg. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OUT = new URL('./out/pullman-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029P2 = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(CLUB => { try { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ParataBus3D, { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 })); return true; } catch (e) { return String(e && e.message || e); } }, CLUB);
  const R = { rosso, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__CPM_PARATA && window.__CPM_PARATA.g705 && window.__CPM_PARATA.g705.pronta, null, { timeout: 120000 }).catch(() => {});
    const pre = rosso ? 'prima' : 'dopo'; await sleep(1500); await page.screenshot({ path: new URL(pre + '-fronte.jpg', OUT).pathname, type: 'jpeg', quality: 80 });
    await sleep(3000); await page.screenshot({ path: new URL(pre + '-fianco.jpg', OUT).pathname, type: 'jpeg', quality: 80 });
    R.m = await page.evaluate(() => ({ bus: window.__CPM_BUS1029 || null, g705: window.__CPM_PARATA && window.__CPM_PARATA.g705 }));
  }
  R.pe = pe; await ctx.close(); return R;
}
const V = await braccio(false), Ro = await braccio(true); await b.close(); srv.close();
console.log(JSON.stringify({ V: { ...V, m: V.m && { bus: V.m.bus, piedi: V.m.g705 && V.m.g705.piedi } }, Ro: { ...Ro, m: Ro.m && { bus: Ro.m.bus, piedi: Ro.m.g705 && Ro.m.g705.piedi } } }));
const ok = x => x.mont === true && x.m && x.m.g705;
const A = ok(V) && V.m.bus && V.m.bus.sagoma && V.m.bus.nascosti >= 5 && /parabrezza/.test(V.m.bus.dettaglio) && (V.m.bus.dettaglio.match(/parabrezza/g) || []).length === 1, B = ok(V) && V.m.bus && V.m.bus.ingombro && Math.abs(V.m.bus.ingombro[3] - 5.4) <= 0.03 && Math.abs(V.m.bus.ingombro[1] - 3.2) <= 0.03 && Math.abs(V.m.bus.ingombro[5] - 8) <= 0.03, C = V.pe.length === 0;
const rossoOk = ok(Ro) && !Ro.m.bus;
console.log('esiti', JSON.stringify({ A, B, C }), rossoOk ? 'rosso ok' : 'ROSSO NON SEPARA');
if (A && B && C && rossoOk) console.log(`✅ pullman-1029 VERDE: sagoma nuova, ${V.m.bus.nascosti} pezzi della scatola nascosti, ingombro ${JSON.stringify(V.m.bus.ingombro)} (piano scoperto a 5,4 come prima)`);
else { console.log('❌ pullman-1029 ROSSO'); process.exit(1); }
