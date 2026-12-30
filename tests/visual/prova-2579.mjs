#!/usr/bin/env node
/* [giro 2579 · PO-2806] GUARDIANO: il valore dello staff si vede nel tempo.
   Da giocatore, salvataggio vecchio (senza `prove2579`) con preparatore e trainer gia' presi: la prima settimana si fotografano i valori veri; prima di 16 settimane niente test; da infortunato niente test;
   dopo, si apre la scena del preparatore con valori di prima, di oggi e differenza veri; oggi diventa il nuovo «prima» e nella stessa stagione non torna; licenziato lo staff, la foto sparisce.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2579) = nessun test. CPM_FOTO=1 salva la foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const OUT = new URL('./out/staff-2576/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true })).newPage(); await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_SCENE2569 = 1; window.__CPM_TIENI1095 = 1; if (r) window.__CPM_NO_G2579 = 1; }, ROSSO);
await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: { ...SAVE } });
await page.addInitScript(() => { window.__CPM_GLB = true; }); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const libera = async () => { try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (_e) {} try { await page.getByText('Ho capito').first().click({ timeout: 1500 }); } catch (_e) {}
  /* [bug carriera 30/12 · sesto giro] un evento a scelta della settimana («Un momento che ricorderai») resta davanti e la scena del preparatore, gia' pronta, aspetta dietro
     (giusto: giro 3598). Il giocatore risponde: qui la prima risposta, al massimo tre finestre. */
  for (let i = 0; i < 3; i++) { const ok3 = await page.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].find(x => x.getBoundingClientRect().width > 0 && /MOMENTO CHE RICORDERAI/i.test(x.innerText || '')); const t = d && d.querySelector('button'); if (t) t.click(); return !!t; }).catch(() => false); if (!ok3) break; await sleep(900); }
  await sleep(500); };
const get = async () => { await sleep(1500); await attendiSalvataggio543(page, { motivo: 'valori salvati' }); return page.evaluate(() => { const v = JSON.parse(localStorage.getItem('cpm-v3') || '{}'), p = v.player || v; return { week: p.week, season: p.season, prove: p.prove2579 || null, stats: { ...p.stats }, forma: p.form, fatica: p.fatigue }; }); };
const patch = async o => { await page.evaluate(o => window.__CPM_CAREER.patch(o), o); await sleep(900); await libera(); };
const scena = async ms => { const c = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: ms }).catch(() => null); if (!c) return null; await page.waitForFunction(() => window.__CPM_S2576 && (window.__CPM_S2576.pronta || window.__CPM_S2576.err), null, { timeout: 90000 }).catch(() => {}); await sleep(process.env.CPM_FOTO ? 6000 : 2500);
  return page.evaluate(() => { const s = window.__CPM_S2576 || {}; return { tipo: s.tipo, liv: s.liv, corpi: s.corpi, calls: s.calls, righe: s.val && s.val.righe, prova: !!(s.val && s.val.prova), err: Object.keys(s).filter(k => /^err/.test(k)).map(k => k + ': ' + s[k]).join(' '), testo: document.querySelector('[data-cpm="scelta2569"]').innerText.replace(/\n/g, ' ') }; }); };
const S0 = (await get()).season + 1; await libera(); await patch({ season: S0, week: 5, prove2579: undefined, injured: false, perkTrainer: true, perkTrainerLv: 1, perkNutrition: true, perkNutritionLv: 2, perkMental: true, bankBalance: 30000000 }); let p = await get();
const R = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v)]));
ok(!!p.prove && !!p.prove.perkNutrition && !!p.prove.perkTrainer && JSON.stringify(p.prove.perkNutrition.s) === JSON.stringify(R(p.stats)), 'salvataggio vecchio: la prima foto dei valori e\' quella vera'); ok(!p.prove || !p.prove.perkMental, 'il mental coach non fa test');
const s0 = p.stats, prima = p.prove && p.prove.perkNutrition;
await patch({ week: 14 }); let s = await scena(5000); ok(!s, 'dopo 9 settimane: ancora niente test');
await patch({ week: 22, injured: true, injuryWeeks: 3, injuryType: 'Contrattura' }); s = await scena(5000); ok(!s, 'da infortunato: niente test sul tappeto');
await patch({ week: 23, injured: false, injuryWeeks: 0, stats: { ...s0, 'velocità': s0['velocità'] + 3, fisico: s0.fisico + 1 } });
s = await scena(ROSSO ? 6000 : 30000); ok(!!s && s.tipo === 'prep' && s.liv === 2 && s.prova, 'dopo 18 settimane: il secondo test del preparatore ' + (s ? s.testo : '(niente)'));
if (s) { p = await get(); const v = Math.round(p.stats['velocità']), v0 = Math.round(s0['velocità']); ok(s.righe[0][1] === v && s.righe[0][3] === v0 && v - v0 === 3, `velocita' sul tabellone ${s.righe[0][3]} → ${s.righe[0][1]}, nel salvataggio ${v0} → ${v}`); ok(/18 settimane/.test(s.testo) && /Le gambe rispondono/.test(s.testo) && !/punti/.test(s.testo), 'titolo secondo il risultato vero, riga col tempo passato e senza ripetere i numeri del tabellone'); ok(!s.err && s.corpi === 3 && s.calls <= 100, `scena sana: corpi ${s.corpi}, chiamate ${s.calls} ${s.err}`);
  if (process.env.CPM_FOTO) await page.screenshot({ path: OUT + 'prova-2579.jpg', type: 'jpeg', quality: 88 }); await page.click('[data-cpm="salta2569"]', { timeout: 5000 }).catch(() => {}); await sleep(900); ok(await page.evaluate(() => !document.querySelector('[data-cpm="scelta2569"]') && window.__CPM_S2576.perso === true), '«Salta» la chiude e la scheda grafica e\' liberata');
  p = await get(); ok(p.prove.perkNutrition.a > prima.a && p.prove.perkNutrition.s['velocità'] === v, 'i valori di oggi diventano il nuovo «prima»'); }
await patch({ week: 30 }); s = await scena(6000); ok(!s, 'nella stessa stagione non torna'); if (s) await page.click('[data-cpm="salta2569"]').catch(() => {});
await patch({ week: 31, perkNutrition: false }); p = await get(); ok(!p.prove || !p.prove.perkNutrition, 'mandato via il preparatore, la sua foto sparisce'); ok(!pe.length, 'nessun errore in pagina ' + (pe[0] || ''));
await b.close(); srv.close(); if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso prova-2579: ${guai.length} guai trovati` : 'ROSSO braccio rosso prova-2579: non separa'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO prova-2579 (${guai.length}): ${guai[0]}` : 'VERDE prova-2579'); process.exit(guai.length ? 1 : 0);
