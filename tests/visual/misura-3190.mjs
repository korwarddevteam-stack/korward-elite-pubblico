/* SONDA: quanto si muove la schermata della partita 2D (telefono). A ogni fotogramma del gioco fluido (campo 2D in vista) legge i riquadri etichettati
   e il campo disegnato; scrive ogni cambio di posizione o altezza. Partita di campionato vera, intera, senza corpi 3D.
   Uso: node misura-3190.mjs · CPM_VP=384x758 · CPM_TESTO=30 · CPM_ROSSO=1 · CPM_FOTO=<cartella> · CPM_MIN=<minuto di fine, 90> · CPM_FILO=0|1 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
export async function corsa({ vp = [384, 758], testo = null, scala = 0/* % del testo del telefono */, rosso = false, no3192 = false, foto = null, fine = 90, filo = '1', vel = 1, tetto = 420000 } = {}) {
  const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
  const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
  const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), errori = [];
  try {
    const page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
    await page.addInitScript(([s, r, t, v, sc, n92]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_REC = true; if (r) window.__CPM_NO_G3190 = true; if (n92) window.__CPM_NO_G3192 = true; if (sc) { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${sc}%!important;text-size-adjust:${sc}%!important}`; const met = () => { if (document.head) document.head.appendChild(st); else requestAnimationFrame(met); }; met(); }
      try { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', String(t)); localStorage.setItem('cpm-match-speed', String(v)); } catch (_e) {}
      const R = window.__R3190 = { q: 0, ev: [], ini: null, ms: 0, testi: [], sopra: 0, fuori: 0 }; let P = null, u = 0; const W = window.requestAnimationFrame.bind(window);
      const giro = n => { W(giro); try { const f = window.__CPM_PHASE && window.__CPM_PHASE(), v2 = document.querySelector('[data-cpm="vista2d"]'); const att = f === 'hl_intro' && document.querySelector('[data-cpm="com661"]') && document.querySelector('[data-cpm="campo2d"]');/* il campo resta in vista mentre la scena 3D si prepara (giro 2986) */ if ((f !== 'playing' && !att) || !v2) { P = null; u = 0; return; }
        const o = {}, H = innerHeight; for (const e of document.querySelectorAll('[data-cpm]')) { const k = e.getAttribute('data-cpm'); if (o[k]) continue; const c = e.getBoundingClientRect(); if (c.height < 2 || c.width < 2 || c.bottom < 0 || c.top > H) continue; const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none') continue; o[k] = [Math.round(c.top), Math.round(c.bottom), Math.round(c.left), Math.round(c.right)]; }
        const cv = v2.querySelector('canvas'); if (cv) { const c = cv.getBoundingClientRect(), z = window.__CPM_CAMPO19 || {}; o['#tela'] = [Math.round(c.top), Math.round(c.bottom), 0, 0]; o['#porta'] = [z.porta | 0, z.b12 | 0, 0, 0]; }
        R.q++; for (const k of ['striscia', 'striscia918', 'linguette918', 'val1373', 'voto-barra', 'testa3190', 'voce23', 'com661', 'campo2d']) if (o[k]) (R.dove = R.dove || {})[k + ' ' + o[k].join()] = 1; if (att) R.att = (R.att | 0) + 1; R.tetto = window.__CPM_T3190; if (u) R.ms += n - u; u = n; const m = window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0; if (!R.ini) R.ini = o;
        const tx = document.querySelector('[data-cpm="com661-testo"]'); const T = tx ? tx.innerText : ''; if (T && R.testi[R.testi.length - 1] !== T) R.testi.push(T);
        { const c = o.com661, t = o['com661-testo'], q = o.campo2d; if (c && q && c[0] < q[1] - 1) R.sopra++; if (c && t && t[1] > c[1] + 1) R.fuori++; }
        if (P) { for (const k of new Set([...Object.keys(P), ...Object.keys(o)])) { const a = P[k], c = o[k]; if (!a || !c) R.ev.push({ m, t: Math.round(n), k, c: a ? 'via' : 'nasce', r: a || c }); else if (Math.abs(a[0] - c[0]) > 1 || Math.abs(a[1] - c[1]) > 1 || Math.abs(a[2] - c[2]) > 1 && /voto-barra/.test(k)) R.ev.push({ m, t: Math.round(n), k, c: 'muove', d: [c[0] - a[0], c[1] - a[1]], r: c }); } }
        P = o; } catch (e) { R.err = String(e.message); } }; W(giro); }, [base, rosso, testo, vel, scala, no3192]);
    const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=${filo}`, { waitUntil: 'load', timeout: 120000 });
    for (let k = 0; k < 60; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break; await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(600); }
    await sleep(900); await premi('^Gioca la partita');
    if (foto) fs.mkdirSync(foto, { recursive: true });
    const t0 = Date.now(); let n = 0, ul = '', f = '', m = 0;
    while (Date.now() - t0 < tetto) { [f, m] = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0]); if (f === 'ended' || m >= fine) break;
      if (foto && f === 'playing' && n < 60) { const k = await page.evaluate(() => { const o = document.querySelector('[data-cpm="com661-testo"]'); return (o ? o.innerText : '') + '|' + [...document.querySelectorAll('[data-cpm]')].map(e => e.dataset.cpm).join().length; }); if (k !== ul) { ul = k; await page.screenshot({ path: `${foto}/${String(n++).padStart(2, '0')}-${m}.jpg`, type: 'jpeg', quality: 60 }); } }
      await premi(f === 'hl_choose' ? 'rischi|sicura' : f === 'hl_result' ? '^(Continua|Avanti)' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); await sleep(200); }
    return { ...(await page.evaluate(() => window.__R3190)), fase: f, minuto: m, errori };
  } finally { await b.close(); srv.close(); }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = await corsa({ vp: (process.env.CPM_VP || '384x758').split('x').map(Number), testo: process.env.CPM_TESTO || null, rosso: !!process.env.CPM_ROSSO, foto: process.env.CPM_FOTO || null, fine: +(process.env.CPM_MIN || 90), filo: process.env.CPM_FILO || '1' });
  console.log(`fotogrammi ${r.q} · ${Math.round(r.ms / 1000)} s di gioco fluido · fase ${r.fase} ${r.minuto}' · errori ${r.errori.join(' | ') || 0} ${r.err || ''}`);
  console.log('tetto ' + JSON.stringify(r.tetto)); console.log('all\'inizio: ' + Object.entries(r.ini || {}).map(([k, v]) => k + ' ' + v[0] + '-' + v[1]).join(' · '));
  const S = {}; for (const e of r.ev) { const s = S[e.k] = S[e.k] || { nasce: 0, via: 0, muove: 0, max: 0, h: new Set() }; s[e.c]++; if (e.d) s.max = Math.max(s.max, Math.abs(e.d[0]), Math.abs(e.d[1])); s.h.add(e.r[0] + '-' + e.r[1]); }
  for (const [k, s] of Object.entries(S)) console.log(`  ${k}: nasce ${s.nasce} · via ${s.via} · si muove ${s.muove} (max ${s.max} px) · ${[...s.h].slice(0, 14).join(' ')}`);
  fs.writeFileSync(process.env.CPM_OUT || '/tmp/v/m3190.json', JSON.stringify(r)); process.exit(0);
}
