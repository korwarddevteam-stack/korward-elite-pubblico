#!/usr/bin/env node
/* [giri 2576-2578 · PO-2803-2805] GUARDIANO: lo staff e gli investimenti si vedono in 3D.
   Da giocatore: scheda Ufficio, un tocco su «+» del mental coach → parte la sua scena, coi numeri veri del salvataggio, «Salta» la chiude;
   ingaggiare un'altra figura nella stessa settimana non ne apre un'altra; la settimana dopo il piano del trainer apre il suo allenamento.
   Cambio di stagione con un investimento forte → salotto con l'importo vero (su e giu'); esito normale → niente.
   Le scene: tutti i corpi in piedi, nessun errore, al massimo 100 chiamate di disegno, memoria grafica liberata alla chiusura.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2576) = nessuna scena. CPM_FOTO=1 salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const OUT = new URL('./out/staff-2576/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser();
const page = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true })).newPage(); await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_SCENE2569 = 1; window.__CPM_G2466 = 1; window.__CPM_TIENI1095 = 1; if (r) window.__CPM_NO_G2576 = 1; }, ROSSO);
await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: { ...SAVE, perkTrainer: false, perkNutrition: false, perkMental: false, bankBalance: 30000000 } });
await page.addInitScript(() => { window.__CPM_GLB = true; });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const libera = async () => { try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (_e) {} try { await page.getByText('Ho capito').first().click({ timeout: 1500 }); } catch (_e) {} await sleep(500); };
const staff = async () => { await libera(); await page.evaluate(() => window.__CPM_CAREER.goTab('ufficio')); await sleep(900); await page.evaluate(() => { const t = [...document.querySelectorAll('.cpm-tabs40 button')].find(x => /Staff/.test(x.innerText || '')); if (t) t.click(); }); await sleep(700); };
/* [giro 3128] il salto di stagione apre anche «Giocatore del mese»: la scena aspetta che si chiuda, quindi mentre si aspetta la si chiude come farebbe chi gioca */
const scena = async (ms) => { let c = null; for (const t0 = Date.now(); !c && Date.now() - t0 < ms;) { c = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: 1000 }).catch(() => null); if (!c) await page.evaluate(() => { const m = document.querySelector('[data-cpm="giocatore-mese1015"]'), b = m && [...m.querySelectorAll('button')].find(x => /Grande/i.test(x.innerText)); if (b) b.click();
    /* [giro 3740] e anche il «momento che ricorderai»: tiene lo schermo finche' non si risponde, e la scena dietro giustamente aspetta */const t = [...document.querySelectorAll('div')].filter(x => /^\W*UN MOMENTO CHE RICORDERAI/.test(x.innerText || '') && x.querySelector('button')).pop(), r = t && [...t.querySelectorAll('button')].find(x => /«/.test(x.innerText)); if (r) r.click(); }).catch(() => {}); } if (!c) return null;
  await page.waitForFunction(() => window.__CPM_S2576 && (window.__CPM_S2576.pronta || window.__CPM_S2576.err), null, { timeout: 90000 }).catch(() => {}); await sleep(process.env.CPM_FOTO ? 7000 : 2500);
  return page.evaluate(() => { const s = window.__CPM_S2576 || {}; return { tipo: s.tipo, liv: s.liv, modo: s.modo, corpi: s.corpi, calls: s.calls, val: s.val, err: Object.keys(s).filter(k => /^err/.test(k)).map(k => k + ': ' + s[k]).join(' '), testo: document.querySelector('[data-cpm="scelta2569"]').innerText.replace(/\n/g, ' ') }; }); };
