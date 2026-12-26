/* [giro 2794 · PO-3021, Antonio 25/12 «più moderna, fruibile e usabile… tutto molto logico», scheda «Il filo, tutto subito»] INTERFACCIA «IL FILO».
   Cinque salvataggi veri (primo giorno, Primavera a metà, pro con partita chiave, pro senza partita, contratto in scadenza) a 384x758 e a 360x640 col testo grande.
   VERDE: (A) quattro schede: Adesso, Tu, Squadra, Affari; (B) la prossima mossa (tasto bianco) è tutta in vista in basso in OGNI scheda e in ogni
   schermata aperta da una porta; (C) in Adesso una cosa sola da decidere, in testa, sopra tutto il resto; «Ci penso dopo» porta alla successiva e
   alla fine si può riprendere; (D) il filo della stagione è in cima con la settimana di adesso in vista; (E) ogni porta apre una schermata col suo
   titolo e «‹» torna alla scheda; (F) tasti dell'interfaccia nuova alti almeno 44 px, nessuno scorrimento di lato, nessun nome vecchio delle schede
   (Agente, Ufficio, Home) nei testi in vista; nessun errore di pagina. ROSSO CPM_ROSSO=1 (interruttore spento, com'è di suo): A, B, C e D cadono e
   nessun pezzo del filo è nella pagina: chi non accende niente gioca come prima. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1' || process.argv.includes('--rosso');
const leggi = n => { const j = JSON.parse(fs.readFileSync(new URL(`./fixtures/${n}.json`, import.meta.url))); return j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; };
const con = (n, f) => { const s = leggi(n); s.player.coachPactSeason = s.player.season; s.player.tutorialDone = true; if (f) f(s.player); return s; };
const CASI = [['primo giorno', con('primo-giorno-1644')], ['Primavera', con('save-c177-s1w15')], ['partita chiave', con('save-1540-partita-chiave')], ['senza partita', con('save-1541-sett35')], ['rinnovo', con('rinnovo-2718')]];
const VISTE = [[384, 758, ''], [360, 640, '30']], SCHEDE = ['adesso', 'tu', 'squadra', 'affari'];
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); const cad = {}, righe = []; let scelte = 0, porte = 0;
const cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
const lavori = VISTE.flatMap(v => CASI.map(c => [v, c])); let i = 0;
/* tutto quello che si giudica su una schermata, letto in un colpo solo */
const guarda = page => page.evaluate(() => { const q = s => document.querySelector(s), R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null; };
  const g = q('[data-cpm="gioca2794"]'), rg = R(g), sopra = rg && document.elementFromPoint((rg[0] + rg[2]) / 2, (rg[1] + rg[3]) / 2);
  const filo = q('[data-cpm="filo2794"]'), ora = filo && filo.querySelector('[aria-current]'), nomi = new Set(), w = document.createTreeWalker(document.body, 4); let x;
  while ((x = w.nextNode())) { const p = x.parentElement; if (/\b(Agente|Ufficio|Home)\b/.test(x.data) && p.offsetParent && !p.closest('.cpm-sr,script,style')) nomi.add(x.data.trim().slice(0, 60)); }
  return { schede: [...document.querySelectorAll('.cpm-nav-tabs button')].map(e => e.innerText.trim().toLowerCase()), gioca: rg, libero: !!(sopra && g.contains(sopra)), nav: R(q('.cpm-nav-tabs')), filo: R(filo), ora: R(ora),
    momenti: document.querySelectorAll('[data-cpm="momento2794"]').length, mom: R(q('[data-cpm="momento2794"]')), dopo: !!q('[data-cpm="momento2794-dopo"]'), riprendi: !!q('[data-cpm="riprendi2794"]'),
    porte: [...document.querySelectorAll('[data-porta]')].map(e => e.dataset.porta), dietro: R(q('[data-cpm="dietro2794"]')), titolo: (q('[data-cpm="testa2794"]') || {}).innerText || '',
    bassi: [...document.querySelectorAll('[data-cpm$="2794"],[data-porta]')].filter(e => e.tagName === 'BUTTON' && R(e) && e.getBoundingClientRect().height < 43.5).map(e => (e.dataset.cpm || e.dataset.porta) + ' ' + Math.round(e.getBoundingClientRect().height)),
    pezzi: document.querySelectorAll('[data-cpm*="2794"]').length, lato: document.documentElement.scrollWidth - innerWidth, nomi: [...nomi] }; });
