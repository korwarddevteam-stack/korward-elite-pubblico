/* SONDA (non guardiano): partita 2D all'intervallo. Ogni 150 ms legge i riquadri di intervallo1986, striscia918, linguette918
   e del pannello; scatta foto prima, durante e dopo la grafica. Uso: CPM_VP=360x640 CPM_FOTO=<dir> [CPM_TESTO=30] [CPM_FL=__CPM_NO_G...] node scalino-intervallo.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const vp = (process.env.CPM_VP || '360x640').split('x').map(Number), dir = process.env.CPM_FOTO || '/tmp/scal', testo = process.env.CPM_TESTO || null, fl = process.env.CPM_FL || '';
fs.mkdirSync(dir, { recursive: true });
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), err = [];
try {
  const page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, t, fl]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (fl) for (const k of fl.split(',')) window[k] = 1; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', String(t)); localStorage.setItem('cpm-match-speed', '2'); } catch (_e) {} }, [base, testo, fl]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  const foto = async n => { await page.screenshot({ path: `${dir}/${n}.png` }); };
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  for (let k = 0; k < 60; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break; await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(600); }
  await sleep(900); await premi('^Gioca la partita');
  const t0 = Date.now(); let f = '', m = 0, prima = false, visto = 0, dopo = 0; const righe = [];
  const leggi = () => page.evaluate(() => { const r = s => { const e = document.querySelector(`[data-cpm="${s}"]`); if (!e) return null; const q = e.getBoundingClientRect(); return [q.top | 0, q.bottom | 0, q.left | 0, q.right | 0]; };
    return { m: window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0, f: window.__CPM_PHASE && window.__CPM_PHASE(), ht: r('intervallo1986'), st: r('striscia918'), li: r('linguette918'), v2: r('vista2d') }; });
  while (Date.now() - t0 < 480000) {
    [f, m] = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0]);
    if (f === 'ended' || dopo > 30) break;
    if (m >= 42) { const s = await leggi(); righe.push(s); if (!prima && s.f === 'playing' && !s.ht) { prima = true; await foto('a-prima'); }
      if (s.ht) { visto++; if (visto === 4) await foto('b-durante'); if (visto === 12) await foto('c-durante2'); }
      else if (visto) { dopo++; if (dopo === 1) await foto('d-dopo'); }
      await sleep(150); continue; }
    await premi(f === 'hl_choose' ? 'rischi|sicura' : f === 'hl_result' ? '^(Continua|Avanti)' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua|Secondo tempo|Riprendi)'); await sleep(250);
  }
  fs.writeFileSync(`${dir}/righe.json`, JSON.stringify(righe));
  let pr = null; for (const s of righe) { const k = JSON.stringify([s.ht ? 1 : 0, s.st, s.li]); if (k !== pr) { console.log(s.m, s.f, 'ht', s.ht, 'st', s.st, 'li', s.li); pr = k; } }
  console.log('fine', f, m, 'visto', visto, 'errori', err.join(' | ') || 0);
} finally { await b.close(); srv.close(); }
