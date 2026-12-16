#!/usr/bin/env node
/* [giro 1035 · PO-1229 «scene 3D di qualita' alta, badando a prestazioni e memoria»] GUARDIANO: LE MAPPE DELLA TESTA A 1024. Gli autografi
   (la scena fuori partita piu' affollata di corpi CGTrader) si montano da soli sul banco (?cpmtest=1, corpi accesi, 412x915), pagina nuova
   per braccio, in due modi: (1) a freddo, prima che le immagini dei capelli siano preparate (strada TextureLoader + cambio in corsa);
   (2) dopo prepara233 (immagini gia' decodificate in __CPM_TESTE237: la bitmap e' pronta e la trama nasce a 1024).
   VERDE: almeno una mappa KorwardNativeHair_* in scena, TUTTE a lato <= 1024, lette nello stesso spazio di colore delle mappe intere
   (encoding: con la mappa letta lineare i visi escono slavati), corpi vestiti, nessun errore di pagina.
   ROSSO window.__CPM_NO_G1035C: almeno una mappa a 2048 (come prima). Stampa i Mpx delle trame della scena dei due bracci e salva le
   foto in out/capelli-1035/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/capelli-1035/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1035', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso, caldo) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1035C = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  if (caldo) {
    await page.evaluate(() => { try { if (typeof prepara233 === 'function') prepara233('partita'); } catch (_e) {} });
    await page.waitForFunction(() => { const T = window.__CPM_TESTE237 || {}; return ['brown', 'black', 'blond', 'auburn'].every(k => T[k]); }, null, { timeout: 90000 }).catch(() => {});
    await sleep(1500);
  }
  const mont = await page.evaluate(CLUB => {
    try {
      const W = window.__R1035 = { n: 0 }, O = THREE.WebGLRenderer;
      const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { W.n++; if (s && s.isScene) { W.sc = s; W.r = r; } return R(s, c); }; return r; };
      N.prototype = O.prototype; THREE.WebGLRenderer = N;
      document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(AutografiStage883, { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }));
      return true;
    } catch (e) { return String(e && e.message || e); }
  }, CLUB);
  const R = { rosso, caldo, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__R1035 && window.__R1035.n > 3, null, { timeout: 90000 }).catch(() => {});
    await sleep(6000);
    await page.waitForFunction(() => { const W = window.__R1035; let attesa = 0; W.sc && W.sc.traverse(o => { if (o.userData && o.userData.cpmNativeHair && o.userData.cpmNativeHair.pending) attesa++; }); return attesa === 0; }, null, { timeout: 60000 }).catch(() => {});
    await sleep(2500);
    await page.screenshot({ path: new URL(`${rosso ? 'rosso' : 'verde'}-${caldo ? 'caldo' : 'freddo'}.jpg`, OUT).pathname, type: 'jpeg', quality: 85 });
    R.m = await page.evaluate(() => {
      const W = window.__R1035, mappe = new Map(), tutte = new Map(); let vestiti = 0;
      W.sc.traverse(o => { if (o.userData && o.userData.cpmNativeHair && o.userData.cpmNativeHair.applied) vestiti++;
        if (!o.isMesh) return; [].concat(o.material || []).forEach(mt => { if (!mt) return; for (const k of ['map', 'normalMap', 'roughnessMap', 'emissiveMap', 'alphaMap']) { const t = mt[k]; if (t && t.image && (t.image.width | 0)) tutte.set(t.uuid, (t.image.width | 0) * (t.image.height | 0)); }
          const t = mt.map; if (t && t.image && /^KorwardNativeHair_/.test(mt.name || '')) mappe.set(t.uuid, { lato: t.image.width | 0, tipo: t.image.constructor && t.image.constructor.name, enc: t.encoding }); }); });
      const teste = {}; W.sc.traverse(o => { if (!o.isMesh) return; [].concat(o.material || []).forEach(mt => { if (!mt) return; const nm = (mt.userData && mt.userData.base225) || mt.name; if (nm !== 'Material.002' && !/^KorwardNativeHair_/.test(mt.name || '')) return; const im = mt.map && mt.map.image; const k = (mt.name || '?').slice(0, 24) + '|' + (im ? (im.constructor.name + ' ' + (im.width | 0)) : '-') + '|p' + (mt.userData && mt.userData.pelle225 ? 1 : 0); teste[k] = (teste[k] || 0) + 1; }); });
      const L = [...mappe.values()];
      return { teste, vestiti, mappe: L, mpxCapelli: +(L.reduce((a, x) => a + x.lato * x.lato, 0) / 1e6).toFixed(1), mpxScena: +([...tutte.values()].reduce((a, x) => a + x, 0) / 1e6).toFixed(1), textureVive: W.r.info.memory.textures, rid: window.__CPM_RID1035 ? { n: window.__CPM_RID1035.n, pronte: window.__CPM_RID1035.pronte, ko: window.__CPM_RID1035.ko } : null };
    });
  }
  R.pageerror = pe; await ctx.close(); return R;
}
const B = [await braccio(false, false), await braccio(false, true), await braccio(true, false), await braccio(true, true)];
await b.close(); srv.close();
console.log(JSON.stringify(B, null, 1));
const verde = x => x.mont === true && x.m && x.m.vestiti >= 1 && x.m.mappe.length >= 1 && x.m.mappe.every(q => q.lato <= 1024) && x.pageerror.length === 0;
const rosso = x => x.mont === true && x.m && x.m.mappe.some(q => q.lato >= 2048);
/* la mappa ridotta si legge nello STESSO spazio di colore della mappa intera (sviluppoColore178 la converte in sRGB): con la mappa letta
   lineare i visi uscivano slavati, foto del primo tentativo */
const enc = x => [...new Set(((x.m && x.m.mappe) || []).map(q => q.enc))].sort().join(',');
const stessoColore = enc(B[0]) === enc(B[2]) && enc(B[1]) === enc(B[3]);
const ok = verde(B[0]) && verde(B[1]) && stessoColore, rok = rosso(B[2]) && rosso(B[3]);
console.log('esiti', JSON.stringify({ stessoColore, enc: B.map(enc), freddo: verde(B[0]), caldo: verde(B[1]), rossoFreddo: rosso(B[2]), rossoCaldo: rosso(B[3]) }));
if (B[0].mont !== true) { console.log('❔ capelli-1035 NON GIUDICATO: scena non montata'); process.exit(1); }
console.log(ok && rok ? `✅ capelli-1035 VERDE: mappe della testa ${B[1].m.mappe.map(q => q.lato).join('/')} (rosso ${B[3].m.mappe.map(q => q.lato).join('/')}); Mpx capelli ${B[1].m.mpxCapelli} contro ${B[3].m.mpxCapelli}, trame della scena ${B[1].m.mpxScena} contro ${B[3].m.mpxScena}` : '❌ capelli-1035 ROSSO');
process.exit(ok && rok ? 0 : 1);
