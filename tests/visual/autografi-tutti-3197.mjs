/* [giro 3197 · PO-3424] LA FOTO RICORDO DEGLI AUTOGRAFI ASPETTA TUTTI I TIFOSI. Su un telefono lento il velo si alza al tetto (10 s) con 1-5 tifosi su 8: la foto
   partiva lo stesso e chi arrivava dopo restava nella posa della fila, di profilo.
   COME MISURA: scena intera (col riquadro e il suo orologio) aperta dal gioco vero; il tetto del velo e' portato a 1,5 s (window.__CPM_TETTO1050), cosi' i corpi
   arrivano a scena aperta come sul telefono lento, senza rallentare il banco. Conta i tifosi pronti al primo fotogramma della fase «foto» e, alla fine, quanti
   stanno al loro posto della foto (a z sotto 0,3: in fila stanno piu' avanti o piu' larghi).
   VERDE  velo al tetto (altrimenti non giudicato), 8 tifosi pronti quando parte la foto, 8 al posto della foto, foto ricordo scattata.
   ROSSO (__CPM_NO_G3197) la foto parte con meno di 8 tifosi e almeno uno resta fuori posto.
   Uso: node autografi-tutti-3197.mjs · CPM_SOLO=verde|rosso. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const SOLO = process.env.CPM_SOLO || '';
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(), pe = []; page.on('pageerror', e => pe.push(e.message)); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, __CPM_TETTO1050: 1500, ...(rosso ? { __CPM_NO_G3197: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof AutografiScena883 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const W = window.__W3197 = { corpi: 0, alla: null, chiusa: null }, S0 = window.corpoCG23;
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
    const R = ReactDOM.createRoot(el); R.render(React.createElement(AutografiScena883, { aut: { gradino: 2 }, player: { club: CLUBS.find(c => c.id === 'juve'), avatarId: 3, name: 'Marco Ferrante', jerseyNum: 9, season: 1 }, onFine: () => { const s = window.__CPM_AUT883; W.chiusa = { mis: s._mis && s._mis(), foto: !!(s.foto && s.foto.w), pronta: s.pronta, att: s.att3197 && Math.round(s.att3197.ms) }; R.unmount(); } }));
    const g = () => { const s = window.__CPM_AUT883; if (s && s.fase === 'foto' && W.alla === null) W.alla = { tifosi: (s.vestiti || []).length, pronta: s.pronta, tetto: (window.__CPM_VELO1029 || {}).tetto | 0 }; if (!W.chiusa) requestAnimationFrame(g); }; g(); });
  await page.waitForFunction(() => window.__W3197.chiusa, null, { timeout: 60000 }).catch(() => {});
  const W = await page.evaluate(() => window.__W3197); await ctx.close();
  const m = W.chiusa && W.chiusa.mis && W.chiusa.mis.bimbi || [], posto = m.filter(x => x.z < 0.3 && Math.abs(x.x) < 1.1).length, r = { alla: W.alla, posto, n: m.length, ...(W.chiusa || {}), mis: undefined, pe };
  console.log(`  ${rosso ? 'rosso' : 'verde'}: tifosi pronti quando parte la foto ${W.alla ? W.alla.tifosi : '?'} su 8 · al posto della foto ${posto} su ${m.length} · foto ricordo ${r.foto ? 'si' : 'no'} · attesa ${r.att} ms · velo al tetto ${W.alla ? W.alla.tetto : '?'}${pe.length ? ' · errori ' + pe[0] : ''}`);
  if (process.env.CPM_LISTA) console.log(JSON.stringify(m.map(x => [x.x, x.z, x.clip]))); return r;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
const [V, R] = await Promise.all([SOLO === 'rosso' ? null : braccio(b, url, false), SOLO === 'verde' ? null : braccio(b, url, true)]).catch(e => { console.log('errore', String(e && e.message || e).slice(0, 200)); return [{}, {}]; }); await b.close(); srv.close();
const giud = x => !!(x && x.alla && x.alla.tetto > 0), ko = [];
if (SOLO !== 'rosso') { if (!giud(V)) ko.push('verde non giudicato (il velo non e\' arrivato al tetto o la foto non e\' partita)'); else if (!(V.alla.tifosi === 8 && V.alla.pronta && V.posto === 8 && V.n === 8 && V.foto && !V.pe.length)) ko.push('verde: la foto non ha aspettato tutti'); }
if (SOLO !== 'verde') { if (!giud(R)) ko.push('rosso non giudicato'); else if (!(R.alla.tifosi < 8 && R.posto < 8)) ko.push('il rosso non mostra il difetto'); }
console.log(ko.length ? '❌ autografi-tutti-3197: ' + ko.join(' · ') : '✅ autografi-tutti-3197'); process.exit(ko.length ? 1 : 0);
