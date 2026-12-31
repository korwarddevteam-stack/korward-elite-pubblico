#!/usr/bin/env node
/* [bug 31/12 · scene in fila] SONDA «settimana per settimana» (non guardiano). Antonio 31/12 10:55: «Evita che si accavallano scene 2D,
   schermate 3D, impulsi ecc. Rendi sequenziale accade spesso nello scorrimento del tempo» · 10:56 «Capita in continuazione».
   Gioco vero (?filo=1, niente cpmtest), telefono 412x915, dito vero (mouse.click). Il dito: conferma di «Simula» → Simula; finestra col velo
   in cima → una risposta (seme); scena a schermo intero → il suo tasto per andare avanti; Home → «Vivi la Settimana» / «Simula».
   A ogni fotogramma registra gli STRATI a schermo intero visibili (finestre .cpm-velo150, scene fisse, tela 3D in vista): «insieme» = due o
   piu' strati diversi visibili per piu' di 300 ms. Stampa ogni coppia con settimana e durata, e la sequenza degli strati.
   Uso: CPM_SALV=save-c177-s1w15.json CPM_DUR=480000 CPM_SEME=1 node settimane-3112.mjs   (CPM_LENTO=4 = telefono lento; CPM_OUT=file.json) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SALV = process.env.CPM_SALV || 'save-c177-s1w15.json', DUR = +(process.env.CPM_DUR || 300000), LENTO = +(process.env.CPM_LENTO || 1), SEME = +(process.env.CPM_SEME || 1);
const FL = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : {};
const srv = await startServer(), b = await launchBrowser();
const d = JSON.parse(fs.readFileSync(new URL('./fixtures/' + SALV, import.meta.url), 'utf8'));
const val = d['cpm-v3'] != null ? (typeof d['cpm-v3'] === 'string' ? d['cpm-v3'] : JSON.stringify(d['cpm-v3'])) : JSON.stringify(d.player ? d : { phase: 'career', player: d });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); const pg = await ctx.newPage(); await installCdnRoutes(pg);
const pe = []; pg.on('pageerror', e => { pe.push(String(e.message).slice(0, 160)); if (process.env.CPM_STACK) console.log('  ERRORE ' + String(e.stack || e.message).slice(0, 900)); });
if (LENTO > 1) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: LENTO }); }
/* CPM_FILM=<cartella>: fotogrammi dello schermo (screencast) con l'ora, e i tocchi in tocchi.txt, per il video prima/dopo */
const FILM = process.env.CPM_FILM; if (FILM) { fs.mkdirSync(FILM, { recursive: true }); const cdp2 = await ctx.newCDPSession(pg); let nf = 0; cdp2.on('Page.screencastFrame', f => { try { fs.writeFileSync(FILM + '/' + String(++nf).padStart(5, '0') + '_' + Math.round(f.metadata.timestamp * 1000) + '.jpg', Buffer.from(f.data, 'base64')); } catch (e) {} cdp2.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); }); await cdp2.send('Page.startScreencast', { format: 'jpeg', quality: 70, maxWidth: 412, maxHeight: 915 }); }
await pg.addInitScript(([v, fl]) => { if (!sessionStorage.getItem('s3112')) { localStorage.clear(); localStorage.setItem('cpm-v3', v); sessionStorage.setItem('s3112', '1'); } Object.assign(window, fl);
  window.__T3112 = { cur: '', t0: 0, ins: [], seq: [], sola: [], tap: 0 };
  window.__NATI3112 = new WeakMap(); const _mo3112 = new MutationObserver(() => { for (const e of document.querySelectorAll('.cpm-velo150,[data-cpm]')) if (!window.__NATI3112.has(e)) window.__NATI3112.set(e, performance.now()); }); document.addEventListener('DOMContentLoaded', () => _mo3112.observe(document.documentElement, { childList: true, subtree: true }));
  addEventListener('pointerdown', e => { window.__T3112.tap = performance.now(); try { const b = e.target.closest('button'); window.__T3112.tapT = b ? (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 30) : '(fuori dai tasti)'; } catch (_) {} }, true);
  /* [Antonio 31/12 13:43] «dopo la partita sembra che l'utente debba interagire con la schermata, ma poi all'improvviso compare la scena 3D»:
     uno strato a schermo intero che compare piu' di 1 s dopo l'ultimo tocco, sopra una schermata con tasti, e' una scena «partita da sola» */
  const tasti = () => [...document.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); if (r.width < 30 || r.height < 24 || r.bottom < 0 || r.top > innerHeight) return false; const t = document.elementFromPoint(r.left + r.width / 2, Math.min(r.top + r.height / 2, innerHeight - 1)); return t && b.contains(t) && !b.closest('.cpm-velo150,[data-pronta3441]'); /* i tasti di una finestra (anche mentre compare o sfuma) non sono la schermata toccabile */ }).map(b => (b.innerText || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 28)).filter(Boolean);
  const nome = e => e.tagName === 'CANVAS' ? 'tela3D' : (e.classList.contains('cpm-velo150') ? 'finestra:' + (((e.querySelector('[data-cpm="testa1266-titolo"],[data-cpm="finestra-titolo"],[data-titolo3112]') || {}).textContent || e.dataset.cpm || '').trim().slice(0, 30)) : (e.dataset.cpm || e.className.toString().slice(0, 20) || e.tagName));
  const strati = () => { const W = innerWidth, H = innerHeight, L = []; const presi = [];
    for (const e of document.querySelectorAll('body *')) { if (presi.some(p => p.contains(e))) continue; const cs = getComputedStyle(e); if (cs.position !== 'fixed' && e.tagName !== 'CANVAS') continue;
      const r = e.getBoundingClientRect(); if (r.width * r.height < W * H * 0.45 || r.bottom < H * 0.3 || r.top > H * 0.7) continue; if (e.closest('[data-pronta3441="attesa"]')) continue;
      let o = e, op = 1, vis = true; while (o && o !== document.documentElement) { const c = getComputedStyle(o); op *= +c.opacity; if (c.visibility === 'hidden' || c.display === 'none') vis = false; o = o.parentElement; } if (!vis || op < 0.08) continue;
      const bg = cs.backgroundColor, tr = !bg || bg === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(bg); if (e.tagName !== 'CANVAS' && tr && !e.classList.contains('cpm-velo150') && !e.querySelector('canvas') && e.children.length === 0) continue;
      if (e.tagName === 'CANVAS') { const cx = Math.min(Math.max(r.left + r.width / 2, 1), W - 1), cy = Math.min(Math.max(r.top + r.height / 2, 1), H - 1), t = document.elementFromPoint(cx, cy); if (!t || !(t === e || (t.closest && e.parentElement && e.parentElement.contains(t)))) continue; }
      presi.push(e); L.push(nome(e)); }
    if (presi.length < 2) return [...new Set(L)];
    /* uno strato conta solo se si VEDE: in almeno 4 punti di una griglia 5x9 sta nella pila prima del primo pezzo opaco (sfondo pieno, tela, immagine) */
    const opaco = e => { if (e.tagName === 'CANVAS' || e.tagName === 'IMG' || e.tagName === 'VIDEO') return true; const c = getComputedStyle(e); const m = c.backgroundColor.match(/rgba?\(([^)]+)\)/); if (c.backgroundImage && c.backgroundImage !== 'none') return true; if (!m) return false; const v = m[1].split(',').map(Number); return v.length < 4 || v[3] >= 0.9; };
    const visti = presi.map(() => 0);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { const st = document.elementsFromPoint((i + 0.5) * W / 5, (j + 0.5) * H / 9);
      const hit = new Set(); for (const e of st) { const k = presi.findIndex(p => p === e || p.contains(e)); if (k >= 0) hit.add(k); if (opaco(e)) break; } for (const k of hit) visti[k]++; }
    return [...new Set(L.filter((_, k) => visti[k] >= 4))]; };
  const g = () => { try { const S = window.__T3112, n = performance.now(); const k = strati().join(' + '); if (((S.fr = (S.fr | 0) + 1) % 6) === 0 && k === S.cur) { S.prima = tasti(); S.primaT = n; }
    if (k !== S.cur) { const nuovi = k ? k.split(' + ').filter(x => x && !S.cur.split(' + ').includes(x)) : [];
      if (nuovi.length && n - S.tap > 1000 && S.prima && S.prima.length && S.primaT > S.tap + 300 /* la schermata toccabile vista DOPO il tocco, non quella di prima */ && !window.__CPM_IN_PARTITA923) { let w = ''; try { const p = JSON.parse(localStorage.getItem('cpm-v3')); const q = p.player || p; w = 'S' + q.season + 'W' + q.week; } catch (e) {} const _el = [...document.querySelectorAll('.cpm-velo150')].pop(); const _nato = _el && window.__NATI3112.get(_el); S.sola.push({ nuovo: nuovi.join('+'), dopoTocco: Math.round(n - S.tap), toccato: S.tapT, nato: _nato ? Math.round(_nato - S.tap) : null, w, sopra: S.cur || 'schermata', tasti: S.prima.slice(0, 5) }); }
      const dt = n - S.t0; if (S.cur.includes(' + ') && dt > 300) { let w = ''; try { const p = JSON.parse(localStorage.getItem('cpm-v3')); const q = p.player || p; w = 'S' + q.season + 'W' + q.week; } catch (e) {} S.ins.push({ k: S.cur, ms: Math.round(dt), w }); }
      if (S.cur) { S.seq.push(S.cur + ' ' + Math.round(dt)); if (S.seq.length > 400) S.seq.shift(); } S.cur = k; S.t0 = n; } } catch (e) {} requestAnimationFrame(g); }; requestAnimationFrame(g); }, [val, FL]);
