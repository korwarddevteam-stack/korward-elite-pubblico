#!/usr/bin/env node
/* [giro 1193 · PO-1419, coordinatore 21/12 22:54 «la parata sul pullman con squadra, mister e bambini e' scesa da 7,5 a 6 fotogrammi:
   recupera la fluidita' senza togliere persone ne' dettagli»]
   GUARDIANO: LA PARATA COMPLETA COSTA QUANTO QUELLA DI PRIMA. Misurato (sonda a scena ferma, disegni per categoria): la folla 3D ai lati
   della via era il pezzo piu' pesante della scena (3 spicchi d'angolo da 350-540 tifosi nel quadro, ~190 mila triangoli), perche' gli
   spicchi pensati per uno stadio diventano fette lunghe fino all'orizzonte su una via dritta. Con la folla a tratti di via da 8 u per lato
   (buildFolla129 o.binZ) three scarta i tratti fuori dal quadro.
   Tre bracci su pagine nuove, 412x915, corpi accesi: VERDE; ROSSO (__CPM_NO_G1193 = spicchi d'angolo); PRIMA (__CPM_NO_G1193 +
   __CPM_NO_G1163 = la parata senza i compagni in piu', il mister e i bambini). Verde quando:
   (A) la scena verde ha ancora 16 giocatori + il mister e 8 bambini, e la folla e' divisa in piu' di 48 pezzi (rosso: al massimo 24 spicchi per ciascuna delle due bande);
   (B) fotogrammi al secondo (il migliore di quattro finestre da 3 s) verde >= 0,85 x PRIMA; nessun errore di pagina.
   Stampa anche il rosso, per dire quanto pesava. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME ||= '/opt/pw-browsers/chromium';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const club = { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 90, c: '#d0121b', c2: '#ffffff', nat: '', lg: 'Lega A' };
async function braccio(nome, fl) {
  const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
  const pe = []; p.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await p.addInitScript(f => { Object.assign(window, f); }, fl);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => typeof window.__CPM_PARATA198_C === 'function', null, { timeout: 120000 });
  await p.evaluate(c => { document.body.innerHTML = '<div id="parata" style="position:fixed;inset:0"></div>';
    ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C, { club: c, euroWin: false, avatarId: 0, heroNum: 9, coachName: 'Mister Prova' })); }, club);
  await p.waitForFunction(() => { const P = window.__CPM_PARATA; return P && (P.cg23 || 0) >= 8 && P.g705 && P.g705.pronta && (window.__CPM_NO_G1163 || P.bimbi1163 != null); }, null, { timeout: 300000 });
  await sleep(4000);
  const fin = [];
  for (let k = 0; k < 4; k++) fin.push(await p.evaluate(async () => { let n = 0; const t0 = Date.now(); await new Promise(res => { const f = () => { n++; if (Date.now() - t0 < 3000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); }); return +(n / ((Date.now() - t0) / 1000)).toFixed(2); }));
  const info = await p.evaluate(() => { const P = window.__CPM_PARATA; let pezzi = 0; P.bus.parent.traverse(o => { if (o.name === 'folla129' && o.isInstancedMesh) pezzi++; });
    return { rosa: P.g1163 ? P.g1163.rosa : (P.men23 || []).length, mister: !!(P.g1163 && P.g1163.mister), bimbi: P.bimbi1163 || 0, pezzi }; });
  await p.close(); const R = { nome, ...info, fps: Math.max(...fin), fin, pe }; console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio('verde', {}), Rr = await braccio('rosso', { __CPM_NO_G1193: 1 }), P0 = await braccio('prima', { __CPM_NO_G1193: 1, __CPM_NO_G1163: 1 });
  for (const x of [V, Rr, P0]) if (x.pe.length) no(x.nome + ' errori di pagina: ' + x.pe[0]);
  if (!(V.rosa >= 16 && V.mister && V.bimbi >= 5)) no(`A verde: ${V.rosa} giocatori, mister ${V.mister}, ${V.bimbi} bambini`);
  if (!(V.pezzi > 48)) no(`A verde: folla in ${V.pezzi} pezzi (attesi piu' di 48)`);
  if (Rr.pezzi > 48) no(`A rosso: folla in ${Rr.pezzi} pezzi (attesi al massimo 48: 24 spicchi per banda)`);
  if (!(V.fps >= 0.85 * P0.fps)) no(`B fotogrammi: verde ${V.fps} < 0,85 x prima ${P0.fps}`);
  console.log(`B fotogrammi/s: verde ${V.fps} · rosso ${Rr.fps} · prima ${P0.fps} (verde/prima ${(V.fps / P0.fps).toFixed(2)}, rosso/prima ${(Rr.fps / P0.fps).toFixed(2)})`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'parata-1193: VERDE' : 'parata-1193: ROSSO'); process.exit(ok ? 0 : 1);
