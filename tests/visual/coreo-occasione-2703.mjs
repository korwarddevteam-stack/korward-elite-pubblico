#!/usr/bin/env node
/* [giro 2703 · PO-2930] GUARDIANO: ogni partita ha la sua coreografia, e quelle che si muovono lo fanno davanti alla telecamera.
   1) la scelta (funzione vera del gioco, 60 partite per occasione): solo disegni della rosa di quell'occasione, mai lo stesso due partite di fila, almeno 6 diversi;
      l'ultima giornata si riconosce dal calendario. 2) dall'ingresso vero (percorso del salvataggio): quadro che si svela e telone che scende partono quando la
      curva e' in quadro (il punto della curva proiettato sullo schermo) e finiscono; la sciarpata non abbassa la gente.
   Rosso: CPM_ROSSO=1 (__CPM_NO_G2703) deve fallire. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = E.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const ATTESE = { finale: 'coppa', derby: 'corona', ultima: 'cuore', europea: 'stemma', nazionale: 'bandieroni', big: 'sigla', normale: 'pali' }, VIETATE = { normale: ['coppa', 'corona', 'srotola'], big: ['coppa', 'corona'], derby: ['coppa'], ultima: ['coppa', 'corona'] };
const base = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
async function giro(tipo, coreo) {
  const sv = JSON.parse(JSON.stringify(base)), pl = sv.player, w = pl.week | 0, fin = tipo === 'finale';
  pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: fin ? 4 : 2 });
  pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: true, played: false, type: 'cup', cupRound: fin ? 4 : 2, cupRoundName: fin ? 'Finale' : 'Quarti di Finale' }].concat(pl.calendar);
  const ctx = await b.newContext({ viewport: { width: 375, height: 667 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p); const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) err.push(m.text().slice(0, 300)); });
  await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_GLB = false; window.__CPM_TOD = 'night'; if (o.rosso) window.__CPM_NO_G2703 = 1; if (o.tipo !== 'finale') window.__CPM_TIPO206 = o.tipo; window.__CPM_FORZA244 = o.coreo; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, tipo, coreo, rosso: ROSSO });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1000);
  const scelta = tipo !== 'derby' ? null : await p.evaluate(() => { const S = window.__CPM_SCEGLI244, R = {}, f = window.__CPM_FORZA244; delete window.__CPM_FORZA244;
    for (const t of ['finale', 'derby', 'ultima', 'europea', 'nazionale', 'big', 'normale']) { const v = []; for (let i = 0; i < 60; i++) v.push(S('prova|' + t + '|' + i, 'guardiano-' + t, t).id); R[t] = { v: [...new Set(v)], fila: v.filter((x, i) => i && x === v[i - 1]).length }; }
    window.__CPM_FORZA244 = f; let u = null; if (typeof window.__CPM_ULTIMA2703 === 'function') { const U = window.__CPM_ULTIMA2703, C = n => Array.from({ length: n }, (_, i) => ({ week: i + 1, played: i < n - 1 })); u = [U({ week: 38, calendar: C(38) }, 'career'), U({ week: 30, calendar: C(38).map((m, i) => ({ ...m, played: i < 29 })) }, 'career'), U({ week: 38, calendar: C(38) }, 'cup')]; }
    return { R, u }; });
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_WALK245 = []; }); await p.evaluate(() => window.__CPM_CAREER.playMatch());
  const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  for (let k = 0; k < 70 && (await ph()) !== 'walkout'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(500); }
  const V = []; const t0 = Date.now(); while (Date.now() - t0 < 200000 && (await ph()) === 'walkout') { const r = await p.evaluate(() => { const T = window.__CPM3D, K = window.__CPM_WALK245 || []; if (!T || !K.length) return null; let m = null; T.scene.traverse(o => { if (o.userData && o.userData.coreo206 === 'casa' && o.isMesh) m = o; }); if (!m) return null;
      T.camera.updateMatrixWorld(true); let c = null; if (m.isInstancedMesh) { const a = m.instanceMatrix.array; let x = 0, y = 0, z = 0; for (let i = 0; i < m.count; i++) { x += a[i * 16 + 12]; y += a[i * 16 + 13]; z += a[i * 16 + 14]; } c = m.position.clone().set(x / m.count, y / m.count, z / m.count); } else { const u = m.material.uniforms && m.material.uniforms.uS && m.material.uniforms.uS.value; c = u ? m.position.clone().set((u.x + u.z) / 2, (u.y + u.w) / 2, 0) : m.position.clone(); }
      m.parent.localToWorld(c); c.project(T.camera); return { s: K[K.length - 1].s, id: m.userData.coreo244, vis: m.visible, op: m.material.opacity, off: m.material.map ? m.material.map.offset.x : null, dentro: c.z < 1 && Math.abs(c.x) < 1 && Math.abs(c.y) < 1, n: m.isInstancedMesh ? m.count : 0 }; }).catch(() => null); if (r) V.push(r); await sleep(120); }
  const E2 = await p.evaluate(() => [window.__CPM_ING206ERR || null, window.__CPM_T1732ERR || null]).catch(() => []); await ctx.close();
  return { V, err: err.concat(E2.filter(Boolean)), scelta }; }
for (const [tipo, coreo] of [['derby', 'srotola'], ['finale', 'svela'], ['big', 'sciarpata']]) { const r = await giro(tipo, coreo), U = r.V.filter(x => x.vis && x.op > 0.9); if (r.err.length) guai.push(`${tipo}: ${r.err.slice(0, 2).join(' · ')}`);
  if (r.scelta) { for (const t in ATTESE) { const S = r.scelta.R[t]; console.log(t, S.v.join(' ')); if (!S.v.includes(ATTESE[t])) guai.push(`${t}: mai «${ATTESE[t]}» in 60 partite`); if (S.v.length < 6) guai.push(`${t}: solo ${S.v.length} disegni`); if (S.fila) guai.push(`${t}: ${S.fila} volte la stessa di fila`); for (const v of VIETATE[t] || []) if (S.v.includes(v)) guai.push(`${t}: «${v}» fuori posto`); }
    if (JSON.stringify(r.scelta.u) !== '[true,false,false]') guai.push(`ultima giornata non riconosciuta ${JSON.stringify(r.scelta.u)}`); }
  if (!U.length || U[0].id !== coreo) { guai.push(`${tipo}: «${coreo}» non accesa (${U.length ? U[0].id : 'niente'})`); continue; }
  if (coreo === 'sciarpata') { const o = U.map(x => x.off), n = new Set(o.map(v => v.toFixed(2))).size; console.log('sciarpata', U[0].n, 'sciarpe, fasi', n); if (U[0].n < 600) guai.push(`sciarpata con ${U[0].n} sciarpe`); if (n < 4) guai.push('sciarpata ferma'); continue; }
  const primo = U.find(x => x.off > 0.03), fine = U.find(x => x.off > 0.95), vista = U.find(x => x.dentro); console.log(coreo, 'in quadro a', vista && vista.s, 'parte a', primo && primo.s, 'intera a', fine && fine.s);
  if (!primo || !fine) guai.push(`${coreo}: non arriva in fondo`); else { if (!vista || primo.s < vista.s - 0.3) guai.push(`${coreo}: parte a ${primo.s} s, la curva e' in quadro solo a ${vista && vista.s}`); const visti = U.filter(x => x.s >= fine.s && x.dentro); if (!visti.length) guai.push(`${coreo}: intera non si vede mai`); } }
await b.close(); srv.close(); console.log(guai.length ? 'ROSSO:\n - ' + guai.join('\n - ') : 'coreo-occasione-2703: VERDE'); process.exit(guai.length ? 1 : 0);
