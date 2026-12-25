#!/usr/bin/env node
/* [giro 2673 · PO-2900] GUARDIANO: NESSUNA TESTA NEL TETTO. In tre stadi (inglese, moderno, provincia) si guarda un tifoso su cinque da 5 u davanti a
   lui: un raggio verso la testa non deve fermarsi contro la falda della copertura («falda2293») se il petto si vede. VERDE: zero teste tagliate, e i
   posti lasciati vuoti restano sotto il 5% della folla. CPM_ROSSO=1 gira con __CPM_NO_G2673 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const stadio = async ([tpl, cap]) => {
  const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p); p.on('pageerror', e => guai.push(tpl + ' errore: ' + String(e.message).slice(0, 160)));
  await p.addInitScript(([t, c, r]) => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G2673 = 1; window.__CPM_STADIUM_TPL_FORCE = t; window.__CPM_STADIUM_CAP_FORCE = c; window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.88, awayFill: 0.8, intensity: 0.8, capacity: c, attendance: c * 0.88 | 0, seed: 7, meteo23: '' }; }, [tpl, cap, R]);
  await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Tetto2673' }); await p.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await p.waitForFunction(() => window.__CPM_FOLLA499_RES && window.__CPM_FOLLA499_RES.mesh.parent, null, { timeout: 60000 }); await sleep(800);
  const r = await p.evaluate(() => {
    const F = window.__CPM_FOLLA499_RES; let t = F.mesh; while (t.parent) t = t.parent; t.updateMatrixWorld(true); const tetti = []; t.traverse(o => { if (o.name === 'falda2293') tetti.push(o); });
    const rc = new THREE.Raycaster(); let n = 0, k = 0, tagliate = 0, es = null;
    F.mesh.traverse(o => { if (o.name !== 'folla129') return; const M = o.instanceMatrix.array; for (let i = 0; i < o.count; i++) { if (k++ % 5) continue; n++; const x = M[i * 16 + 12], y = M[i * 16 + 13], z = M[i * 16 + 14], l = Math.hypot(x, z), c = new THREE.Vector3(x - x / l * 5, y + 1.3, z - z / l * 5);
      const colpo = h => { const d = new THREE.Vector3(x, y + h, z).sub(c), L = d.length(); rc.set(c, d.normalize()); rc.far = L; for (const m of tetti) { const q = []; THREE.Mesh.prototype.raycast.call(m, rc, q); if (q.length) return true; } return false; };
      if (colpo(1.62)) { tagliate++; es = es || [x, y, z].map(v => +v.toFixed(1)); } } });
    return { n, tetti: tetti.length, tagliate, es, tolti: F.info.tolti2673, folla: F.info.n };
  });
  await p.close(); console.log(tpl, JSON.stringify(r));
  if (tpl !== 'provincia' && !r.tetti) guai.push(tpl + ': nessuna copertura trovata, non giudicato'); if (r.n < 100) guai.push(tpl + ': troppo pochi tifosi guardati');
  if (r.tagliate) guai.push(`${tpl}: ${r.tagliate} teste nel tetto (es. ${r.es})`); if (r.tolti > 0.05 * r.folla) guai.push(`${tpl}: troppi posti vuoti (${r.tolti})`);
};
await Promise.all([stadio(['inglese', 30000]), stadio(['moderno_it', 50000])]); await stadio(['provincia', 9000]);
await b.close(); srv.close(); console.log(guai.length ? `ROSSO ${R ? '(braccio rosso)' : ''}\n- ` + guai.join('\n- ') : 'VERDE tetto-teste-2673'); process.exit(guai.length ? 1 : 0);