const foto = async n => { if (process.env.CPM_FOTO) await page.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 88 }); };
const salta = async () => { await page.click('[data-cpm="salta2569"]', { timeout: 5000 }).catch(() => {}); await sleep(900); return page.evaluate(() => ({ velo: !!document.querySelector('[data-cpm="scelta2569"]'), mem: (window.__CPM_S2576 || {}).mem, perso: (window.__CPM_S2576 || {}).perso })); };
const piu = k => page.evaluate(k => { const r = document.querySelector(`[data-cpm="staff24-${k}"]`), t = r && [...r.querySelectorAll('button')].filter(x => (x.innerText || '').trim() === '+')[0]; if (!t || t.disabled) return false; t.scrollIntoView({ block: 'center' }); t.click(); return true; }, k);
const sana = (s, corpi, nome) => { ok(!s.err, nome + ': nessun errore di scena ' + s.err); ok(s.corpi === corpi, `${nome}: corpi ${s.corpi} attesi ${corpi}`); ok(s.calls > 0 && s.calls <= 100, `${nome}: chiamate di disegno ${s.calls} (al massimo 100)`); };
const chiusa = async nome => { const c = await salta(); ok(!c.velo, nome + ': «Salta» la chiude'); ok(c.perso === true && c.mem[0] <= 2, nome + ': memoria grafica liberata (scheda grafica chiusa: ' + c.perso + ', geometrie e trame ancora contate prima della chiusura ' + JSON.stringify(c.mem) + ')'); };
await staff(); await foto('0-ufficio');
ok(await piu('perkMental'), 'Ufficio: «+» del mental coach si tocca');
let s = await scena(ROSSO ? 6000 : 75000); ok(!!s && s.tipo === 'mental' && s.liv === 1, 'ingaggiato il mental coach: si vede il colloquio ' + (s ? s.testo.slice(0, 90) : '(niente)'));
if (s) { sana(s, 2, 'colloquio'); const v = await page.evaluate(() => JSON.parse(localStorage.getItem('cpm-v3') || '{}')), m = Math.round((((v.player || v).stats) || {})['mentalità'] || 0); ok(s.val.grande && s.val.grande[1] === m, `il numero e' quello vero: mentalita' ${s.val.grande && s.val.grande[1]} contro ${m} nel salvataggio`); await foto('1-mental'); await chiusa('colloquio'); }
await staff(); await piu('perkNutrition'); s = await scena(4000); ok(!s, 'seconda figura nella stessa settimana: nessuna scena in fila'); if (s) await salta();
const st0 = await page.evaluate(() => window.__CPM_CAREER.get()); await page.evaluate(w => window.__CPM_CAREER.patch({ week: w, perkTrainer: true, perkTrainerLv: 3 }), st0.week + 1); await sleep(1500); await staff();
await page.evaluate(() => { const t = document.querySelector('[data-cpm="trainer281-dribbling"]'); if (t) { t.scrollIntoView({ block: 'center' }); t.click(); } });
s = await scena(ROSSO ? 6000 : 75000); ok(!!s && s.tipo === 'trainer' && s.modo === 'palla' && s.liv === 3, 'piano «dribbling» al livello 3: allenamento col pallone ' + (s ? s.testo.slice(0, 110) : '(niente)')); if (s) { sana(s, 3, 'allenamento'); await foto('2-trainer'); await chiusa('allenamento'); }
for (const [gain, k, nome] of [[52000, 'su', 'guadagno forte'], [-36000, 'giu', 'perdita forte'], [6000, '', 'esito normale']]) {
  await libera(); await page.evaluate(g => { const S = window.__CPM_CAREER.get().season; window.__CPM_CAREER.patch({ regia2593: null, season: S + 1, week: 1, investHist24: [{ s: S, prof: 'rischioso', amt: 200000, gain: g, fonte: 'ufficio' }] }); }, gain); await sleep(600); await libera();
  s = await scena(ROSSO || !k ? 6000 : 30000); if (!k) { ok(!s, nome + ': nessuna scena'); continue; }
  ok(!!s && s.tipo === 'inv' && String(s.modo).startsWith(k), nome + ': si vede il salotto ' + (s ? s.testo.slice(0, 120) : '(niente)')); if (s) { ok(!!s.val.inv && s.val.inv.gain === gain && s.val.inv.amt === 200000, nome + ': sullo schermo del salotto l\'importo e\' quello vero ' + JSON.stringify(s.val.inv)); ok(!s.testo.includes(Math.abs(gain).toLocaleString('it-IT')), nome + ': il testo non ripete la cifra dello schermo'); sana(s, 1, nome); await foto('3-' + k); await chiusa(nome); } }
/* [giro 2579] e [giro 3930] le due esultanze. Dal 3930 l'eroe sta seduto sul divano: non alza piu' le braccia a V, stringe i pugni davanti al petto (variante 0 due, variante 1 uno) e poi li riposa sulle gambe. Si misura quanto la nocca piu' alta sale fra il riposo e il colpo */
if (!ROSSO) { for (const vr of [0, 1]) { const Y = []; for (const t of [2.1, 7.5]) {
  const r = await page.evaluate(([vr, t]) => new Promise(fine => { window.__CPM_S2576_B = 1; window.__CPM_S2576_T = t; window.__CPM_S2576 = null; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:20000'; document.body.appendChild(el); const R = ReactDOM.createRoot(el);
    R.render(React.createElement(StaffStage2576, { tipo: 'inv', liv: 2, club: CLUBS[0], avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, variante: vr, val: { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55, inv: { amt: 1e5, gain: 3e4 } } }));
    const T0 = Date.now(), k = () => { const s = window.__CPM_S2576; if (s && s.braccia && s.braccia.length && s.fotogrammi > 12) { const b = s.braccia[0]; const o = { testa: s.testa[1], mani: b.s.map(q => q[3][1]), spalle: b.s.map(q => q[0][1]) }; R.unmount(); el.remove(); fine(o); } else if (Date.now() - T0 > 60000) { R.unmount(); el.remove(); fine(null); } else setTimeout(k, 60); }; k(); }), [vr, t]);
  Y.push(r && r.mani.map(y => Math.round((y - r.testa) * 100))); }
  const nome = vr ? 'pugno tirato' : 'due pugni', [su, giu] = Y; if (!su || !giu) { ok(false, nome + ': non giudicata'); continue; }
  const sale = su.map((y, i) => y - giu[i]), alto = vr ? Math.max(...sale) : Math.min(...sale);
  ok(alto >= (vr ? 8 : 12) && giu.every(y => y < -45), `${nome}: nocche a ${su.join(' e ')} cm dall'osso della testa, poi a riposo ${giu.join(' e ')} (devono salire di almeno ${vr ? 8 : 12} e riposare sotto -45)`); } }
ok(!pe.length, 'nessun errore in pagina ' + (pe[0] || ''));
await b.close(); srv.close(); if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso staff-2576: ${guai.length} guai trovati` : 'ROSSO braccio rosso staff-2576: non separa'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO staff-2576 (${guai.length}): ${guai[0]}` : 'VERDE staff-2576'); process.exit(guai.length ? 1 : 0);
