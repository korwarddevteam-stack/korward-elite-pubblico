/* [giro 2664 · PO-2891 «migliora tutti i dettagli 3D»] SUL PULLMAN DELLA FESTA L'EROE HA IL SUO VISO.
   Prima la chiave era «eroe-<avatar>»: la figurina di un altro, uguale per tutti i giocatori con lo stesso avatar.
   COME MISURA: monta la vera Fine Stagione da campioni (SeasonEndScreen) con tre nomi e aspetta la testa cotta dell'eroe: il ritratto usato dev'essere quello del suo nome,
   lo stesso di partita e scheda Profilo, e nessun compagno sul tetto porta il suo nome.   VERDE 3 su 3.   ROSSO (__CPM_NO_G2664): 0 su 3.
   Uso: node viso-parata-2664.mjs · CPM_FOTO=1 scrive out/g2664/. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', NOMI = ['Marco Ferrante'], OUT = new URL('./out/g2664/', import.meta.url).pathname;
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2664: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof SeasonEndScreen === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const F = window.figurina240; window.figurina240 = function (av, ch, sc, ru) { const f = F.apply(this, arguments); if (sc === 'parata') window.__W2664.push({ av, ch, ru, file: f && f.file }); return f; }; });
  await page.evaluate(N => { window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 }; preparaTeste502(N); }, [...NOMI, 'eroe-3']);/* i volti prima della scena, come in partita: cotti dentro la scena il banco e' troppo lento */
  await page.waitForFunction(() => { const p = window.__CPM_PRE502; return p && p.chiesti > 0 && p.pronti >= p.chiesti; }, null, { timeout: 90000 }).catch(() => {}); const E = [];
  for (const nome of NOMI) {
    await page.evaluate(nome => { window.__W2664 = []; window.__CPM_VELO1029 = null; const el = document.createElement('div'); el.id = 'banco2664'; el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el); const club = CLUBS.find(c => c.id === 'alm');
      window.__r2664 = ReactDOM.createRoot(el); window.__r2664.render(React.createElement(SeasonEndScreen, { player: { name: nome, club, season: 2, jerseyNum: 9, avatarId: 3, position: 'Attaccante', proStatus: 'pro' }, data: { season: 2, club, finalStandings: [], playerStats: {}, isChampion: true, champion: null, playerPos: 0, seasonObjectives: [] }, onNewSeason() {} })); }, nome);
    const ok = await page.waitForFunction(() => { const e = window.__W2664.find(x => x.ru === 'eroe'), v = window.__CPM_VELO1029; return e && e.av.userData.testa470 && e.av.userData.testa470.pronta && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 25000 }).then(() => 1, () => 0); console.log(nome, ok, await page.evaluate(() => { const e = window.__W2664.find(x => x.ru === "eroe"); return JSON.stringify({ n: window.__W2664.length, e: e && { ch: e.ch, f: e.file, t: e.av.userData.testa470 && Object.keys(e.av.userData.testa470).map(k => k + ":" + typeof e.av.userData.testa470[k]), pr: e.av.userData.testa470 && e.av.userData.testa470.pronta }, v: window.__CPM_VELO1029, p: window.__CPM_PRE502, err: window.__CPM_ERR470 }); }));
    E.push(ok ? await page.evaluate(nome => { const e = window.__W2664.find(x => x.ru === 'eroe'), m = window.__CPM_FIG240(nome); return { nome, usato: e.file, suo: m && m.file, doppi: window.__W2664.filter(x => x !== e && x.ch === nome).length }; }, nome) : null);
    if (FOTO) { await sleep(1500); fs.mkdirSync(OUT, { recursive: true }); await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}-${nome.replace(' ', '')}.jpg`, type: 'jpeg', quality: 95 }); }
    await page.evaluate(() => { window.__r2664.unmount(); document.getElementById('banco2664').remove(); }); await sleep(300);
  }
  await ctx.close(); return { E, err };
}
let R = null; try { R = await Promise.all([braccio(true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close();
if (!R || R.some(x => x.E.some(e => !e || !e.suo || !e.usato) || x.err.length)) { console.log('❌ viso-parata-2664: NON GIUDICATO', JSON.stringify(R)); process.exit(1); }
const giusti = x => x.E.filter(e => e.usato === e.suo).length, [v, r] = R; for (const [t, x] of [['verde', v], ['rosso', r]]) console.log(`  ${t} ${x.E.map(e => `${e.nome}: ${e.usato.split('/').pop()} (suo ${e.suo.split('/').pop()})`).join(' · ')}`);
const si = giusti(v) === 3 && v.E.every(e => !e.doppi) && giusti(r) === 0; console.log(`${si ? '✅' : '❌'} viso-parata-2664: eroe col suo viso ${giusti(v)} su 3 (rosso ${giusti(r)} su 3)`); process.exit(si ? 0 : 1);
