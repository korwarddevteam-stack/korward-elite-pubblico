#!/usr/bin/env node
/* [giro 929 · PO-714 pezzo 2] GUARDIANO guida-929 — I SUGGERIMENTI DEL PRIMO GIORNO.
   Parole del PO: «Il nuovo player deve capire che cosa fare già dal primo giorno». Tre nuvolette sul posto, una volta sola:
     veloce   — in Home, la prima volta che «Simula» e' acceso (Simula o «Vai al prossimo momento»);
     partita e saliente — [giro 2654] in carriera non escono piu': «Come si gioca» sta al calcio d'inizio del primo provino (primi-minuti-2653).
   Sul gioco vero (?cpmtest=1 + window.__CPM_TIP929), telefono 412x915, carriera da professionista con suggerimenti929 = {}:
   A. con Simula spento nessuna nuvoletta; col prompt della partita aperto (una finestra della fila) nessuna nuvoletta anche con Simula
      acceso; chiuso il prompt compare «veloce», un tocco la chiude e il salvataggio la segna;
   B. dal prompt alla pre-partita: nessuna nuvoletta, il tasto dei salienti c'e';
   C. al calcio d'inizio e nei primi secondi nessuna nuvoletta;
   D. il salvataggio ha «veloce»;
   E. ogni nuvoletta sta nello schermo, il testo e' ≥12 px; zero errori di pagina.
   Rosso CPM_ROSSO=1 → __CPM_NO_G929 (nessun suggerimento): deve cadere (uscita 0 se trova ko, 1 se resta verde = cieco).
   «Non giudicato» = rosso. Foto: CPM_FOTO929=<cartella> (jpg, dpr 2).
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node guida-929.mjs */
import fs from 'fs';
import { apriCarriera166, apriPrompt166, chiudi166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO === '1';
const FOTO = process.env.CPM_FOTO929 || '';
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const fails = [], oks = [];
const ok = (c, m) => { (c ? oks : fails).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const init = { __CPM_TIP929: 1, ...(ROSSO ? { __CPM_NO_G929: 1 } : {}) };
const { page, b, srv, W, errs } = await apriCarriera166({ init, nome: 'Collaudo Primo Giorno', mobile: true, vel: '2', patch: { suggerimenti929: {}, weekLived: false } });
const tip = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="sugg929"]'); if (!e) return null; const n = e.querySelector('[data-cpm="sugg929-nuvola"]').getBoundingClientRect();
  const t = [...e.querySelectorAll('*')].filter(x => x.children.length === 0 && (x.textContent || '').trim()).map(x => parseFloat(getComputedStyle(x).fontSize));
  return { k: e.getAttribute('data-sugg929'), top: n.top, bottom: n.bottom, left: n.left, right: n.right, W: innerWidth, H: innerHeight, minPx: Math.min(...t), testo: (e.innerText || '').replace(/\s+/g, ' ') }; }).catch(() => null);
