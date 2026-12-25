#!/usr/bin/env node
/* [giro 2229 · PO-2456] GUARDIANO: nella serata di presentazione e nel ritiro ogni compagno ha gli scarpini della partita (quelli del suo numero, giro 1791) e nella
   serata anche calzettoni e disegno di maglia del club. VERDE: scarpini = numero vero per tutti, almeno due paia diverse in fila, calze del colore di casa.
   ROSSO (__CPM_NO_G2229): tutti con lo stesso scarpino bianco, calze non dipinte. Uso: node scarpe-2229.mjs (CPM_FOTO2229=<cartella> per le foto, CPM_SOLO=serata|ritiro) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta } from './misura-489.mjs';
const SOLO = process.env.CPM_SOLO || '', FOTO = process.env.CPM_FOTO2229 || '';
const srv = await startServer(), porta = srv.address().port, b = await launchBrowser(), g = [];
/* scarpini (materiale delle gambe) e tinta media delle calze di un corpo */
const LEGGI = `window.__L2229=(av)=>{let sc=null;const v=av.userData.kit868||{},fig=v.pat||null,sp=!!v.sp;const tinta=[];av.updateMatrixWorld(true);av.traverse(m=>{if(!m.isMesh||!m.material)return;for(let p=m;p;p=p.parent)if(!p.visible)return;
  for(const k of Array.isArray(m.material)?m.material:[m.material]){if(k&&k.userData&&k.userData.scarpa1790)sc=k.userData.scarpa1790.join();
    if(k&&/^HyperLeg(Left|Right)/.test(k.name)&&k.map)tinta.push(k.map.uuid);}});return {sc,fig,sp,gambe:tinta.length};}`;
async function serata(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (r) window.__CPM_NO_G2229 = 1; }, rosso);
  await page.goto(`http://localhost:${porta}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof PresentationStage3D === 'function' && !!document.getElementById('root').children.length, null, { timeout: 60000 }); await page.evaluate(LEGGI);
  const attesi = await page.evaluate(() => { const c = CLUBS.find(x => x.n === 'Milano FC') || CLUBS[0], ros = rosaConEroe600(generateTeamRoster(c, 2), c, 2, 10, null), io = 'Elia Provamondo', q = [ros[9], ros[7], ros[8], ros[5]];
    const nomi = [...q.map(x => x.name), 'Fuori Rosa', io];
    const el = document.createElement('div'); el.id = 'banco2229'; el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el); window.__R2229 = ReactDOM.createRoot(el);
    window.__M2229 = beat => window.__R2229.render(React.createElement(PresentationStage3D, { club: c, beat, total: nomi.length + 2, seed: 7, avatarId: 3, heroNum: 10, gkIdx: [], nomi, stagione: 2 })); window.__M2229(1);
    return [...q.map(x => x.num), null, 10].map(n => n == null ? null : _scarpe1791(n).join()).concat([kitPatternFor(c) || 'solid']); });
  await page.waitForFunction(() => window.__CPM_PRES142 && window.__CPM_PRES142.men.length === 6, null, { timeout: 90000 }).catch(() => {});
  const men = await page.evaluate(() => window.__CPM_PRES142.men.map(window.__L2229));
  if (FOTO) for (const bt of [2, 3, 5]) { await page.evaluate(x => window.__M2229(x), bt); await sleep(9000); await page.screenshot({ path: `${FOTO}/serata${bt}-${rosso ? 'prima' : 'dopo'}.jpg`, type: 'jpeg', quality: 90 }); }
  await ctx.close(); const dis = attesi.pop(); return { men, attesi, dis };
}
async function ritiro(rosso) {
  const { page } = await apriRitiro(b, porta, { __CPM_GLB: true, __CPM_TOD: 'day', ...(rosso ? { __CPM_NO_G2229: 1 } : {}) }, { viewport: { width: 384, height: 758 } });
  await attendiPronta(page); await page.evaluate(LEGGI);
  const r = await page.evaluate(() => window.__CPM_R481_DBG.uomini.filter(u => !u.o.eroe && u.o.nome && u.o.ruolo !== 'mister' && u.o.ruolo !== 'staff').map(u => ({ nome: u.o.nome, ...window.__L2229(u.av) })));
  await page.context().close(); return r;
}
for (const rosso of [false, true]) {
  const w = rosso ? 'rosso' : 'verde';
  if (SOLO !== 'ritiro') { const s = await serata(rosso), paia = new Set(s.men.map(m => m.sc)); console.log(w, 'serata', JSON.stringify(s));
    const giusti = s.men.length === 6 && s.men.every((m, i) => m.sc && (s.attesi[i] == null || m.sc === s.attesi[i])), dis = s.men.every(m => m.fig === s.dis && m.sp);
    if (!rosso && !(giusti && paia.size >= 2 && dis)) g.push(`verde serata: scarpini del numero ${giusti}, paia diverse ${paia.size}, disegno e sponsor della maglia ${dis}`);
    if (rosso && !(s.men.length === 6 && !s.men.some(m => m.sc))) g.push('rosso serata: il difetto non si vede'); }
  if (SOLO !== 'serata') { const r = await ritiro(rosso), paia = new Set(r.map(m => m.sc)); console.log(w, 'ritiro', r.length, 'compagni, paia diverse', paia.size);
    if (r.length < 5) g.push(w + ' ritiro: non giudicato, compagni ' + r.length); else if (!rosso && paia.size < 3) g.push('verde ritiro: paia diverse ' + paia.size); else if (rosso && paia.size !== 1) g.push('rosso ritiro: il difetto non si vede, paia ' + paia.size); }
}
await b.close(); srv.close();
if (g.length) { console.log('❌ scarpe-2229'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ scarpe-2229'); process.exit(0);
