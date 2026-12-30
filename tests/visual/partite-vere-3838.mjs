#!/usr/bin/env node
/* Sonda: una partita VERA dal salvataggio (SAVEF), dalla Home alla schermata delle formazioni («grande sfida», giro 3838) e fino al
   fischio d'inizio (fase playing). W,H,OUT. Esce 1 se la sfida non compare, se non si arriva a playing o se ci sono errori. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { percorri707 } from './misura-707.mjs';
const SAVEF = process.env.SAVEF || 'save-2729-nazionale.json', W = +(process.env.W || 384), H = +(process.env.H || 853), OUT = process.env.OUT || 'out/vere3838';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/' + SAVEF, import.meta.url))); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(); let ec = 1; const tag = SAVEF.replace(/\.json$/, '') + '-' + W;
try {
  const mob = W < 900; const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob, deviceScaleFactor: 2, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const pg = await ctx.newPage(), pe = []; pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  /* CPU=4: processore rallentato 4 volte; si misurano i fotogrammi mentre la regia e' in onda */
  if (process.env.CPU) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU }); }
  await pg.addInitScript(() => { window.__FR3838 = []; let t0 = 0; const f = t => { if (document.querySelector('[data-cpm="regia3838"]')) { if (t0) window.__FR3838.push(t - t0); t0 = t; window.__DUR3838 = window.__DUR3838 || [t, t]; window.__DUR3838[1] = t; } else t0 = 0; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  process.on('exit', () => {});
  await pg.addInitScript(o => { Object.assign(window, { __CPM_POP224: 1 }); if (o.regia) window.__CPM_REGIA3838 = 1; /* il tocco su «Ingresso in campo» aspetta 5 s dall'apertura delle formazioni: la strada lo premerebbe subito e la foto mancherebbe la schermata */
    let apertaDa = 0; setInterval(() => { try { if (window.__CPM_PHASE && window.__CPM_PHASE() === 'formations') { if (!apertaDa) apertaDa = Date.now(); } else apertaDa = 0; } catch (e) {} }, 100);
    window.addEventListener('click', e => { const t = e.target && e.target.closest && e.target.closest('button'); if (t && /INGRESSO IN CAMPO/i.test(t.innerText) && apertaDa && Date.now() - apertaDa < o.hold) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g', '1'); } }, { s: SAVE, regia: !!process.env.REGIA, hold: process.env.FILM ? +process.env.FILM * 1000 + 4000 : process.env.VIDEO ? +process.env.VIDEO * 1000 + 3000 : 5000 });
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  const c = pg.locator('button').filter({ hasText: /^\s*Continua\b/i }); await c.last().waitFor({ state: 'visible', timeout: 60000 }); await c.last().click();
  await pg.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2500);
  const TIPO = process.env.TIPO || '';
  if (TIPO === 'national') await pg.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(), w = p.week; const o = (p.calendar || []).find(m => !m.type && !m.played) || {};
    C.patch({ weekLived: false, nationsCupQueue: null, euroMondiale: null, calendar: [...(p.calendar || []).filter(m => m.week !== w), { ...o, week: w, matchday: 996, played: false, result: null, type: 'national', opponentName: 'Francia', opponentId: 'nat_francia' }] }); });
  if (TIPO === 'cup') await pg.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(), w = p.week; const o = (p.calendar || []).find(m => !m.type && !m.played) || {};
    C.patch({ weekLived: false, nationsCupQueue: null, euroMondiale: null, cup: { ...(p.cup || {}), active: true, eliminated: false, champion: false, round: 3, nextWeek: w }, calendar: [...(p.calendar || []).filter(m => m.week !== w), { ...o, week: w, matchday: 995, played: false, result: null, type: 'cup', cupRoundName: 'Semifinale' }] }); });
  if (TIPO) { await sleep(1200); console.log('apriPartita', await pg.evaluate(t => window.__CPM_CAREER.apriPartita('starter', t), TIPO)); await sleep(800); }
  /* il percorso lo fa la strada del giro 707 (tocca il tasto principale di ogni schermata); intanto si guarda la schermata delle formazioni */
  let s = null, foto = false; const guarda = setInterval(async () => { if (foto) return; try { const r = await pg.evaluate(() => { if (!window.__CPM_PHASE || window.__CPM_PHASE() !== 'formations') return null; const sc = document.querySelector('[data-cpm="scontro3838"]');
      return { sfida: !!document.querySelector('[data-sfida3838]'), cornice: sc ? getComputedStyle(sc).boxShadow !== 'none' : null, testo: sc ? sc.innerText.replace(/\s+/g, ' ').slice(0, 140) : '', duello: (document.querySelector('[data-cpm="duello3838"]') || {}).innerText?.replace(/\s+/g, ' ').slice(0, 120), largo: document.documentElement.scrollWidth <= innerWidth + 1, nomi: [...document.querySelectorAll('[data-sfida3838] [data-cpm="lista3838"]')].map(l => l.querySelectorAll('[data-g3838]').length) }; });
    if (r && !foto) { foto = true; s = r; if (process.env.FILM) { fs.mkdirSync(`${OUT}/film-${tag}`, { recursive: true }); const t0f = Date.now(); let k = 0; while (Date.now() - t0f < +process.env.FILM * 1000) { await pg.screenshot({ path: `${OUT}/film-${tag}/f${String(k++).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 80 }); } s.fotogrammi = k; s.durata = Date.now() - t0f; } else if (process.env.VIDEO) { /* VIDEO=n: n secondi a velocita' reale (screencast con l'ora di ogni fotogramma) → ${OUT}/${tag}.mp4 */
        const dir = `${OUT}/video-${tag}`; fs.mkdirSync(dir, { recursive: true }); const cdp = await ctx.newCDPSession(pg); const fr = [];
        cdp.on('Page.screencastFrame', async ev => { const k = fr.length; fs.writeFileSync(`${dir}/f${String(k).padStart(4, '0')}.jpg`, Buffer.from(ev.data, 'base64')); fr.push(ev.metadata.timestamp); try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch (e) {} });
        await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80, maxWidth: W * 2, maxHeight: H * 2, everyNthFrame: 1 }); await sleep(+process.env.VIDEO * 1000); await cdp.send('Page.stopScreencast'); await sleep(300);
        const lst = fr.map((t, i) => `file 'f${String(i).padStart(4, '0')}.jpg'\nduration ${Math.max(0.01, (fr[i + 1] || t + 0.1) - t).toFixed(3)}`).join('\n') + `\nfile 'f${String(fr.length - 1).padStart(4, '0')}.jpg'\n`;
        fs.writeFileSync(`${dir}/lista.txt`, lst); const { execFileSync } = await import('node:child_process');
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${dir}/lista.txt`, '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2,fps=25', '-pix_fmt', 'yuv420p', `${OUT}/${tag}.mp4`]);
        s.video = { fotogrammi: fr.length, secondi: +(fr[fr.length - 1] - fr[0]).toFixed(1) }; } await sleep(2500); fs.writeFileSync(`${OUT}/${tag}.png`, await pg.screenshot()); } } catch (e) {} }, 150);
  if (process.env.GIOCA) { for (let i = 0; i < 12; i++) { const t = await pg.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /Tienila per dopo/i.test(e.innerText) && e.getBoundingClientRect().width > 0); if (x) { x.click(); return true; } return false; }); if (!t) break; await sleep(700); }
    const v = await pg.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /Vivi la Settimana/i.test(e.innerText) && e.getBoundingClientRect().width > 0); if (x) { x.click(); return true; } return false; }); console.log('vivi la settimana', v); await sleep(1500); }
  if (process.env.GIOCA === '2') { console.log('playMatch', await pg.evaluate(() => window.__CPM_CAREER.playMatch())); await sleep(1000); }
  let strada = { passi: [] };
  for (let g = 0; g < 10; g++) { const r = await percorri707(pg, 'g3838', null); strada.passi.push(...(r.passi || [])); if (r.arrivo) break;
    /* l'intervista prima della partita: si risponde come farebbe chi gioca, poi si riprende la strada */
    for (let i = 0; i < 12 && await pg.evaluate(() => { const d = document.querySelector('[data-cpm=intervista231]'); if (!d) return false; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.getBoundingClientRect().width > 0).pop(); if (q) q.click(); return true; }); i++) await sleep(900);
    /* altre finestre di mezzo (procuratore, avvisi): il primo tasto della finestra in primo piano, come chi gioca senza pensarci */
    const alt = await pg.evaluate(() => { const e = document.elementFromPoint(innerWidth / 2, innerHeight * 0.75); let c = e; while (c && c !== document.body && getComputedStyle(c).position !== 'fixed') c = c.parentElement;
      if (!c || c === document.body) return null; const q = [...c.querySelectorAll('button')].filter(x => !x.disabled && x.getBoundingClientRect().width > 0 && !/Indietro|Chiudi/i.test(x.innerText)); const t = q.find(x => x.getBoundingClientRect().top > innerHeight * 0.5) || q[0]; if (t) { t.click(); return t.innerText.slice(0, 30); } return null; });
    strada.passi.push({ tasto: 'intervista' }, { tasto: 'finestra:' + alt }); await sleep(1500);
    if (!alt && process.env.GIOCA) { const ph = await pg.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null); if (!ph) { fs.writeFileSync(`${OUT}/${tag}-fermo${g}.png`, await pg.screenshot()); console.log('riprovo playMatch', await pg.evaluate(() => window.__CPM_CAREER.playMatch())); strada.passi.push({ tasto: 'riapro' }); await sleep(1200); } }
    if (!alt && TIPO) { const ph = await pg.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null); if (!ph) { await pg.evaluate(t => window.__CPM_CAREER.apriPartita('starter', t), TIPO); strada.passi.push({ tasto: 'riapro' }); await sleep(800); } } }
  clearInterval(guarda);
  console.log('strada', JSON.stringify((strada.passi || []).map(x => x.tasto || x.arrivo)).slice(0, 600));
  console.log('formazioni', JSON.stringify(s));
  let playing = -1; const t0 = Date.now(), viste = new Set();
  for (let i = 0; i < 240; i++) { const ph = await pg.evaluate(() => window.__CPM_PHASE()).catch(() => ''); viste.add(ph); if (ph === 'playing' || /^hl_/.test(ph)) { playing = Date.now() - t0; break; } await sleep(500); }
  fs.writeFileSync(`${OUT}/${tag}-fischio.png`, await pg.screenshot());
  try { const fr = await pg.evaluate(() => window.__FR3838 || []); if (fr.length) { const q = [...fr].sort((a, b) => a - b); const pc = k => q[Math.min(q.length - 1, Math.floor(q.length * k))].toFixed(0); const du = await pg.evaluate(() => window.__DUR3838 || [0, 0]); console.log('sigla durata', ((du[1] - du[0]) / 1000).toFixed(1), 's');console.log('regia fotogrammi', fr.length, '· mediana', pc(.5), 'ms · p95', pc(.95), 'ms · max', q[q.length - 1].toFixed(0), 'ms · sopra 50 ms', fr.filter(x => x > 50).length); } } catch (_e) {}
  console.log('fasi', [...viste].join(' > '), '· gioco dopo', playing, 'ms dall\'ingresso · errori', pe.length, pe.slice(0, 2).join(' | '));
  ec = s && s.sfida && s.largo && playing >= 0 && !pe.length ? 0 : 1;
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); console.log(ec ? 'FAIL' : 'PASS'); process.exit(ec);
