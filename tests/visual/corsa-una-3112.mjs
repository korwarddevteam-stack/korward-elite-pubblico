#!/usr/bin/env node
/* [bug 31/12, Antonio «Evita che si accavallano scene 2D, schermate 3D, impulsi ecc. Rendi sequenziale accade spesso nello scorrimento del tempo»]
   GUARDIANO: DURANTE «SALTA VERSO» NIENTE SI ACCAVALLA. Gioco vero (senza ?cpmtest, scene e finestre accese come sul telefono), salvataggi veri:
   si tocca «Salta verso» e si sceglie quante settimane, poi a ogni fotogramma si contano gli strati che coprono lo schermo (finestre col velo,
   scene, tele 3D) visibili davvero (visibility, opacita' composta >= 0,08).
   VERDE: nessun «lampo» (una finestra a schermo per meno di 600 ms mentre la corsa scorre) e mai due strati insieme per piu' di 300 ms; la corsa
   finisce e torna il tasto «Salta verso» o una scelta da fare. ROSSO (CPM_ROSSO=1, __CPM_NO_GACC3112 + __CPM_NO_GSPO3112): i lampi devono comparire e la riga dello spogliatoio perde cosa era successo.
   Uso: npm run corsa-una-3112 (verde + rosso) · CPM_SALV=a.json,b.json · CPM_LENTO=4 macchina lenta. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', SALV = (process.env.CPM_SALV || 'save-c177-s5w20.json,save-c177-s1w15.json').split(','), LENTO = +(process.env.CPM_LENTO || 1), DUR = +(process.env.CPM_DUR || 16000);
const srv = await startServer(), b = await launchBrowser(); const esiti = []; let lampiTot = 0, doppiTot = 0, righeTot = 0, muteTot = 0, finite = 0, giudicate = 0;
for (const f of SALV) {
  const d = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url), 'utf8'));
  const val = d['cpm-v3'] != null ? (typeof d['cpm-v3'] === 'string' ? d['cpm-v3'] : JSON.stringify(d['cpm-v3'])) : JSON.stringify(d.player ? d : { phase: 'career', player: d });
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); const pg = await ctx.newPage(); await installCdnRoutes(pg);
  const pe = []; pg.on('pageerror', e => pe.push(String(e.message).slice(0, 120)));
  if (LENTO > 1) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: LENTO }); }
  await pg.addInitScript(([v, r]) => { if (!sessionStorage.getItem('c3112')) { localStorage.clear(); localStorage.setItem('cpm-v3', v); sessionStorage.setItem('c3112', '1'); } if (r) { window.__CPM_NO_GACC3112 = 1; window.__CPM_NO_GSPO3112 = 1; }
    window.__S3112 = { on: false, cur: '', t0: 0, lampi: [], doppi: [] };
    const strati = () => { const W = innerWidth, H = innerHeight, L = [];
      for (const e of document.querySelectorAll('.cpm-velo150,[data-cpm],canvas')) { const cs = getComputedStyle(e); if (cs.position !== 'fixed' && e.tagName !== 'CANVAS') continue; if (e.tagName !== 'CANVAS' && !e.classList.contains('cpm-velo150') && !/scelta2569|impegno863|infermeria1018|autografi883|spogliatoio854|riunione2789|firma1019|discorso2588|intervista231/.test(e.dataset.cpm || '')) continue;
        const r = e.getBoundingClientRect(); if (r.width * r.height < W * H * 0.3) continue; if (e.closest('[data-pronta3441="attesa"]')) continue;
        let o = e, op = 1, vis = true; while (o && o !== document.documentElement) { const c = getComputedStyle(o); op *= +c.opacity; if (c.visibility === 'hidden' || c.display === 'none') vis = false; o = o.parentElement; } if (!vis || op < 0.08) continue;
        if (e.tagName === 'CANVAS') { const cx = Math.min(Math.max(r.left + r.width / 2, 1), W - 1), cy = Math.min(Math.max(r.top + r.height / 2, 1), H - 1), t = document.elementFromPoint(cx, cy); if (t !== e) continue; }
        L.push(e.dataset.cpm || (e.closest('[data-cpm]') || {}).dataset?.cpm || e.tagName); }
      return [...new Set(L)]; };
    const g = () => { try { const S = window.__S3112, n = performance.now(), corsa = !!document.querySelector('[data-cpm="salta1013-corsa"],[data-cpm="ferma2794"]'); const L = strati(), k = L.join(' + ');
      if (k !== S.cur) { const dt = n - S.t0; if (S.cur && S.wasCorsa && !S.cur.includes(' + ') && dt < 600) S.lampi.push(S.cur + ' ' + Math.round(dt) + ' ms'); if (S.cur.includes(' + ') && dt > 300) S.doppi.push(S.cur + ' ' + Math.round(dt) + ' ms'); S.cur = k; S.t0 = n; S.wasCorsa = corsa; } else if (corsa) S.wasCorsa = true; } catch (e) {} requestAnimationFrame(g); }; requestAnimationFrame(g); }, [val, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`, { waitUntil: 'load', timeout: 120000 });
  const tocca = async re => { const p = await pg.evaluate(s => { const x = [...document.querySelectorAll('button')].find(b => new RegExp(s, 'i').test((b.innerText || '').replace(/\s+/g, ' ').trim()) && b.getBoundingClientRect().width > 8); if (!x) return null; x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, re); if (p) await pg.mouse.click(p.x, p.y); return !!p; };
  let ok = false; try { await pg.locator('button').filter({ hasText: /^\s*Continua\b/i }).last().click({ timeout: 60000 }); for (let i = 0; i < 40 && !(ok = await pg.evaluate(() => [...document.querySelectorAll('button')].some(b => /salta verso/i.test(b.innerText || '')))); i++) await sleep(500); } catch (e) {}
  if (!ok || !(await tocca('salta verso'))) { console.log(`  ${f}: «Salta verso» non trovato · NON GIUDICATA`); esiti.push(f + ' non giudicata'); await ctx.close(); continue; }
  await sleep(1200); const q = await tocca('^4$') || await tocca('^3$') || await tocca('^2$') || await tocca('^fino alla');
  const t0 = Date.now(); let fine = false; await sleep(1500);
  while (Date.now() - t0 < DUR) { fine = await pg.evaluate(() => !document.querySelector('[data-cpm="salta1013-corsa"],[data-cpm="ferma2794"]') && !/\bIn pausa\b/.test(document.body.innerText) || (window.__S3112.cur && !window.__S3112.cur.includes(' + ') && performance.now() - window.__S3112.t0 > 1500));/* oppure la corsa aspetta una tua risposta con UNA finestra a schermo */ if (fine) break; await sleep(250); }
  await sleep(1500);
  const S = await pg.evaluate(() => ({ lampi: window.__S3112.lampi, doppi: window.__S3112.doppi, dopo: [...document.querySelectorAll('button')].some(b => /salta verso|vivi la settimana|gioca vs|avvia/i.test(b.innerText || '')) || !!document.querySelector('.cpm-velo150'), dec: (document.body.innerText.match(/DA DECIDERE · 1 DI (\d+)/i) || [])[1] || 0, testo: document.body.innerText.slice(0, 2500), risposte: [...document.querySelectorAll('[data-cpm="salta1013-scelte"]')].map(e => e.textContent.replace(/\s+/g, ' ')).join(' / ').slice(0, 900) }));
  if (process.env.CPM_FOTO) await pg.screenshot({ path: process.env.CPM_FOTO + '-' + f + '.png' });
  /* [bug 31/12] ogni riga «Ho risposto io» dice cosa era successo E la risposta («titolo: risposta»): prima lo spogliatoio lasciava solo il tasto */
  await tocca('fermato|com.è andata'); await sleep(1500);
  const R = await pg.evaluate(() => [...document.querySelectorAll('[data-cpm="salta1013-scelte"] div > div')].map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean));
  const mute = R.filter(t => !/^Sett\. \d+ · .+: .+/.test(t)); righeTot += R.length; muteTot += mute.length;
  console.log(`  ${f}: righe nel riepilogo ${R.length}${mute.length ? ' · senza cosa era successo: ' + mute.join(' | ') : ''}`);
  if (process.env.CPM_TESTO) console.log('RIEPILOGO', (await pg.evaluate(() => document.body.innerText.slice(0, 3000))).replace(/\n+/g, ' | ').replace(/^.*?Adesso/, ''));
  if (0) console.log(S.testo.replace(/\n+/g, ' | '));
  giudicate++; if (fine) finite++; lampiTot += S.lampi.length; doppiTot += S.doppi.length;
  console.log(`  ${f}: scelta ${q ? 'fatta' : 'no'} · corsa finita ${fine} · lampi ${S.lampi.length}${S.lampi.length ? ' (' + S.lampi.slice(0, 4).join(' · ') + ')' : ''} · doppi ${S.doppi.length}${S.doppi.length ? ' (' + S.doppi.slice(0, 3).join(' · ') + ')' : ''} · dopo la corsa si va avanti ${S.dopo} · da decidere ${S.dec}${pe.length ? ' · errori ' + pe.slice(0, 2) : ''}`);
  if (!S.dopo) esiti.push(f + ' nessun tasto dopo la corsa'); if (pe.length) esiti.push(f + ' errori di pagina');
  await ctx.close();
}
await b.close(); srv.close();
const pass = ROSSO ? (lampiTot > 0 && muteTot > 0) : (giudicate === SALV.length && finite === giudicate && lampiTot === 0 && doppiTot === 0 && righeTot > 0 && muteTot === 0 && !esiti.length);
console.log(`${pass ? '✅ PASS' : '❌ FAIL'} corsa-una-3112 [${ROSSO ? 'rosso' : 'verde'}] · salvataggi ${giudicate}/${SALV.length} · corse finite ${finite} · lampi ${lampiTot} · doppi ${doppiTot} · righe riepilogo ${righeTot} (senza cosa era successo ${muteTot})${esiti.length ? ' · ' + esiti.join(' · ') : ''}`);
process.exit(pass ? 0 : 1);