const attendi = async (f, ms = 8000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await f(); if (v) return v; await sleep(150); } return null; };
const foto = async (n) => { if (FOTO) await page.screenshot({ path: `${FOTO}/${n}.jpg`, type: 'jpeg', quality: 80 }).catch(() => {}); };
const visti = () => page.evaluate(() => { try { return window.__CPM_CAREER.snapshot().suggerimenti929 || null; } catch (e) { return null; } });
const fase = () => page.evaluate(() => (typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : null)).catch(() => null);
const misura = (t, nome) => { ok(!!t && t.top >= 0 && t.bottom <= t.H && t.left >= 0 && t.right <= t.W, `«${nome}» sta nello schermo${t ? ` (${Math.round(t.top)}-${Math.round(t.bottom)} su ${t.H})` : ''}`); ok(!!t && t.minPx >= 12, `«${nome}»: testo ≥12 px (${t ? t.minPx : '-'})`); };
const tocca = async () => { await page.evaluate(() => { const e = document.querySelector('[data-cpm="sugg929"]'); if (e) e.click(); }); await sleep(400); };
try {
  ok(W != null, `settimana con giornata di lega trovata (${W})`);
  console.log('A) Home: «veloce»');
  await sleep(1500);
  ok(!(await tip()), 'con Simula spento (settimana da vivere) nessuna nuvoletta');
  const pr = await apriPrompt166(page);
  ok(!!pr && pr.bottoni.length > 0, 'prompt della partita aperto');
  await page.evaluate(() => window.__CPM_CAREER.patch({ weekLived: true })); await sleep(2000);
  ok(!(await tip()), 'col prompt aperto (finestra della fila) nessuna nuvoletta');
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  const sAcc = await page.evaluate(() => { const s = document.querySelector('button[data-cpm="simula-v2"]'); return s ? !s.disabled : null; });
  ok(sAcc === true, `Simula acceso in Home (${sAcc})`);
  const v = await attendi(tip, 6000);
  ok(!!v && v.k === 'veloce', `chiuso il prompt compare «veloce» (${v ? v.k : 'assente'})`);
  ok(!!v && /Simula/.test(v.testo) && /Vai al prossimo momento/.test(v.testo), 'il testo nomina «Simula» e «Vai al prossimo momento»');
  misura(v, 'veloce'); await foto('929-veloce');
  await tocca();
  ok(!!v && !(await tip()), 'un tocco la chiude');
  const s1 = await visti(); ok(!!s1 && s1.veloce === true, `salvata «veloce» (${JSON.stringify(s1)})`);

  console.log('B) pre-partita: «partita»');
  await apriPrompt166(page);
  await page.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="partita23"] button')].find(x => /^Gioca la partita/.test((x.textContent || '').trim())); if (b) b.click(); });
  for (let i = 0; i < 30 && (await fase()) !== 'matchday'; i++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(400); }
  /* [giro 2654] le due strade e la giocata si imparano nei tre provini: in carriera nessuna nuvoletta prima e durante la partita
     («Come si gioca» sta al calcio d'inizio del primo provino: guardiano primi-minuti-2653) */
  ok((await fase()) === 'matchday', `pre-partita aperta (${await fase()})`); await sleep(2500);
  ok(!(await tip()), 'sulla pre-partita nessuna nuvoletta'); await foto('929-partita');
  ok(await page.evaluate(() => !!document.querySelector('[data-cpm="solo-243"]')), 'il tasto dei salienti c\'e\'');
  console.log('C) calcio d\'inizio: nessuna nuvoletta');
  for (const t0 = Date.now(); Date.now() - t0 < 150000;) { const f = await fase(); if (f === 'playing' || /^hl_/.test(String(f))) break;
    await page.evaluate(() => { const B = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && /^(Gioca la partita|Continua|Avanti|Ingresso in campo|Salta)/i.test((x.textContent || '').trim())); const b = B[0]; if (b) b.click(); }); await sleep(600); }
  ok(/^(playing|hl_)/.test(String(await fase())), `partita in corso (${await fase()})`);
  let viste = 0; for (let i = 0; i < 25; i++) { if (await tip()) viste++; await sleep(200); } ok(viste === 0, `nessuna nuvoletta nei primi secondi (${viste} campioni)`);
  console.log('D) salvataggio');
  const s2 = await visti(); ok(!!s2 && s2.veloce === true, `«veloce» resta segnata (${JSON.stringify(s2)})`);
  ok(errs.length === 0, `nessun errore di pagina (${errs.length}${errs.length ? ': ' + errs[0] : ''})`);
} catch (e) { ok(false, 'eccezione: ' + String(e && e.message || e).slice(0, 200)); }
await b.close(); srv.close();
console.log(`\n[${ROSSO ? 'ROSSO' : 'VERDE'}] guida-929: ${oks.length} ok · ${fails.length} ko`);
if (ROSSO) { console.log(fails.length ? 'braccio rosso: il guardiano vede il difetto (atteso)' : 'braccio rosso VERDE: il guardiano e\' cieco'); process.exit(fails.length ? 0 : 1); }
process.exit(fails.length ? 1 : 0);
