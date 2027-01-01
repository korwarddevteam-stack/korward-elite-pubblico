#!/usr/bin/env node
/* [giro 4070 · Antonio 01/01 «Crea anche altre nuove coreografie. Stupiscimi.»] GUARDIANO delle tre coreografie nuove.
   1) la scelta (funzione vera del gioco, 60 partite): «stelle» solo di notte, «cartone» e «stelle» mai sui telefoni lenti, «dedica» mai a caso;
      di notte nelle gare di cartello escono sia «cartone» sia «stelle».
   2) la storia (storia4070): traguardo di 50 gol appena passato = dedica col numero; fuori casa o fuori dalla carriera niente.
   3) dall'ingresso vero: il cartone gira i fotogrammi (offset che cresce) quando la curva e' in quadro, le stelle hanno luci accese nel disegno,
      la dedica scrive il cognome dell'eroe nella lingua del club. Nessun errore di shader.
   Rosso: CPM_ROSSO=1 (__CPM_NO_G4070) deve fallire. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = E.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const base = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
async function giro(coreo, logica) {
  const sv = JSON.parse(JSON.stringify(base)), pl = sv.player, w = pl.week | 0; pl.name = 'Marco Ferrante';
  pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: 2 });
  pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: true, played: false, type: 'cup', cupRound: 2, cupRoundName: 'Quarti di Finale' }].concat(pl.calendar);
  const ctx = await b.newContext({ viewport: { width: 375, height: 667 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p); const err = [];
  p.on('pageerror', e => err.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) err.push(m.text().slice(0, 300)); });
  await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_GLB = false; window.__CPM_TOD = 'night'; window.__CPM_TIPO206 = 'big'; if (o.rosso) window.__CPM_NO_G4070 = 1; window.__CPM_FORZA244 = o.coreo; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, coreo, rosso: ROSSO });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1000);
  const L = !logica ? null : await p.evaluate(() => { const S = window.__CPM_SCEGLI244, f = window.__CPM_FORZA244; delete window.__CPM_FORZA244; const R = {};
    for (const [k, o] of [['giorno', { notte: false }], ['notte', { notte: true }], ['lieve', { notte: true, lieve: true }]]) { const v = []; for (const t of ['big', 'derby', 'normale', 'finale']) for (let i = 0; i < 60; i++) v.push(S('p4070|' + k + t + i, 'g4070-' + k + t, t, o).id); R[k] = [...new Set(v)]; }
    window.__CPM_FORZA244 = f; const st = typeof storia4070 === 'function' ? storia4070 : null;
    const s = st ? [st({ totalGoals: 101, matchHistory: [{ goals: 2 }] }, 'career', true), st({ totalGoals: 103, matchHistory: [{ goals: 2 }] }, 'career', true), st({ totalGoals: 101, matchHistory: [{ goals: 2 }] }, 'career', false), st({ totalGoals: 101, matchHistory: [{ goals: 2 }] }, 'cup', true)] : null;
    return { R, s }; });
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_WALK245 = []; }); await p.evaluate(() => window.__CPM_CAREER.playMatch());
  const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  for (let k = 0; k < 70 && (await ph()) !== 'walkout'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(500); }
  const V = []; const t0 = Date.now(); while (Date.now() - t0 < 200000 && (await ph()) === 'walkout') { const r = await p.evaluate(() => { const T = window.__CPM3D, K = window.__CPM_WALK245 || []; if (!T || !K.length) return null; let m = null; T.scene.traverse(o => { if (o.userData && o.userData.coreo206 === 'casa') m = o; }); if (!m) return null;
      return { s: K[K.length - 1].s, id: m.userData.coreo244, vis: m.visible, op: m.material.opacity, off: m.material.map ? m.material.map.offset.x : null, uA: m.material.uniforms && m.material.uniforms.uA ? m.material.uniforms.uA.value : null }; }).catch(() => null); if (r) V.push(r); await sleep(150); }
  const X = await p.evaluate(() => [window.__CPM_G4070 || null, window.__CPM_ING206ERR || null, window.__CPM_T1732ERR || null, window.__CPM_COREO244 || null]).catch(() => []); await ctx.close();
  return { V, err: err.concat([X[1], X[2]].filter(Boolean)), L, g: X[0], c: X[3] }; }
for (const coreo of ['cartone', 'stelle', 'dedica']) { const r = await giro(coreo, coreo === 'cartone'); if (r.err.length) guai.push(`${coreo}: ${r.err.slice(0, 2).join(' · ')}`);
  if (r.L) { const R = r.L.R; console.log('giorno', R.giorno.join(' ')); console.log('notte', R.notte.join(' ')); console.log('lieve', R.lieve.join(' ')); console.log('storia', JSON.stringify(r.L.s));
    if (R.giorno.includes('stelle')) guai.push('stelle di giorno'); if (!R.notte.includes('stelle')) guai.push('stelle mai di notte'); if (!R.notte.includes('cartone') && !R.giorno.includes('cartone')) guai.push('cartone mai scelto');
    if (R.lieve.some(x => x === 'cartone' || x === 'stelle')) guai.push('coreografie care sui telefoni lenti'); if ([...R.giorno, ...R.notte, ...R.lieve].includes('dedica')) guai.push('dedica pescata a caso');
    if (JSON.stringify(r.L.s) !== '[{"k":"gol","n":100},null,null,null]') guai.push(`storia sbagliata ${JSON.stringify(r.L.s)}`); }
  const U = r.V.filter(x => x.vis && x.op > 0.9); console.log(coreo, 'campioni', r.V.length, 'accesa', U.length, JSON.stringify(r.g));
  if (!U.length || U[0].id !== coreo) { guai.push(`${coreo}: non accesa (${U.length ? U[0].id : 'niente'})`); continue; }
  if (coreo === 'cartone') { const mx = Math.max(...U.map(x => x.off || 0)); console.log('cartone fotogrammi passati', mx.toFixed(1)); if (mx < 4) guai.push(`cartone fermo (${mx.toFixed(1)} fotogrammi)`); }
  if (coreo === 'stelle') { const st = r.g && r.g.stelle; if (!st || st[0] < 200 || st[1] < 30) guai.push(`stelle poche ${JSON.stringify(st)}`); if (!U.some(x => x.uA > 0.9)) guai.push('stelle mai accese'); }
  if (coreo === 'dedica') { const d = r.g && r.g.dedica; if (!d || !/FERRANTE/.test(d[1] || '')) guai.push(`dedica senza cognome ${JSON.stringify(d)}`); const mx = Math.max(...U.map(x => x.off || 0)); if (mx < 1.5) guai.push('dedica ferma'); } }
await b.close(); srv.close(); console.log(guai.length ? 'ROSSO:\n - ' + guai.join('\n - ') : 'coreo-nuove-4070: VERDE'); process.exit(guai.length ? 1 : 0);
