/* [giro 2986 · PO-3213] SONDA: fra due momenti dell'eroe, quanto si vede il campo 2D, quanto il nero, quanto l'attesa coi colori del club, quanto la scena.
   Partita vera di campionato, corpi 3D accesi, teatro d'apertura acceso, processore rallentato. Legge a ogni fotogramma chi sta sopra.
   Uso: node misura-2986.mjs [--rosso] · CPM_MODO=salienti|2d (2d) · CPM_CPU=4 · CPM_MOMENTI=3 · CPM_FILM=<cartella> salva i fotogrammi. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
export async function corsa({ rosso = false, rossoB = false, lontano = 0, modo = '2d', cpu = 4, momenti = 3, film = null, glb = true, vp = [384, 758], tetto = 480000, chiudi = true } = {}) {
  const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
  const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
  const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), errori = [];
  try {
    const page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
    await page.addInitScript(([s, r, g, rb, dl]) => { if (dl) window.__CPM_DL2986 = dl; if (rb) window.__CPM_NO_G2986B = true; window.__CPM_GLB = g; window.__CPM_G2794 = 1; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (r) window.__CPM_NO_G2986 = true;
      const T = window.__T2986 = []; /* tratti {k,ms,f,m} */ let u = 0; const W = window.requestAnimationFrame.bind(window);
      const chi = () => { const f = window.__CPM_PHASE && window.__CPM_PHASE(); if (!f || !/^(playing|hl_)/.test(f)) return null; const op = e => e ? +getComputedStyle(e).opacity : 0;
        const c = document.querySelector('[data-cut758]'), p = document.querySelector('[data-cpm="prima2756"]'), v = document.querySelector('[data-cpm="vista2d"]');
        if (c && op(c) > .5 && +getComputedStyle(c).zIndex > 1) return /gradient/.test(getComputedStyle(c).backgroundImage) ? 'colori' : 'nero';
        if (p && op(p) > .5) return 'colori'; return v ? 'campo' : 'scena'; };
      const giro = n => { W(giro); const k = chi(); if (k && u) { const f = window.__CPM_PHASE(), g = f === 'playing' ? 'gioco' : f === 'hl_intro' ? 'apertura' : 'azione', q = T[T.length - 1], m = window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0; if (q && q.k === k && q.g === g) { q.ms += n - u; q.m1 = m; } else T.push({ k, g, ms: n - u, t: Math.round(n), m0: m, m1: m }); } u = n; };
      W(giro); try { localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (_e) {} }, [base, rosso, glb, rossoB, lontano]);
    const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    for (let k = 0; k < 60; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break; await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(800); }
    await sleep(900); await premi(modo === 'salienti' ? '^Gioca solo i momenti salienti' : '^Gioca la partita');
    const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
    if (film) { fs.mkdirSync(film, { recursive: true }); let i = 0; const elenco = []; cdp.on('Page.screencastFrame', e => { const n = String(i++).padStart(5, '0') + '.jpg'; fs.writeFileSync(`${film}/${n}`, Buffer.from(e.data, 'base64')); elenco.push([n, e.metadata.timestamp]); fs.writeFileSync(`${film}/elenco.json`, JSON.stringify(elenco)); cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => {}); }); await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 60 }); }
    const t0 = Date.now(); let nd = 0, ulF = '';
    while (Date.now() - t0 < tetto) { const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); if (f === 'hl_choose' && ulF !== f) nd++; if (f === 'hl_result' && nd > momenti || f === 'ended') break; ulF = f;
      await premi(f === 'hl_choose' ? 'rischi|sicura' : f === 'hl_result' ? '^(Continua|Avanti)' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); await sleep(250); }
    const T = await page.evaluate(() => ({ t: window.__T2986, p: window.__CPM_P2986 || [] }));
    /* un passaggio = dal ritorno al gioco all'uscita dall'apertura */
    const pass = []; let c = null; for (const q of T.t) { if (q.ms < 1) continue; if (q.g === 'gioco') { if (!c || c.ap) { if (c) pass.push(c); c = { m0: q.m0, campo: 0, nero: 0, colori: 0, scenaGioco: 0, apertura: 0, seq: [] }; } } else if (q.g === 'apertura') { if (!c) continue; c.ap = 1; } else { if (c && c.ap) { pass.push(c); c = null; } continue; }
      if (!c) continue; c.m1 = q.m1; c.seq.push(`${q.g[0]}:${q.k} ${Math.round(q.ms)}`); if (q.k === 'scena') c[q.g === 'gioco' ? 'scenaGioco' : 'apertura'] += q.ms; else c[q.k] += q.ms; }
    const fasi = {}; for (const q of T.t) { const n = q.g + ':' + q.k; fasi[n] = Math.round((fasi[n] || 0) + q.ms); }
    return { fasi, tot: Object.values(fasi).reduce((x, y) => x + y, 0), finita: ulF, pass: pass.map(p => ({ ...p, campo: Math.round(p.campo), nero: Math.round(p.nero), colori: Math.round(p.colori), scenaGioco: Math.round(p.scenaGioco), apertura: Math.round(p.apertura) })), tiene: T.p, errori };
  } finally { if (chiudi) { await b.close(); srv.close(); } }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const o = { rosso: process.argv.includes('--rosso'), rossoB: process.argv.includes('--rosso-b'), modo: process.env.CPM_MODO || '2d', cpu: +(process.env.CPM_CPU || 4), momenti: +(process.env.CPM_MOMENTI || 3), film: process.env.CPM_FILM || null };
  const r = await corsa(o); console.log(JSON.stringify(o)); r.pass.forEach(p => console.log(`  ${p.m0}'-${p.m1}': campo ${p.campo} · colori ${p.colori} · nero ${p.nero} · 3D da guardare ${p.scenaGioco} · scena in apertura ${p.apertura}\n     ${p.seq.join(' | ')}`)); console.log(`  TOTALE ${r.tot} ms · passaggi ${r.pass.length} · ${JSON.stringify(r.fasi)}`); console.log('  tenute: ' + JSON.stringify(r.tiene)); if (r.errori.length) console.log('  ERRORI ' + r.errori.join(' · ')); process.exit(0); }
