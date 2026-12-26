#!/usr/bin/env node
/* [giri 2570-2575] LE SCENE DELLA VITA PRIVATA SI CHIUDONO E LIBERANO LA MEMORIA, anche riaperte di fila (stesso metodo di memoria-2576, scene dello staff).
   COME MISURA: stessa pagina, tre giri di tutte le scene col velo vero (titolo e «Salta»). Dopo ogni chiusura: contesto grafico perso e nessuna tela rimasta.
   Dopo ogni giro, pulizia forzata, memoria e oggetti 3D vivi: il primo giro riempie le scorte comuni (corpi, volti, clip), quindi si confrontano il secondo e il terzo.
   VERDE  ogni contesto chiuso, zero tele, il terzo giro entro 6 MB dal secondo e meno di 60 oggetti di scena in piu'.
   ROSSO (CPM_ROSSO=1)  la sonda toglie alle tele la chiusura del contesto: il controllo deve accorgersene.
   Uso: node memoria-2570.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', GIRI = ROSSO ? 1 : 3, V = (stage, s) => ({ stage, name: 'Giulia', since: { s, w: 1 } });
const S = [['casamare', V('genitore', 1)], ['casamare', V('coppia', 4)], ['matrimonio', V('sposato', 6)], ['nascita', V('genitore', 6)], ['casa2', V('coppia', 4)], ['auto2', V('genitore', 3)], ['barca', V('genitore', 1)], ['ristorante', V('coppia', 4)], /* [giri 2812-2813] il ritorno e l'ultima in casa */ ['ritorno', null], ['addio', V('genitore', 1)]].filter(x => !process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(x[0]));
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (...a) { const c = o.apply(this, a); if (c && /webgl/.test(a[0]) && !c.__t) { c.__t = 1; const g = c.getExtension.bind(c); c.getExtension = n => n === 'WEBGL_lose_context' ? null : g(n); } return c; }; } }, ROSSO);
const cdp = await page.context().newCDPSession(page); await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
const mem = async () => { await cdp.send('HeapProfiler.collectGarbage'); await sleep(800); await cdp.send('HeapProfiler.collectGarbage'); const mb = (await cdp.send('Runtime.getHeapUsage')).usedSize / 1048576, q = await cdp.send('Runtime.evaluate', { expression: 'THREE.Object3D.prototype' }), o = await cdp.send('Runtime.queryObjects', { prototypeObjectId: q.result.objectId }), n = (await cdp.send('Runtime.callFunctionOn', { objectId: o.objects.objectId, functionDeclaration: 'function(){return this.length}', returnByValue: true })).result.value; await cdp.send('Runtime.releaseObject', { objectId: o.objects.objectId }); return { mb: +mb.toFixed(1), n }; };
let aperte = 0, chiusi = 0, tele = 0; const M = [];
for (let g = 0; g < GIRI; g++) {
  for (const [k, life] of S) {
    await page.evaluate(([k, life]) => { window.__CPM_VITA2570 = null; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'b2570'; el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el); window.__R2570 = ReactDOM.createRoot(el);
      const player = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, jerseyNum: 9, club: CLUBS[0], beni24: [], life, teammates: [{ name: 'Luca Bassani', position: 'Difensore' }, { name: 'Tiago Moreira', position: 'Centrocampista' }] }, q = { player, club: CLUBS[0], ora: 'dusk', mister: { name: 'Mister Valli' }, compagni: player.teammates, onFine: () => {} };
      window.__R2570.render(k === 'ritorno' ? React.createElement(Ritorno2812, q) : k === 'addio' ? React.createElement(Addio2813, q) : React.createElement(VitaScena2570, { sc: { k }, player, onFine: () => {} })); }, [k, life]);
    const ok = await page.waitForFunction(() => { const s = window.__CPM_VITA2570; return s && s.pronta && s.fotogrammi > 5; }, null, { timeout: 100000 }).then(() => 1, () => 0); aperte += ok; await sleep(700);
    await page.evaluate(() => { window.__C2570 = window.__CPM_VITA2570; window.__R2570.unmount(); document.getElementById('b2570').remove(); window.__R2570 = null; }); await sleep(500);
    const q = await page.evaluate(() => { const s = window.__C2570 || {}, r = { perso: !!s.perso, errore: s.errore, tele: [...document.querySelectorAll('canvas')].filter(c => c.width > 200).length }; window.__C2570 = window.__CPM_VITA2570 = null; return r; }); chiusi += q.perso ? 1 : 0; tele += q.tele; if (q.errore) pe.push(k + ' ' + q.errore); if (!ok || q.tele || (!q.perso && !ROSSO)) console.log('  ', k, JSON.stringify(q), ok ? '' : 'non pronta');
  }
  M.push(await mem()); console.log(`giro ${g + 1}: ${M[g].mb} MB · ${M[g].n} oggetti di scena vivi`);
}
await b.close(); srv.close(); const n = S.length * GIRI, guai = [];
if (aperte < n) guai.push(`aperte ${aperte} su ${n}`); if (chiusi < n) guai.push(`contesti chiusi ${chiusi} su ${n}`); if (tele) guai.push(`${tele} tele rimaste`); if (pe.length) guai.push('errori: ' + pe.join(' | '));
if (!ROSSO) { const A = M[GIRI - 2], Z = M[GIRI - 1]; if (Z.mb - A.mb > 6) guai.push(`+${(Z.mb - A.mb).toFixed(1)} MB nell'ultimo giro`); if (Z.n - A.n > 60) guai.push(`+${Z.n - A.n} oggetti nell'ultimo giro`); }
const v = ROSSO ? chiusi < n && aperte === n : !guai.length; console.log(`${v ? 'VERDE' : 'ROSSO'} memoria-2570${ROSSO ? ' (braccio rosso)' : ''}: ${n} aperture, ${chiusi} contesti chiusi${guai.length ? ' · ' + guai.join(' · ') : ''}`); process.exit(v ? 0 : 1);
