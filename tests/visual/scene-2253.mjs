#!/usr/bin/env node
/* [giro 2253 · PO-2480] GUARDIANO «le scene dell'eroe si spalmano sui 90 minuti». Uso: node scene-2253.mjs [--rosso]
   Test critico: in 4 partite di campionato su 5 l'eroe restava 40-49 minuti senza una scena. Misurato su 8 partite (save-1540 e
   save-190-s12, autoplay seedato a 2x): 5 su 8 con un vuoto di 30' o piu' (fino a 47'), media 5,5 scene. Causa: dopo un'occasione l'eroe
   non tiene piu' palla oltre la trequarti per mezz'ora (squadra schiacciata). Rimedio in src/14 (`_vuoto2253`): dopo 20' senza occasione
   per l'eroe la ricezione lo cerca di piu' (+8, +18 dopo 27') e l'occasione nasce gia' dalla trequarti (soglia 56, poi 50); il passo fra
   due occasioni sale di 3'. Dopo: 1 su 8 sopra i 30', vuoto massimo medio 31,5' -> 25,3', media 5,75 scene (tetto 7 rispettato).
   Qui: tre partite di save-1540 (semi 31, 32, 41: col motore di prima tutte e tre sopra 30'). VERDE = al massimo una sopra 30' e nessuna
   oltre 7 scene. ROSSO (__CPM_NO_G2253) = almeno due sopra 30'. «Non giudicato» (partita non finita, nessuna scena) = rosso. ~11 min. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.argv.includes('--rosso'); const SEMI = [31, 32, 41];
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const vuoto = (m) => { const p = [0, ...m.filter(x => x <= 90), 90]; let g = 0; for (let i = 1; i < p.length; i++) g = Math.max(g, p[i] - p[i - 1]); return g; };
const esiti = []; let cieco = '';
for (const sd of SEMI) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 120)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G2253 = 1; window.__CPM_NO_G2822 = 1; /* giro 2822: col minuto della scena difensiva che cambia, il vecchio difetto si vedeva meno: il rosso torna tutto com'era */ } localStorage.setItem('cpm-match-speed', '2'); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [sv, ROSSO]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => {});
  await page.evaluate((s) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 150 }), sd);
  const t0 = Date.now(); let ph = '', prev = ''; const mins = [];
  while (Date.now() - t0 < 480000) { const r = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), window.__CPM_CLOCK && window.__CPM_CLOCK()]); ph = r[0];
    if (ph && ph.startsWith('hl_') && !(prev || '').startsWith('hl_')) mins.push(r[1]); prev = ph; if (ph === 'ended' || ph === 'ceremony') break; await sleep(250); }
  const fin = ph === 'ended' || ph === 'ceremony';
  console.log(`seme ${sd}: scene ai minuti ${mins.join(',') || '-'} · vuoto massimo ${vuoto(mins)}' · ${fin ? 'partita finita' : 'NON finita (' + ph + ')'}${errs.length ? ' · errori ' + errs[0] : ''}`);
  if (!fin || !mins.length) cieco = cieco || `seme ${sd}: ${fin ? 'nessuna scena' : 'partita non finita'}`;
  if (errs.length) cieco = cieco || `seme ${sd}: errore di pagina ${errs[0]}`;
  esiti.push({ sd, mins, g: vuoto(mins) }); await ctx.close();
}
await b.close(); srv.close();
const sopra = esiti.filter(e => e.g >= 30).length, troppe = esiti.filter(e => e.mins.length > 7).length;
const media = (esiti.reduce((a, e) => a + e.mins.length, 0) / esiti.length).toFixed(2);
const motivo = cieco ? 'non giudicato: ' + cieco : `${sopra} partite su ${esiti.length} con un vuoto di 30' o piu', ${troppe} oltre 7 scene, media ${media} scene`;
if (ROSSO) { const cade = !cieco && sopra >= 2; console.log(`scene-2253 ROSSO ${cade ? 'CADE (atteso)' : 'NON CADE'}: ${motivo}`); process.exit(cade ? 0 : 1); }
const ok = !cieco && sopra <= 1 && !troppe; console.log(`scene-2253 ${ok ? 'VERDE' : 'ROSSO'}: ${motivo}`); process.exit(ok ? 0 : 1);
