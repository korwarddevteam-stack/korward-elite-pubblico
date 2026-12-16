#!/usr/bin/env node
/* [giro 1027 · PO-1216] GUARDIANO prepartita-1027 — `npm run prepartita-1027`. Gioca, non legge il sorgente.
   Decisione PO 15/12 («Non deve essere saltata questa schermata se decido di giocare! Bisogna dare la possibilita' di scegliere»): dopo
   aver giocato con un modo, la partita successiva NON lo applica piu' da sola: «⚽ Gioca» mostra SEMPRE la pre-partita con «Gioca la partita»,
   «Gioca solo i momenti salienti», «Salta formazioni e ingresso» e «Analisi dell'avversario».
   VERDE: 1a partita scelta «intera»; 2a (pagina ricaricata, il modo e' nel salvataggio): fase `matchday` ferma con i 4 tasti, nessun modo
          applicato da solo; si sceglie «salta»; 3a: di nuovo la pre-partita coi 4 tasti.
   ROSSO window.__CPM_NO_G1027=true (dall'avvio): il modo ricordato del giro 903 salta la pre-partita → deve BOCCIARE. «Non giudicato» = rosso.
   Foto 412 px in docs/sviluppo/giro1027/. Uso: node prepartita-1027.mjs (CPM_PARTE=verde|rosso) */
import fs from 'node:fs'; import path from 'node:path';
import { ROOT, sleep } from './lib/harness.mjs';
import { apriCarriera166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1027'); fs.mkdirSync(FOTO, { recursive: true });
const J = x => JSON.stringify(x);

const fase = p => p.evaluate(() => (typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : null)).catch(() => null);
const clic = (p, sel, re) => p.evaluate(([sel, re]) => { const r = re ? new RegExp(re) : null;
  const x = [...document.querySelectorAll(sel || 'button')].filter(b => b.offsetParent).find(b => !r || r.test((b.textContent || '').trim())); if (!x) return false; x.click(); return true; }, [sel, re]).catch(() => false);
const snap = p => p.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { has: 'modoPartita903' in s, modo: s.modoPartita903 }; }).catch(() => null);

async function aHome(page, iniziale) {
  if (!iniziale) {
    await page.reload({ waitUntil: 'load', timeout: 90000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
    try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(600);
    for (let i = 0; i < 12; i++) { const n = await page.evaluate(() => (window.__CPM_CAREER.openingPending() || []).length); if (!n) break; await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(300); }
  }
  await page.evaluate(() => window.__CPM_CAREER.patch({ weekLived: true })); await sleep(800);
}


const TASTI = ['gioca-336', 'solo-243', 'salta-336'];
/* una partita dalla Home: ritorna se la pre-partita e' comparsa (e resta ferma) o se il gioco e' andato oltre da solo */
async function partita(page, scelta, foto) {
  const out = { vista: false, tasti: [], analisi: false, oltre: null };
  await page.evaluate(() => { window.__CPM_MODO903 = null; });
  if (!await clic(page, 'button', '^⚽ Gioca')) { out.err = 'tasto Gioca assente'; return out; }
  const t0 = Date.now();
  while (Date.now() - t0 < 60000) {
    const r = await page.evaluate((T) => ({ f: typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : null, t: T.filter(k => document.querySelector('[data-cpm="' + k + '"]')),
      a: [...document.querySelectorAll('button')].some(b => /^Analisi dell'avversario/.test((b.textContent || '').trim())) }), TASTI).catch(() => null);
    if (r && r.f === 'matchday' && r.t.length === 3) { await sleep(1500);/* resta ferma: nessun modo applicato da solo */
      const r2 = await page.evaluate(() => ({ f: window.__CPM_PHASE(), ap: (window.__CPM_MODO903 || {}).applicato || null })).catch(() => null);
      out.vista = !!r2 && r2.f === 'matchday' && !r2.ap; out.tasti = r.t; out.analisi = r.a; out.oltre = r2;
      if (foto) await page.screenshot({ path: path.join(FOTO, foto) }).catch(() => {});
      break; }
    if (r && ['formations', 'walkout', 'playing'].includes(r.f)) { out.oltre = { f: r.f }; break; }
    await sleep(250);
  }
  if (!out.vista && foto) await page.screenshot({ path: path.join(FOTO, foto) }).catch(() => {});
  if (out.vista) { const sel = scelta === 'salta' ? 'salta-336' : scelta === 'solo' ? 'solo-243' : 'gioca-336';
    await clic(page, '[data-cpm="' + sel + '"]'); await page.waitForFunction(() => window.__CPM_PHASE() !== 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {}); await sleep(1500); }
  out.salvato = await snap(page);
  return out;
}
const riga = (n, o) => `${n}: ${o.err ? 'ERRORE ' + o.err + ' · ' : ''}pre-partita ferma ${o.vista} · tasti ${J(o.tasti)} · analisi ${o.analisi} · stato ${J(o.oltre)} · salvato ${J(o.salvato)}`;
const buona = o => o.vista && o.tasti.length === 3 && o.analisi;

async function una(init) {
  const A = await apriCarriera166({ mobile: true, dsf: 2, init });
  await A.page.addInitScript(() => { try { localStorage.removeItem('cpm-match-resume'); } catch (e) {} });
  await aHome(A.page, true);
  const p1 = await partita(A.page, 'intera', 'prima.png'); console.log('  ' + riga('P1', p1));
  await aHome(A.page, false);
  const p2 = await partita(A.page, 'salta', Object.keys(init).length ? 'rosso-seconda.png' : 'seconda-412.png'); console.log('  ' + riga('P2', p2));
  await aHome(A.page, false);
  const p3 = Object.keys(init).length ? null : await partita(A.page, 'intera', 'terza-412.png'); if (p3) console.log('  ' + riga('P3', p3));
  await A.b.close(); A.srv.close();
  return { p1, p2, p3, errs: A.errs.length };
}
let V = null, R = null;
if (PARTE !== 'rosso') { console.log('== VERDE'); V = await una({}); }
if (PARTE !== 'verde') { console.log('== ROSSO · __CPM_NO_G1027'); R = await una({ __CPM_NO_G1027: true }); }
const vOk = !V || (buona(V.p1) && V.p1.salvato && V.p1.salvato.modo === 'intera' && buona(V.p2) && V.p2.salvato && V.p2.salvato.modo === 'salta' && buona(V.p3) && V.errs === 0);
const rGiud = !R || (R.p1.vista && !!R.p2.oltre);
const rOk = !R || (rGiud && !buona(R.p2));
if (V) console.log(`VERDE: ${vOk ? 'PASSA' : 'BOCCIATO'}`);
if (R) console.log(`ROSSO (__CPM_NO_G1027): ${rGiud ? (buona(R.p2) ? 'PASSA — il guardiano non vede il difetto' : 'BOCCIATO come atteso') : 'NON GIUDICATO'}`);
console.log(vOk && rOk ? 'prepartita-1027: VERDE' : 'prepartita-1027: ROSSO');
process.exit(vOk && rOk ? 0 : 1);
