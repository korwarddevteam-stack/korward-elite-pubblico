#!/usr/bin/env node
/* [giro 1632] GUARDIANO DELLA QUALITA' CHE SI ADATTA AL TELEFONO (qualita1632/effetto1632/passo1632, src/11; chiamate in src/12).
   Banco, pagina nuova, automatico armato (__CPM_Q1632_ON), fps dichiarati dalla sonda (__CPM_Q1632_FPS): il banco headless non ha un telefono.
   A  fps 15 dentro un highlight: il livello in attesa scende a 'ridotta', ma la scena in corso resta 'piena' fino alla fine (mai a meta' azione);
      al prossimo highlight (cambia hlSitKey) la scena e' 'ridotta' e effetto1632('caro') e' false; resta scritto un cambio.
   B  fps 60: torna 'piena' in attesa, la scena resta 'ridotta' fino al prossimo highlight, poi 'piena'.
   C  forzatura del banco __CPM_QUAL1632='ridotta' senza automatico: fps 60 per 3 finestre, resta 'ridotta'.
   ROSSO window.__CPM_NO_G1632: qualita1632() sempre 'piena' anche a fps 15 (il guardiano lo deve vedere). CPM_ROSSO1632=1 giudica solo il rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const src12 = fs.readFileSync(new URL('../../src/12-three-match-view.jsx', import.meta.url), 'utf8');
const statico = /passo1632\(performance\.now\(\),_curPh,P\.hlSitKey\)/.test(src12) && /inizio1632\(\)/.test(src12);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function apri(init) {
  const { page } = await apriPartita780(b, port, { name: 'Qua1632' }, { pagina: { viewport: { width: 412, height: 915 } }, prepara: p => p.addInitScript(o => { Object.assign(window, o); }, init) });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); return { page, pe };
}
const st = page => page.evaluate(() => { const Q = window.__CPM_Q1632; return Q ? { liv: Q.liv, scena: Q.scena, fin: Q.fin, fps: Q.fps, cambi: Q.cambi.length, fase: window.__CPM_PHASE(), caro: effetto1632('caro'), q: qualita1632() } : { manca: 1, q: (typeof qualita1632 === 'function') ? qualita1632() : null, caro: (typeof effetto1632 === 'function') ? effetto1632('caro') : null }; });
const forza = async (page, gi) => { await page.evaluate(g => window.__CPM_FORCE_SIT(g, false), gi); await page.waitForFunction(() => { try { return /^hl_/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, null, { timeout: 60000 }).catch(() => {}); };
/* aspetta che il livello in attesa diventi `liv` restando dentro LO STESSO highlight (ne riforza uno se la scena si chiude) */
async function aspettaLiv(page, liv, maxS = 150) { const t0 = Date.now(); let viste = []; while (Date.now() - t0 < maxS * 1000) { const s = await st(page); viste.push(s.scena); if (s.liv === liv) return { ok: true, s, viste }; if (!/^hl_/.test(s.fase)) await forza(page, 50); await sleep(700); } return { ok: false, s: await st(page), viste }; }

async function verde() {
  const { page, pe } = await apri({ __CPM_Q1632_ON: 1 }); const R = {};
  R.inizio = await st(page);
  await forza(page, 50); await page.evaluate(() => { window.__CPM_Q1632_FPS = 15; });
  const a = await aspettaLiv(page, 'ridotta'); R.A_attesa = a.s;
  R.A_meta = a.s.scena; /* nel fotogramma in cui il livello in attesa e' sceso, la scena e' ancora quella di prima */
  await page.evaluate(() => { window.__CPM_Q1632_FPS = 0; });
  await forza(page, 14); await sleep(800); R.A_dopo = await st(page);
  await page.evaluate(() => { window.__CPM_Q1632_FPS = 60; });
  const bb = await aspettaLiv(page, 'piena', 200); R.B_attesa = bb.s;
  await page.evaluate(() => { window.__CPM_Q1632_FPS = 0; });
  await forza(page, 50); await sleep(800); R.B_dopo = await st(page);
  await page.close();
  const c = await apri({ __CPM_QUAL1632: 'ridotta' }); await forza(c.page, 50); await c.page.evaluate(() => { window.__CPM_Q1632_FPS = 60; });
  await sleep(20000); R.C = await st(c.page); await c.page.close();
  R.pe = pe.concat(c.pe);
  const ok = R.inizio.scena === 'piena' && a.ok && R.A_meta === 'piena' && R.A_dopo.scena === 'ridotta' && R.A_dopo.caro === false && R.A_dopo.cambi >= 1
    && bb.ok && R.B_attesa.scena === 'ridotta' && R.B_dopo.scena === 'piena' && R.B_dopo.caro === true && R.C.scena === 'ridotta' && R.C.liv === 'ridotta' && R.pe.length === 0;
  return { ok, R };
}
async function rosso() {
  const { page, pe } = await apri({ __CPM_Q1632_ON: 1, __CPM_NO_G1632: 1 });
  await forza(page, 50); await page.evaluate(() => { window.__CPM_Q1632_FPS = 15; }); await sleep(25000); await forza(page, 14); await sleep(800);
  const s = await st(page); await page.close();
  return { ok: s.q === 'piena' && s.caro === true && pe.length === 0, s };
}
const SOLO_R = process.env.CPM_ROSSO1632 === '1';
const V = SOLO_R ? { ok: true, R: 'saltato' } : await verde(); const Rr = await rosso();
await b.close(); srv.close();
console.log(JSON.stringify({ statico, verde: V, rosso: Rr }));
console.log(`qualita-1632: statico ${statico ? '✅' : '❌'} · verde ${V.ok ? '✅' : '❌'} · rosso ${Rr.ok ? '✅ (sempre piena)' : '❌'}`);
const esito = statico && V.ok && Rr.ok; console.log(esito ? '✅ PASS qualita-1632' : '❌ FAIL qualita-1632'); process.exit(esito ? 0 : 1);