await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`, { waitUntil: 'load', timeout: 120000 });
try { await pg.locator('button').filter({ hasText: /^\s*Continua\b/i }).last().click({ timeout: 60000 }); } catch (e) {}
let rnd = SEME * 9301 + 49297; const r01 = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
const azioni = []; const t0 = Date.now(); let fermo = 0, ultimo = '', foto = 0, ultimaFoto = '', salW = '', salFatto = 0;
const dito = async (dal) => pg.evaluate((dal) => {
  const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return false; const x = r.left + r.width / 2, y = Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1); if (y < 0 || y > innerHeight) return false; const t = document.elementFromPoint(x, y); return t && (t === e || e.contains(t)); };
  const pos = e => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40) }; };
  const si = document.querySelector('[data-cpm="simconf-si"]'); if (si) return pos(si);
  const bt = root => [...root.querySelectorAll('button')].filter(b => !b.disabled && b.getBoundingClientRect().width > 8);
  const vs = [...document.querySelectorAll('.cpm-velo150')].filter(e => getComputedStyle(e).opacity > 0.5 && e.getBoundingClientRect().width > 50);
  if (vs.length) { const v = vs[vs.length - 1]; const B = bt(v).filter(b => !/tienila|per dopo|^\s*(✕|×)\s*$/i.test(b.innerText || '')); if (B.length) return { scelta: B.map(b => (b.innerText || '').trim().slice(0, 30)), ...pos(B[0]) }; }
  const all = bt(document).filter(vis); const pr = [/^salta( la scena| tutto)?\b|^continua|^avanti|^prosegui|^fine\b|^chiudi|^torna|^ok\b|^inizia|^avvia|^entra|^vai\b/i, /simula/i, /^vivi la settimana/i, /^gioca/i];
  const H = bt(document).filter(b => /simula/i.test(b.innerText || '') && !b.closest('[aria-hidden="true"]') && getComputedStyle(b).visibility !== 'hidden'); const viv = all.find(b => /^(vivi la settimana|avanza settimana|vai alla settimana)/i.test((b.innerText || '').trim()));
  const lato = b => { const r = b.getBoundingClientRect(); return r.left > innerWidth * 0.6 && r.top > innerHeight * 0.78; };
  const scena = all.find(b => !lato(b) && pr[0].test((b.innerText || '').trim()) && !/salta verso|torna alla home/i.test(b.innerText || ''));
  if (H.length && !viv && !dal) return pos(H[0]); if (scena && !viv) return pos(scena); if (viv) return pos(viv); if (scena) return pos(scena);
  const any = all.find(b => /simula|vivi|continua|avanti|^gioca/i.test((b.innerText || '').trim())); if (any) return pos(any);
  const basso = all.filter(b => { const r = b.getBoundingClientRect(); const t = (b.innerText || '').trim(); return r.top > innerHeight * 0.7 && r.width > innerWidth * 0.4 && !/^(adesso|tu|squadra|affari)$/i.test(t) && !/salta verso|prima squadra$|nazionale$/i.test(t); }).sort((p, q) => q.getBoundingClientRect().width - p.getBoundingClientRect().width);
  if (basso.length) return pos(basso[0]);
  const th = all.find(b => /torna alla home/i.test(b.innerText || '')); if (th) return pos(th);
  return { x: innerWidth / 2, y: innerHeight * 0.55, t: '(tocco al centro)' }; }, dal);
const stato = async () => pg.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')); const q = p.player || p; return 'S' + q.season + 'W' + q.week + (q.weekLived ? 'v' : ''); } catch (e) { return '?'; } });
const inizio = await stato();
while (Date.now() - t0 < DUR) {
  { const st0 = await stato(); if (st0 !== salW) { salW = st0; salFatto = 0; } }
  /* CPM_FINO=n: si ferma n s dopo che e' cominciata (vissuta) una settimana successiva a quella di partenza: la misura dipende da cosa si
     e' giocato, non da un tempo fisso (sul banco del treno, carico, 200 s non bastavano a finire la partita) */
  if (process.env.CPM_FINO) { const m0 = /S(\d+)W(\d+)/.exec(inizio), m1 = /S(\d+)W(\d+)(v?)/.exec(salW); if (m0 && m1 && (+m1[1] * 100 + +m1[2]) > (+m0[1] * 100 + +m0[2]) && m1[3]) { if (!globalThis.__fino3112) globalThis.__fino3112 = Date.now(); else if (Date.now() - globalThis.__fino3112 > +process.env.CPM_FINO * 1000) break; } }
  if (salFatto < 2) { const p = await pg.evaluate(t => { const b = [...document.querySelectorAll('button')].find(b => (b.innerText || '').trim().toLowerCase() === t && b.getBoundingClientRect().width > 8); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, salFatto ? '2×' : 'salienti'); if (p) { await pg.mouse.click(p.x, p.y); salFatto++; await sleep(500); continue; } }
  let a = null; try { a = await dito(process.env.CPM_DAL ? true : r01() < 0.12); } catch (e) {}
  if (a) { let x = a.x, y = a.y, t = a.t; if (a.scelta && a.scelta.length > 1) { const i = Math.floor(r01() * a.scelta.length); const p = await pg.evaluate(i => { const vs = [...document.querySelectorAll('.cpm-velo150')].filter(e => getComputedStyle(e).opacity > 0.5); const v = vs[vs.length - 1]; const B = [...v.querySelectorAll('button')].filter(b => !b.disabled && b.getBoundingClientRect().width > 8 && !/tienila|per dopo|^\s*(✕|×)\s*$/i.test(b.innerText || '')); const e = B[i]; if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: (e.innerText || '').trim().slice(0, 40) }; }, i); if (p) ({ x, y, t } = p); }
    if (FILM) fs.appendFileSync(FILM + '/tocchi.txt', Date.now() + ' ' + String(t).replace(/\s+/g, ' ').slice(0, 40) + '\n');
    await pg.mouse.click(x, y); const s = await stato(); azioni.push(s + ' ' + t); if (azioni.length > 400) azioni.shift(); if (s + t === ultimo) fermo++; else fermo = 0; ultimo = s + t; }
  if (process.env.CPM_FOTO && foto < 12) { const k = await pg.evaluate(() => window.__T3112.cur); if (k.includes(' + ') && k !== ultimaFoto) { ultimaFoto = k; await pg.screenshot({ path: process.env.CPM_FOTO + '-insieme-' + (++foto) + '.png' }); console.log('  FOTO ' + foto + ': ' + k); } }
  if (fermo > 25) { console.log('  FERMO su: ' + ultimo); if (process.env.CPM_FOTO) await pg.screenshot({ path: process.env.CPM_FOTO + '-fermo.png' }); fermo = 0; }
  await sleep(+(process.env.CPM_PAUSA || 600) + Math.floor(r01() * 700)); }
const fine = await stato(); const T = await pg.evaluate(() => window.__T3112);
const ins = T.ins; const gruppi = {}; for (const x of ins) { const k = x.k; (gruppi[k] = gruppi[k] || []).push(x.w + ' ' + x.ms + ' ms'); }
console.log(`settimane-3112 ${SALV} seme ${SEME}: da ${inizio} a ${fine} · tocchi ${azioni.length ? '…' : 0} · strati insieme ${ins.length}${pe.length ? ' · errori ' + pe.slice(0, 3).join(' | ') : ''}`);
for (const [k, v] of Object.entries(gruppi)) console.log(`  INSIEME «${k}» ×${v.length}: ${v.slice(0, 6).join(' · ')}`);
console.log('  ultime azioni: ' + azioni.slice(-10).join(' | '));
console.log(`  SCENE PARTITE DA SOLE sopra una schermata con tasti: ${T.sola.length}`); for (const x of T.sola) console.log(`    ${x.w} «${x.nuovo}» ${x.dopoTocco} ms dopo il tocco su «${x.toccato}» (nel documento da ${x.nato} ms), sopra «${x.sopra}» coi tasti [${x.tasti.join(' | ')}]`);
if (process.env.CPM_OUT) fs.writeFileSync(process.env.CPM_OUT, JSON.stringify({ SALV, SEME, inizio, fine, ins, seq: T.seq, azioni, pe }, null, 1));
await b.close(); srv.close();
