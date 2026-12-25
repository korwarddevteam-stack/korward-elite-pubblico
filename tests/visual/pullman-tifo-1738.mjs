#!/usr/bin/env node
/* [giro 1738 · PO-1965] GUARDIANO: IL TIFO ALL'ARRIVO DEL PULLMAN. Bandiere e sciarpe di chi ospita e dei nostri venuti in trasferta, fumogeni delle due
   parti, bandiere di stoffa sui pali: ci sono in casa altrui e in campo neutro, e nessuna stoffa perde il suo shader (la passata antisfarfallio del giro
   1241 copiava il materiale: bandiere sparite e un riquadro in mezzo alla strada). CPM_ROSSO=1 gira con __CPM_NO_G1738 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const p = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(p);
p.on('pageerror', e => guai.push('errore di pagina: ' + e.message.slice(0, 160)));
await p.addInitScript(r => { localStorage.setItem('cpm-intro-seen', '1'); if (r) window.__CPM_NO_G1738 = 1;
  const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; THREE.WebGLRenderer = function (x) { const r = new O(x), g = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene) window.__S1738 = s; return g(s, c); }; return r; }; THREE.WebGLRenderer.prototype = O.prototype; }, 1); }, R);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await p.waitForFunction(() => typeof window.__CPM_APRI1020 === 'function', null, { timeout: 90000 });
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, OPP = { id: 'mer', n: 'FC Merseyside', a: 'MER', c: '#8e1f33', c2: '#f0b33a', lg: 'Premier Division', p: 88 };
for (const [nome, props, bmin, smin] of [['trasferta', {}, 28, 35], ['neutro', { neutro: true }, 20, 25]]) {
  await p.evaluate(x => { window.__CPM_G1020 = null; window.__CPM_G1738 = null; window.__CPM_FERMA1020 = 3; window.__CPM_APRI1020(x); }, { club: CLUB, opp: OPP, stadio: 'Stadio Prova', ...props });
  await p.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.tScena >= 2.99, null, { timeout: 90000 }).catch(() => guai.push(nome + ': la scena non arriva a 3 s')); await sleep(1500);
  const r = await p.evaluate(() => { const o = { W: window.__CPM_G1738, err: window.__CPM_G1738ERR || null, z: (window.__CPM_Z1241 || {}).pullman || null, mesh: 0, rotti: 0, spenti: 0, fumo: null };
    window.__S1738.traverse(m => { if (/^(bandiere1737|sciarpe1737)/.test(m.name || '')) { o.mesh++; if (!/stoffe(1730|2538)/.test(String(m.material.customProgramCacheKey && m.material.customProgramCacheKey()))) o.rotti++; if (!m.visible) o.spenti++; } if (m.name === 'fumo1733') o.fumo = [m.visible, m.material.uniforms.uA.value.x]; }); return o; });
  console.log(nome, JSON.stringify(r)); if (r.err) guai.push(nome + ': ' + r.err);
  if (!r.W || !r.mesh) { guai.push(nome + ': nessuna stoffa'); continue; }
  if (r.W.bandiere < bmin || r.W.sciarpe < smin) guai.push(`${nome}: poche stoffe (${r.W.bandiere} bandiere, ${r.W.sciarpe} sciarpe)`);
  if (!r.z) guai.push(nome + ': la passata del giro 1241 non e\' partita, stoffe non giudicate'); if (r.rotti || r.spenti) guai.push(`${nome}: ${r.rotti} stoffe senza shader, ${r.spenti} spente`);
  if (!r.fumo || !r.fumo[0] || !(r.fumo[1] > 0.98)) guai.push(nome + ': i fumogeni non sono accesi');
}
await b.close(); srv.close(); console.log(`\npullman-tifo-1738${R ? ' (braccio ROSSO)' : ''}: ${guai.length ? 'ROSSO\n - ' + guai.join('\n - ') : 'VERDE'}`); process.exit(guai.length ? 1 : 0);
