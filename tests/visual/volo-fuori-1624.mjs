#!/usr/bin/env node
/* GUARDIANO giro 1624 (PO-1851) — UN TIRO SBAGLIATO VOLA COME UN PALLONE.
   Antonio 23/12: «i tiri sbagliati li vedo sempre un po' irreali e sbilenchi». Cinque conclusioni fuori forzate, corpi accesi, orologio della pagina a
   passi fissi (66 ms): si legge il pallone vero (mesh, registro __CPM_GK229) fotogramma per fotogramma.
   VERDE: 1) oltre la linea il pallone tiene almeno il 75% della velocita' del volo; 2) non precipita: la velocita' verticale non cala mai di oltre
   3 u/s in un fotogramma (la gravita' ne toglie 0,7) finche' vola; 3) il «rasoterra» resta sotto 0,7 u; 4) dopo il tocco del difensore non accelera
   (al massimo 1,2 volte prima del tocco); 5) il tiro alto passa il muretto e arriva sui gradoni (x > 53). Alla fine il pallone sta entro x 52.
   ROSSO (__CPM_NO_G1624): almeno 4 delle 5 misure devono fallire. Una scena non giudicabile e' rossa. ~3 min.
   [giro 3305] Terzo braccio (__CPM_NO_G3305), solo il colpo di testa alto: il pallone che sfiora il muretto si ferma a mezz'aria, non arriva sui gradoni.
   CPM_CHROME=… node volo-fuori-1624.mjs   (CPM_SOLO=verde|rosso) */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const SCENE = [
  { gi: 3, ai: 0, alto: 0, chi: 'tiro a giro', cose: ['linea', 'caduta'] },
  { gi: 5, ai: 0, alto: 0, chi: 'rigore rasoterra', cose: ['linea', 'raso'] },
  { gi: 8, ai: 0, alto: 0, chi: 'tiro di potenza deviato', cose: ['caduta', 'tocco'] },
  { gi: 7, ai: 0, alto: 1, chi: 'colpo di testa alto', cose: ['linea', 'caduta', 'tribuna'] },
  { gi: 5, ai: 2, alto: 1, chi: 'rigore alto', cose: ['linea', 'caduta', 'tribuna'] },
];
const SOLO = process.env.CPM_SOLO || '', motivi = [], cattivi = new Set();
const srv = await startServer(), port = srv.address().port;
async function gioca(br, s) {
  const b = await launchBrowser();
  try {
    const { page } = await apriPartita780(b, port, { name: 'Tiri367' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
      await p.clock.install();
      await p.addInitScript(([alto, rosso]) => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_ALTO1165 = alto; if (rosso) window[rosso] = 1; }, [s.alto, br === 'rosso' ? '__CPM_NO_G1624' : br === 'rosso3305' ? '__CPM_NO_G3305' : '']);
    } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), s.gi); await sleep(3500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] si sceglie solo a scena pronta: prima la scelta veniva scartata */
    await page.evaluate(a => { window.__CPM_FROZEN = false; window.__CPM_GK229 = []; window.__CPM_REC229 = 1; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'wide'; window.__CPM_RESOLVE(a); }, s.ai);
    const fr = []; let dopo = 0;
    for (let n = 0; n < 170 && dopo <= 52; n++) {
      await page.clock.runFor(66);
      const L = await page.evaluate(() => { const R = window.__CPM_GK229 || [], L = R[R.length - 1]; return L ? { ck: L.ck, at: L.at, aT: L.aT, x: L.bx, y: L.by, z: L.bz } : null; });
      if (!L) continue; if (L.at && L.aT > 0) dopo ||= 1; if (dopo) { dopo++; if (!fr.length || L.ck > fr[fr.length - 1].ck) fr.push(L); }
    }
    return fr;
  } finally { await b.close().catch(() => {}); }
}
function misura(fr, s) {
  const V = []; for (let i = 1; i < fr.length; i++) { const a = fr[i - 1], b = fr[i], d = b.ck - a.ck; V.push({ ...b, x0: a.x, y0: a.y, vh: Math.hypot(b.x - a.x, b.z - a.z) / d, vx: (b.x - a.x) / d, vy: (b.y - a.y) / d }); }
  const volo = V.filter(v => v.at && v.aT > 0.05 && v.x < 48.4), oltre = V.filter(v => v.x > 48.4), e = {};
  if (volo.length < 3 || oltre.length < 5) return null;/* [giro 4074] tre fotogrammi di volo bastano: col rosso il rigore ne ha solo tre e restava «non giudicato» */
  const fine = volo.slice(-3), vf = fine.reduce((t, v) => t + v.vx, 0) / fine.length;
  if (s.cose.includes('linea')) { const p = oltre[0].x0 < 48.4 && oltre[1] && oltre[0].x < 49.2 ? Math.max(oltre[0].vx, oltre[1].vx) : oltre[0].vx; e.linea = { v: +(p / vf).toFixed(2), ok: p / vf >= 0.75 }; }
  if (s.cose.includes('caduta')) { const T = V.filter(v => v.aT > 0.05 && v.y > 0.6 && v.y0 > 0.6 && v.x < 52.5); let g = 0; for (let i = V.indexOf(T[0]) + 1; i < V.length; i++) if (T.includes(V[i]) && T.includes(V[i - 1]) && V[i - 1].x > 40) g = Math.min(g, V[i].vy - V[i - 1].vy); e.caduta = { v: +g.toFixed(1), ok: g >= -3 }; }
  if (s.cose.includes('raso')) { const h = Math.max(...volo.map(v => v.y)); e.raso = { v: +h.toFixed(2), ok: h <= 0.7 }; }
  if (s.cose.includes('tocco')) { const prima = volo.slice(0, 5).map(v => v.vh).sort((a, b) => a - b)[2], dopo = volo.slice(-5).map(v => v.vh).sort((a, b) => a - b)[2]; e.tocco = { v: +(dopo / prima).toFixed(2), ok: dopo / prima <= 1.2 }; }
  if (s.cose.includes('tribuna')) { const x = Math.max(...V.map(v => v.x)); e.tribuna = { v: x, ok: x > 53 }; }
  e.fine = { v: fr[fr.length - 1].x, ok: fr[fr.length - 1].x <= 52 }; return e;
}
const lavori = SOLO === 'verde' ? [] : [['rosso3305', SCENE[3]], ['rosso3305', SCENE[3]], ['rosso3305', SCENE[3]]];/* [giro 4074] il caso vuole il pallone che sfiora il muretto: capita due volte su tre, quindi tre tentativi, e deve vedersi almeno una volta */ let visto3305 = false; for (const br of ['verde', 'rosso']) if (!SOLO || SOLO === br) for (const s of SCENE) lavori.push([br, s]);
await Promise.all([0, 1].map(async () => { while (lavori.length) {
  const [br, s] = lavori.shift(); if (br === 'rosso3305' && visto3305) continue; const chi = `${br} gi${s.gi} ${s.chi}`; let e = null;
  for (let n = 0; n < 2 && !e; n++) { try { e = misura(await gioca(br, s), s); } catch (x) { console.log(`  [${chi}] errore ${String(x).slice(0, 140)}`); } }
  if (!e) { motivi.push(`${chi}: non giudicato`); continue; }
  console.log(`  [${chi}] ` + Object.entries(e).map(([k, m]) => `${k} ${m.v}${m.ok ? '' : ' ✗'}`).join(' · '));
  for (const [k, m] of Object.entries(e)) if (!m.ok) { if (br === 'rosso') cattivi.add(k); else if (br === 'rosso3305') { if (k === 'tribuna') visto3305 = true; } else motivi.push(`${chi}: ${k} ${m.v}`); }
} }));
cattivi.delete('fine'); if (SOLO !== 'verde' && cattivi.size < 4) motivi.push(`il rosso non riproduce: solo ${[...cattivi].join(', ') || 'niente'}`);
if (SOLO !== 'verde' && !visto3305) motivi.push('il rosso 3305 non riproduce: il pallone arriva sui gradoni');
srv.close(); motivi.forEach(m => console.log('  · ' + m));
console.log(motivi.length ? '❌ volo-fuori-1624 ROSSO' : `✅ volo-fuori-1624 VERDE (verde + rosso: senza la correzione falliscono ${[...cattivi].join(', ')})`); process.exit(motivi.length ? 1 : 0);
