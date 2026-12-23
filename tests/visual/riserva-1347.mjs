/* [giro 1347 · PO-1574, il coordinatore 23/12: «i corpi di riserva nello scambio di maglia, braccia a T e busto bianco: quando i modelli
   completi tardano il giocatore li vede davvero, quindi devono avere una posa e una maglia credibili»]
   GUARDIANO: SCAMBIO DI MAGLIA COI CORPI DI RISERVA. Partita vera (apriPartita780, autoplay fino al gioco, poi __CPM_FINE868(2,1)), corpi
   accesi, 412 x 915, CGTrader rifiutati (come un telefono su cui non arrivano): in campo c'e' il corpo «regular». Durante lo scambio si giudica:
   A  braccia: angolo dell'omero sull'orizzontale di OGNI scheletro visibile, mediana <= -45 gradi (era 1-10: braccia a T);
   B  gesti: l'eroe suona «stretta868» (prima nessun gesto si costruiva sul corpo con la testa «Head»);
   C  pelle: luminanza lineare del colore pelle dei corpi «regular» visibili <= 0,45 (prima tinta quasi bianca letta come lineare: 0,8-0,95).
   CPM_ROSSO=A|B|C accende il rosso di quella parte (__CPM_NO_G1347 / __CPM_NO_G1347B / __CPM_NO_G1347C) e il guardiano deve uscire 1 su
   quella parte. Uscita 0 solo se le tre parti hanno un esito (una parte senza misura = non giudicata = rossa). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO || '';
const FL = { A: '__CPM_NO_G1347', B: '__CPM_NO_G1347B', C: '__CPM_NO_G1347C' };
const flags = {}; if (ROSSO) flags[FL[ROSSO]] = 1;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = p => p.route(/cgtrader-review/, r => r.abort()).then(() => p.addInitScript(F => { Object.assign(window, F); window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_SI868 = 1; window.__CPM_FORZA868 = 1; window.__CPM_CER_HOLD = 1; localStorage.setItem('cpm-match-speed', '2');
  const ag = () => { if (!window.THREE || !THREE.WebGLRenderer || THREE.WebGLRenderer.__q1347) return false; const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = function (s, c) { if (s && s.isScene) window.__S1347 = s; return R(s, c); }; return r; }; N.prototype = O.prototype; for (const k of Object.keys(O)) try { N[k] = O[k]; } catch (_e) {} N.__q1347 = 1; THREE.WebGLRenderer = N; return true; };
  const iv = setInterval(() => { if (ag()) clearInterval(iv); }, 5); }, flags));
let esito = 1;
try {
  const { page } = await apriPartita780(b, port, { skipLoadAll: true, name: 'Maglia868' }, { viewport: { width: 412, height: 915 }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(800);
  await page.evaluate(() => window.__CPM_FINE868(2, 1));
  await page.waitForFunction(() => !!document.querySelector('[data-cpm="maglia868"]'), null, { timeout: 60000 });
  const misura = () => page.evaluate(() => { const S = window.__S1347; if (!S) return null; const ang = [], lum = []; const seen = new Set(); const v = new THREE.Vector3(), w = new THREE.Vector3();
    S.traverse(o => { if (!o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return;
      if (/regularmale/i.test(o.name)) [].concat(o.material).forEach(m => { if (m && m.color && !m.map && m.color.r > m.color.b) lum.push(0.2126 * m.color.r + 0.7152 * m.color.g + 0.0722 * m.color.b); });
      if (!o.skeleton || seen.has(o.skeleton)) return; seen.add(o.skeleton); const B = {}; o.skeleton.bones.forEach(x => B[x.name] = x); if (!B.upperarm_l || !B.lowerarm_l || !B.upperarm_r || !B.lowerarm_r) return;
      for (const s of ['l', 'r']) { B['upperarm_' + s].getWorldPosition(v); B['lowerarm_' + s].getWorldPosition(w); ang.push(Math.atan2(w.y - v.y, Math.hypot(w.x - v.x, w.z - v.z)) * 180 / Math.PI); } });
    const g = window.__CPM_G868 || {}; return { ang, lum, gesti: Object.keys(g.gesti || {}) }; });
  const A = [], L = []; let G = []; const t0 = Date.now();
  while (Date.now() - t0 < 25000 && await page.evaluate(() => !!document.querySelector('[data-cpm="maglia868"]'))) { const m = await misura(); if (m) { A.push(...m.ang); L.push(...m.lum); G = m.gesti; } await sleep(700); }
  const med = x => { if (!x.length) return null; const y = [...x].sort((a, b) => a - b); return y[Math.floor(y.length / 2)]; };
  const mA = med(A), mL = med(L), okB = G.includes('eroe:stretta868');
  const ok = { A: mA != null && mA <= -45, B: okB, C: mL != null && mL <= 0.45 };
  console.log(`A braccia: mediana omero ${mA == null ? 'non misurato' : mA.toFixed(1) + '°'} su ${A.length} campioni → ${ok.A ? 'verde' : 'ROSSO'}`);
  console.log(`B gesti: ${G.join(', ') || 'nessuno'} → ${ok.B ? 'verde' : 'ROSSO'}`);
  console.log(`C pelle: luminanza lineare mediana ${mL == null ? 'non misurata' : mL.toFixed(3)} su ${L.length} → ${ok.C ? 'verde' : 'ROSSO'}`);
  if (ROSSO) { esito = ok[ROSSO] ? 1 : 0; console.log(`braccio rosso ${ROSSO} (${FL[ROSSO]}): ${ok[ROSSO] ? 'NON si e\' acceso: il guardiano non vede' : 'acceso come atteso'}`); }
  else { esito = ok.A && ok.B && ok.C ? 0 : 1; console.log(`braccio verde: ${esito ? 'ROSSO' : 'VERDE'}`); }
} catch (e) { console.log('errore', e.message); esito = 1; }
await b.close(); srv.close(); process.exit(esito);