const scheda = (page, k) => page.evaluate(k => { const e = document.querySelectorAll('.cpm-nav-tabs button')[k]; if (e) e.click(); }, k);
const op = async () => { while (i < lavori.length) { const [[W, H, T], [nome, save]] = lavori[i++]; const id = `${nome} ${W}x${H}${T ? ' testo ' + T : ''}`;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('errori', id + ': ' + String(e.message).slice(0, 120)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; if (!r) window.__CPM_G2794 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } if (t) localStorage.setItem('cpm-testo-grande', t); } catch (e) {} }, [save, ROSSO, T]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button'); }, null, { timeout: 60000, polling: 300 });
  await sleep(2500);
  const giudica = async dove => { const m = await guarda(page), qui = id + ' · ' + dove;
    if (m.schede.join() !== SCHEDE.join()) cade('A', `${qui}: schede ${m.schede.join(', ')}`);
    if (!(m.gioca && m.libero && m.nav && m.gioca[1] > H / 2 && m.gioca[3] <= m.nav[1] + 1)) cade('B', `${qui}: prossima mossa ${JSON.stringify(m.gioca)} libera ${m.libero} sopra le schede ${JSON.stringify(m.nav)}`);
    if (m.lato > 1) cade('F', `${qui}: scorre di lato ${m.lato}`); if (!ROSSO && m.bassi.length) cade('F', `${qui}: bassi ${m.bassi.join(', ')}`); if (!ROSSO && m.nomi.length) cade('F', `${qui}: nomi vecchi ${JSON.stringify(m.nomi)}`); return m; };
  let m = await giudica('adesso'); if (ROSSO && m.pezzi) cade('spento', `${id}: ${m.pezzi} pezzi del filo a interruttore spento`);
  if (!(m.filo && m.filo[1] < 40 && m.ora && m.ora[0] >= 0 && m.ora[2] <= W)) cade('D', `${id}: filo ${JSON.stringify(m.filo)} adesso ${JSON.stringify(m.ora)}`);
  /* [giro 3005] sopra la scelta stanno solo la testata e la riga «Sostieni · Problemi e idee», chiesta da Antonio il 26/12: la riga si toglie dal conto, il limite della testata resta 30% */
  const riga3005 = await page.evaluate(() => { const e = document.querySelector('[data-cpm="servizi3005"]'); return e ? Math.min(66, Math.round(e.getBoundingClientRect().height) + 10) : 0; });
  let n = 0; while (m.dopo && n < 12) { if (m.momenti !== 1 || !(m.mom && m.mom[1] - riga3005 < H * 0.3)) cade('C', `${id}: ${m.momenti} momenti, in testa a ${m.mom && m.mom[1]}`); n++; await page.evaluate(() => document.querySelector('[data-cpm="momento2794-dopo"]').click()); await sleep(250); m = await guarda(page); }
  scelte += n; if (n && !m.riprendi) cade('C', `${id}: ${n} scelte lasciate e nessun «Riprendi»`); if (ROSSO && !m.momenti) cade('C', id + ': nessun momento');
  if (!ROSSO) for (const k of [1, 2, 3]) { await scheda(page, k); await sleep(350); const s = await giudica(SCHEDE[k]);
    if (!s.porte.length) cade('E', `${id}: ${SCHEDE[k]} senza porte`);
    for (const p of s.porte) { await page.evaluate(p => document.querySelector(`[data-porta="${p}"]`).click(), p); await sleep(450); porte++; const d = await giudica(SCHEDE[k] + ' › ' + p);
      if (!d.dietro || !d.titolo.trim()) cade('E', `${id}: ${p} senza titolo o ritorno`); else { await page.evaluate(() => { const e = document.querySelector('[data-cpm="dietro2794"]'); (e.tagName === 'BUTTON' ? e : e.querySelector('button')).click(); }); await sleep(300); const t = await guarda(page); if (t.porte.join() !== s.porte.join()) cade('E', `${id}: da ${p} non si torna a ${SCHEDE[k]}`); }
      if (!(await page.evaluate(p => !!document.querySelector(`[data-porta="${p}"]`), p))) { await scheda(page, k); await sleep(350); } } }
  righe.push(`  ${id}: ${n} scelte una alla volta`); await page.close(); } };
await Promise.all([op(), op(), op()]); await b.close(); srv.close();
righe.sort().forEach(x => console.log(x)); for (const k in cad) [...new Set(cad[k])].slice(0, 12).forEach(t => console.log(`  ✗ ${k} ${t}`));
const ok = ROSSO ? ['A', 'B', 'C', 'D'].every(k => cad[k]) && !cad.errori && !cad.spento : !Object.keys(cad).length && righe.length === lavori.length && scelte > 0 && porte >= 40;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] filo-2794: ${ok ? (ROSSO ? 'cade dove deve' : `VERDE · ${scelte} scelte, ${porte} porte aperte`) : 'NO'}`); process.exit(ok ? 0 : 1);
