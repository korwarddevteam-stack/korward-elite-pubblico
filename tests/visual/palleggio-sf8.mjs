#!/usr/bin/env node
/* [scene fuori partita · pezzo SF8, Antonio 16/12 «compenetrazioni … migliora tutto cio' che e' migliorabile»] GUARDIANO: IL PALLONE DEL PALLEGGIO
   NON ATTRAVERSA LE GAMBE (spot e scuola calcio, ImpegnoStage863, corpi accesi, 412x915).
   A ogni fotogramma disegnato (12 s dopo 8 s di apertura) misura la distanza fra il centro del pallone (raggio 0,11) e i tratti della gamba
   dell'eroe (coscia 0,075, polpaccio 0,05) e del bacino: compenetrazione = oltre 2 cm dentro.
   VERDE: nessun fotogramma compenetrato, almeno 100 fotogrammi misurati e 10 tocchi, nessun errore. ROSSO (window.__CPM_NO_GSF8 = palleggio di prima,
   11% dei fotogrammi, fino a 8,8 cm nella coscia) deve fallire. Foto out/palleggio-sf8/. CPM_SOLO=verde|rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/palleggio-sf8/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const SOLO = process.env.CPM_SOLO || '';
const CLUB = { id: 'provap', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const srv = await startServer(); const b = await launchBrowser();
async function misura(rosso, TIPO) { const FL = rosso ? { __CPM_NO_GSF8: 1 } : {}; const errori = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message || e).slice(0, 160)));
await page.addInitScript(f => Object.assign(window, f), FL);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
await page.evaluate(([c, t]) => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__S = s;
    try { const W = window.__PW || (window.__PW = { n: 0, pen: 0, max: 0, chi: {} }); let ball = null, sk = null; s.traverse(o => { if (o.isMesh && o.geometry.type === 'SphereGeometry' && Math.abs(o.geometry.parameters.radius - 0.11) < 1e-3) ball = o;
        if (!sk && o.isSkinnedMesh && o.visible) { let r = o; while (r.parent && r.parent.type !== 'Scene') r = r.parent; if (r.userData.chi240 && r.userData.chi240.ruolo !== 'bambino' && (r.userData.chi240.tipo === 'eroe' || r.userData.chi240.ruolo === 'eroe')) sk = o.skeleton; } });
      if (ball && sk) { const B = {}; sk.bones.forEach(x => B[x.name] = x); const P = n => B[n].getWorldPosition(new THREE.Vector3()); const c = ball.getWorldPosition(new THREE.Vector3());
        const seg = (a, b, r) => { const A = P(a), Bb = P(b), ab = Bb.clone().sub(A); const t = Math.max(0, Math.min(1, c.clone().sub(A).dot(ab) / ab.lengthSq())); return A.add(ab.multiplyScalar(t)).distanceTo(c) - r - 0.11; };
        let worst = 9, chi = ''; for (const [a, bb, r] of [['thigh_l', 'calf_l', 0.075], ['thigh_r', 'calf_r', 0.075], ['calf_l', 'foot_l', 0.05], ['calf_r', 'foot_r', 0.05], ['pelvis', 'spine_02', 0.13]]) { const d = seg(a, bb, r); if (d < worst) { worst = d; chi = a; } }
        W.n++; if (worst < -0.02) { W.pen++; W.chi[chi] = (W.chi[chi] || 0) + 1; } W.max = Math.min(W.max, +worst.toFixed(3)); } } catch (e) { window.__PWE = String(e); }
    return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
  document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;overflow:hidden'; document.body.appendChild(el);
  ReactDOM.createRoot(el).render(React.createElement(ImpegnoStage863, { tipo: t, club: c, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 })); }, [CLUB, TIPO]);
await sleep(8000); await page.evaluate(() => { window.__PW = null; });
  /* [giro 2220] a fotogrammi e a tocchi, non a secondi: su una macchina lenta 12 s davano 68 fotogrammi e 6 tocchi («non giudicato») */
  await sleep(12000); await page.waitForFunction(() => window.__PW && window.__PW.n >= 100 && window.__CPM_IMP863 && window.__CPM_IMP863.palla && window.__CPM_IMP863.palla.tocchi >= 10, null, { timeout: 50000, polling: 500 }).catch(() => {});
  const [W, E, P] = await page.evaluate(() => [window.__PW, window.__PWE, window.__CPM_IMP863 && window.__CPM_IMP863.palla]);
  await page.screenshot({ path: OUT + `${rosso ? 'rosso' : 'verde'}-${TIPO}.jpg`, type: 'jpeg', quality: 85 }); await ctx.close(); return { W, E, P, errori }; }
let ok = true;
for (const rosso of [false, true]) { if (SOLO === (rosso ? 'verde' : 'rosso')) continue; const msg = [], dati = {};
  for (const tipo of ['spot', 'scuola']) { const x = await misura(rosso, tipo); dati[tipo] = { ...(x.W || {}), tocchi: x.P && x.P.tocchi };
    if (!x.W || x.W.n < 100 || !(x.P && x.P.tocchi >= 10)) msg.push(`${tipo}: palleggio non misurato (non giudicato) ${JSON.stringify(dati[tipo])} ${x.E || ''}`);
    else if (x.W.pen > 0) msg.push(`${tipo}: pallone dentro la gamba in ${x.W.pen}/${x.W.n} fotogrammi (fino a ${(-x.W.max * 100).toFixed(1)} cm)`);
    if (x.errori.length) msg.push(`${tipo}: errori di pagina ${x.errori[0]}`); }
  console.log(rosso ? 'rosso' : 'verde', JSON.stringify(dati), msg.length ? (rosso ? 'ROSSO (atteso): ' : 'ROSSO: ') + msg.join('; ') : (rosso ? 'VERDE (NON atteso)' : 'VERDE'));
  if (rosso ? !msg.some(m => /dentro la gamba/.test(m)) : msg.length) ok = false; }/* il rosso deve cadere per il pallone nella gamba, non per una misura mancata */
await b.close(); srv.close(); console.log(ok ? 'ESITO: VERDE' : 'ESITO: ROSSO'); process.exit(ok ? 0 : 1);
