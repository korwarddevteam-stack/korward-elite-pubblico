#!/usr/bin/env node
/* [giro 1991 · PO-2218, Antonio 24/12 «Occhio c'ha la porta in testa»] GUARDIANO: pali e traversa non si disegnano sopra ai corpi, e la porta lontana resta
   tutta visibile (il motivo per cui erano sempre davanti, 7.8.11: stadio inglese, camera alta). Partita, corpi accesi, scena ferma. Una camera a 1,4 u
   dalla testa dell'eroe con un palo dietro; tre camere alte verso le due porte ([giro 3509] a 22 di quota e 42 di lato, oltre le camere vere, misurate fino a 14,7 e 39,9: la vecchia a 26 e 46 oggi sta DENTRO la tribuna rifatta). Verde: 0 punti di porta sopra ai corpi, stadio che ne copre al massimo l'1%.
   Rosso __CPM_NO_G1991: almeno 40 punti stampati sulla testa. CPM_STADIO=<modello> per gli altri 17. FOTO=<cartella> salva le due foto. */
import fs from 'node:fs';
import { misura1991 } from './misura-1991.mjs';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), TPL = process.env.CPM_STADIO || 'inglese'; let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
async function braccio(rosso) {
  const prepara = p => p.addInitScript(([tpl, r]) => { window.__CPM_STADIUM_TPL_FORCE = tpl; if (r) window.__CPM_NO_G1991 = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); }, [TPL, rosso]);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Porta Prova' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 })); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 });
  await page.evaluate(() => { window.__CPM_AUTOPLAY(false); window.__CPM_FORCE_SIT(0, true); });
  await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); return !!A && A.filter(a => a && a.root).length >= 15 && A.some(a => a && a._isHero && a.root && a.root.visible) && !!window.__CAM; }, null, { timeout: 60000 }); await sleep(3000);
  const R = {}; for (const [k, da] of Object.entries({ testa: 'testa', altaE: [0, 22, 42, 48, 1, 0], altaO: [0, 22, 42, -48, 1, 0], lungo: [-20, 14, 0, 48, 1, 0] })) { R[k] = await page.evaluate(`(${misura1991})(${k === 'testa'},${JSON.stringify(da)})`); }
  if (process.env.FOTO && R.testa) fs.writeFileSync(`${process.env.FOTO}/${rosso ? 'prima' : 'dopo'}.jpg`, Buffer.from(R.testa.f.split(',')[1], 'base64')); await page.context().close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
for (const [n, R] of [['verde', v], ['rosso', r]]) for (const k in R) { const x = R[k]; if (!x || x.tpl !== TPL) { no(`${n} ${k}: non misurato (${x && x.tpl})`); continue; } console.log(`${n} ${k}: porta ${x.A} punti · sopra ai corpi ${x.stampati} · coperti dallo stadio ${x.A2 - x.C}`); if (n === 'verde') { if (x.stampati) no(`porta disegnata sopra ai corpi: ${x.stampati} punti`); if (k !== 'testa' && (x.A < 300 || x.A2 - x.C > x.A * 0.01)) no('la porta lontana non si vede tutta'); } }
if (v.testa && !(v.testa.C - v.testa.B >= 40)) no('non giudicato: nessun corpo davanti alla porta'); if (r.testa && !(r.testa.stampati >= 40)) no('il rosso non e\' rosso');
console.log(`porta-1991: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
