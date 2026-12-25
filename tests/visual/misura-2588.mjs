#!/usr/bin/env node
/* [giro 2588] SONDA (non guardiano): la scena «il presidente parla alla squadra» fotografata a tempi fermi in una pagina sola.
   Uso: node misura-2588.mjs natale|grazie 0|1|2 1,4,7,9,10.5 — CPM_MANI=1 aggiunge i primi piani delle mani che tengono il bicchiere (due lati). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const [tipo = 'natale', liv = '1', ts = '1,4,7,9,12.4'] = process.argv.slice(2);
const OUT = new URL('./out/misura-2588/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const CL = [{ id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70 }, { id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }].map(c => ({ ...c, lg: 'ita', nat: '🇮🇹' }));
const club = CL[+liv], nat = tipo === 'natale';
const dati = { tipo, luogo: process.env.CPM_LUOGO || 'club', anno: !!process.env.CPM_ANNO, cena: !!process.env.CPM_CENA, vr: +(process.env.CPM_VR || 0), testata: nat ? 'Brindisi di Natale' : 'Il grazie del presidente', chi: (+liv ? 'Presidente' : 'Dirigente') + ' · ' + club.n, frase1: nat ? 'Quinti in classifica alla sosta: a settembre ci avrei messo la firma.' : 'Terzi. A settembre ce lo sognavamo, voi ci avete creduto prima di me.', frase2: nat ? 'Godetevi le feste con le famiglie. Da gennaio si torna a correre.' : 'Grazie a ognuno di voi, anche a chi ha giocato meno.', brindisi: nat ? 'Buon Natale, ragazzi!' : 'A voi, ragazzi!', domanda: 'Tocca a te dire due parole.', scelte: nat ? [{ k: 'compagni', t: 'Brinda ai compagni', dici: 'A chi mi passa il pallone!', eff: 'Intesa di squadra +2' }, { k: 'presidente', t: 'Ringrazia il presidente', dici: 'Grazie per averci creduto.', eff: 'Rapporto col presidente +3' }] : null };
const props = { club, dati, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map(n => ({ name: 'A. ' + n })), trofei: [{ season: 2, club: club.n, league: 'Coppa', type: 'cup' }] };
const [w, h] = (process.env.CPM_VP || '384x758').split('x').map(Number);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_FERMA2588 = 0.01; });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(600);
await page.evaluate(props => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); document.body.appendChild(el); window.__RT = ReactDOM.createRoot(el); window.__RT.render(React.createElement(eval('DiscorsoStage2588'), props)); }, props);
await page.waitForFunction(() => window.__CPM_G2588 && (window.__CPM_G2588.pronta || window.__CPM_G2588.errore), null, { timeout: 90000 });
const tv = Date.now(); await page.waitForFunction(() => window.__CPM_G2588_DBG.U.every(u => u.av.userData.testa470 && u.av.userData.testa470.mod), null, { timeout: +(process.env.CPM_VOLTI || 90000), polling: 1000 }).catch(() => {});/* i volti si cuociono in sottofondo, uno alla volta */
console.log('volti', Date.now() - tv, 'ms', JSON.stringify(await page.evaluate(() => window.__CPM_G2588_DBG.U.map(u => [u.o.i, !!u.av.userData.testa470, !!(u.av.userData.testa470 && u.av.userData.testa470.mod)]))));
const foto = async n => page.screenshot({ path: `${OUT}${tipo}${liv}${process.env.CPM_VR ? 'v' + process.env.CPM_VR : ''}-${n}.jpg`, type: 'jpeg', quality: 82 });
for (const t of ts.split(',')) {
  await page.evaluate(t => { if (t > 9) window.__CPM_SCEGLI2588 = 'compagni'; window.__CPM_FERMA2588 = t; }, +t);
  await page.waitForFunction(t => window.__CPM_G2588.tScena >= t - 0.03 || (t > 9 && window.__CPM_G2588.fine), +t, { timeout: 60000 }).catch(() => {}); await sleep(1600); await foto(t);
  if (process.env.CPM_MANI && +t !== 0.01) for (const i of (process.env.CPM_MANI).split(',')) for (const lato of [0, 1, 2]) {
    await page.evaluate(([i, lato]) => { const D = window.__CPM_G2588_DBG, u = D.U.find(q => q.o.i === i), T = THREE, p = u.B.hand_r.getWorldPosition(new T.Vector3()), a = u.av.rotation.y + [0, 1.5, -1.3][lato]; const c = D.cam.clone(); c.fov = 32; c.updateProjectionMatrix(); c.position.set(p.x + Math.sin(a) * 0.62, p.y + 0.1, p.z + Math.cos(a) * 0.62); c.lookAt(p); if (!D.ren0) D.ren0 = D.renderer.render.bind(D.renderer); D.renderer.render = s => D.ren0(s, c); }, [+i, lato]);
    await sleep(900); await foto(`${t}-mano${i}-${lato}`); await page.evaluate(() => { const D = window.__CPM_G2588_DBG; D.renderer.render = D.ren0; });
  }
}
const R = await page.evaluate(() => { const D = window.__CPM_G2588_DBG, i = D && D.renderer.info; return { G: window.__CPM_G2588, chiamate: i && i.render.calls, tri: i && i.render.triangles, geo: i && i.memory.geometries, tex: i && i.memory.textures }; });
if (process.env.CPM_CORPO) console.log(await page.evaluate(() => { const D = window.__CPM_G2588_DBG, o = []; for (const u of [D.U[0], D.S.pres]) { const L = []; u.av.traverse(m => { if (m.isMesh) L.push(m.name + (m.visible ? '' : '(nascosta)') + ':' + [].concat(m.material).length + ':' + m.geometry.attributes.position.count); }); o.push(u.o.nome + ' ' + L.join(' ')); } let n = 0; D.scene.traverseVisible(m => { if (m.isMesh && !m.isSkinnedMesh) n++; }); const F = []; D.scene.traverseVisible(m => { if (m.isMesh && !m.isSkinnedMesh) F.push(m.geometry.type + (m.name || '') + m.geometry.attributes.position.count + (m.parent && m.parent.name || '')); }); o.push(F.join(' ')); return o.join('\n') + '\nfermi ' + n; }));
console.log(tipo + liv, JSON.stringify(R), pe.length ? 'ERR ' + pe.join(' | ') : ''); await b.close(); srv.close();
