/* [giro 2797 · Antonio 26/12 «devi dare la possibilità di tornare indietro alla schermata precedente anche con la freccia indietro del telefono»]
   INDIETRO COL FILO, NEL BROWSER (niente ?app=twa), 384x758, tasto vero (page.goBack).
   VERDE: (A) da Tu, Squadra e Affari ogni tasto che porta altrove (pagina, foglio, finestra) torna con UN Indietro esattamente dov'eri;
   (B) una strada di quattro passi si ripercorre al contrario senza toccare lo schermo fra una pressione e l'altra; (C) in Adesso il primo Indietro
   avvisa e non esce, il secondo esce; (D) la domanda delle settimane da saltare si annulla. ROSSO CPM_ROSSO=1 (filo spento): il primo Indietro
   lascia il gioco. CPM_LOG=1 elenca i tasti provati, CPM_SAVE=<file> un altro salvataggio. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const j = JSON.parse(fs.readFileSync(process.env.CPM_SAVE || new URL('./fixtures/save-c177-s1w15.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), cad = [], err = [];
const apri = async () => { const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage(); await installCdnRoutes(p); p.on('pageerror', e => err.push(e.message.slice(0, 140)));
  await p.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = r ? 0 : 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (_e) {} }, [save, ROSSO]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 90000, polling: 400 }); await sleep(1500); await p.touchscreen.tap(192, 60); await sleep(300); return p; };
/* dove sono: scheda accesa, titolo e prime parole della pagina, riquadri fissi grandi sopra */
const qui = p => p.evaluate(() => { const V = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }, n = [...document.querySelectorAll('.cpm-nav-tabs button')], t = document.querySelector('[data-cpm="testa2794"],[data-cpm="filo2794"]');
  const f = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed' && V(e) && e.getBoundingClientRect().height > 758 * .18 && e.getBoundingClientRect().width > 384 * .6 && !e.querySelector('.cpm-nav-tabs')).length;
  const main = [...document.querySelectorAll('button[data-porta],h1,h2,h3')].filter(V).map(e => e.textContent.trim().slice(0, 30)).join('|');
  return JSON.stringify([n.findIndex(e => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)'), t ? t.innerText.slice(0, 40) : '', main.slice(0, 200), f]); }).catch(() => 'FUORI');
const indietro = async p => { await p.goBack({ timeout: 4000 }).catch(() => null); await sleep(600); }, nav = async (p, k) => { await p.evaluate(k => document.querySelectorAll('.cpm-nav-tabs button')[k].click(), k); await sleep(450); };
let provati = 0; const p = await apri();
if (ROSSO) { await nav(p, 1); await indietro(p); const via = !/CARRIER/.test(p.url()); console.log(`[rosso] indietro-2797: ${via ? 'cade dove deve' : 'NO'}`); await b.close(); srv.close(); process.exit(via ? 0 : 1); }
const LISTA = () => [...document.querySelectorAll('button')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 20 && !e.disabled && !e.closest('.cpm-nav-tabs,[data-cpm="barra2794"]') && getComputedStyle(e).visibility !== 'hidden'; });
for (const k of [1, 2, 3]) { await nav(p, 0); await nav(p, k); const n = await p.evaluate(`(${LISTA})().length`);
  for (let i = 0; i < n; i++) { await nav(p, 0); await nav(p, k); const a = await qui(p), t = await p.evaluate(`(()=>{const e=(${LISTA})()[${i}];if(!e)return '';e.click();return (e.getAttribute('aria-label')||e.innerText).replace(/\\s+/g,' ').slice(0,40)})()`); if (!t) continue; await sleep(700);
    const d = await qui(p); if (d === a) continue; provati++; await indietro(p); const z = await qui(p); if (process.env.CPM_LOG) console.log(`  ${z === a ? '✓' : '✗'} scheda ${k} «${t}»`); if (z !== a) { cad.push(`A scheda ${k} «${t}»: ${a} → ${d} → ${z}`); if (z === 'FUORI' || !/CARRIER/.test(p.url())) { cad.push('uscito dal gioco'); break; } await p.reload(); await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /^\W*Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button'); }, null, { timeout: 60000, polling: 400 }); await sleep(1500); } } }
/* (E) il fischio finale non porta via il tasto: allo smontaggio la scena 3D azzera le funzioni __CPM_* nate durante la partita (src/12, giro 1840, spento
   sotto cpmtest: qui si legge il codice). Quelle di Indietro rinascono a ogni disegno dell'app e devono stare fra le eccezioni. */
{ const c = fs.readFileSync(new URL('../../src/12-three-match-view.jsx', import.meta.url), 'utf8'), r = (c.match(/!\/\^__CPM_\(([A-Z0-9_|]+)\)\$\/\.test\(k\)\)window\[k\]=null/) || [])[1] || ''; for (const k of ['BACK_APP', 'BACK_CAREER', 'GUARDIA2797']) if (!r.split('|').includes(k)) cad.push(`E: dopo una partita la scena 3D azzera __CPM_${k}`); }
if (provati < 12) cad.push(`A: solo ${provati} tasti giudicati`);
{ await nav(p, 0); const s = [await qui(p)]; await nav(p, 1); s.push(await qui(p)); await p.evaluate(() => document.querySelector('[data-cpm="eroe-attributi"]').click()); await sleep(500); s.push(await qui(p)); await nav(p, 2); s.push(await qui(p)); await nav(p, 3); s.push(await qui(p));
  for (let i = 3; i >= 0; i--) { await indietro(p); const q = await qui(p); if (q !== s[i]) cad.push(`B passo ${i}: ${q} invece di ${s[i]}`); } }
{ await p.evaluate(() => { const e = document.querySelector('[data-cpm="freccia2794"][data-ferma="0"]'); if (e) e.click(); }); await sleep(500); const c = await p.evaluate(() => !!document.querySelector('[data-cpm="quante2797"]')); await indietro(p); if (c && await p.evaluate(() => !!document.querySelector('[data-cpm="quante2797"]'))) cad.push('D: la domanda delle settimane resta');
  await indietro(p); if (!/Premi di nuovo Indietro/.test(await p.evaluate(() => document.body.innerText).catch(() => ''))) cad.push('C: nessun avviso prima di uscire'); await sleep(300); await indietro(p); if (/CARRIER/.test(p.url())) cad.push('C: il secondo Indietro non esce'); }
await b.close(); srv.close(); cad.concat(err.map(e => 'errore ' + e)).forEach(x => console.log('  ✗ ' + x)); const ok = !cad.length && !err.length;
console.log(`[verde] indietro-2797: ${ok ? 'VERDE' : 'NO'} (${provati} tasti provati)`); process.exit(ok ? 0 : 1);
