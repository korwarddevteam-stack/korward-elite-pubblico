/* [giri 2651-2652 · PO-2878/2879] IL PASSO DOPO, DENTRO E FUORI DALLA HOME. Salvataggi veri a 384x758 e a 360x640 col testo 30.
   VERDE: (A) in Classifica, Calendario, Club e Profilo una riga «Il prossimo passo», una sola, tutta sopra la piega, alta almeno 44 px, con le parole
   del tasto principale della Home; (B) toccata porta alla Home col tasto (o la sua barra) in vista, da svincolato porta all'Agente; (C) in Calendario
   col suo «Gioca» la riga non c'e'; (D) nell'offerta di sponsor aperta il titolo e' scritto una volta; (E) da svincolato, vissuta la settimana,
   niente «Simula» accanto ad «Avanza settimana»; (F) gara giocata prima di vivere la settimana: il passo fatto sta davanti. Nessun errore di pagina, nessuno scorrimento di lato.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G2651 + __CPM_NO_G2652): A, B, D, E ed F cadono. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1' || process.argv.includes('--rosso');
const con = (n, f) => { const j = JSON.parse(fs.readFileSync(new URL(`./fixtures/${n}.json`, import.meta.url))); const s = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; s.player.coachPactSeason = s.player.season; f(s.player); return s; };
const svinc = p => { delete p.loan; p.contractExpired = true; p.weekLived = true; p.contract = { duration: 0, wage: 9000, expiresAtSeason: p.season - 1 }; };
const CASI = [
  ['pro da vivere', con('save-c177-s5w20', p => { p.sponsors = []; }), {}],
  ['pro vissuta', con('save-1540-partita-chiave', p => { p.weekLived = true; }), { gioca: true }],
  ['giocata prima', con('save-c177-s5w20', p => { p.sponsors = []; p.weekLived = false; const m = p.calendar.find(x => x.week === p.week); m.played = true; m.result = { gf: 2, ga: 1 }; }), { ordine: true }],
  ['svincolato', con('save-c177-s5w20', svinc), { svinc: true }],
];
const lavori = [[384, 758, ''], [360, 640, '30']].flatMap(v => CASI.map(c => [v, c]));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); const cad = {}, righe = []; let i = 0, sponsor = 0;
const cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
const op = async () => { while (i < lavori.length) { const [[W, H, T], [nome, save, o]] = lavori[i++]; const id = `${nome} ${W}x${H}${T ? ' testo ' + T : ''}`;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('errori', id + ': ' + String(e.message).slice(0, 120)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) { window.__CPM_NO_G2651 = 1; window.__CPM_NO_G2652 = 1; } if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } if (t) localStorage.setItem('cpm-testo-grande', t); localStorage.setItem('cpm-hl-tips', '9'); }, [save, ROSSO, T]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER && !!document.querySelector('.cpm-scroll [data-cpm="avanza23"]'); }, null, { timeout: 90000, polling: 500 }).catch(() => {});
  await sleep(2500);
  const vai = async t => { await page.evaluate(x => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab(x); }, t); await sleep(700); };
  await page.evaluate(() => { const c = document.querySelector('[data-cpm="svincolato198-casa"]'); if (c) c.click(); }); await sleep(500);
  await vai('dashboard');
  const casa = await page.evaluate(() => { const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; }; const c = document.querySelector('[data-cpm="sponsor335"],[data-cpm="scarpino1016"]');
    const t = c && c.querySelector('button[aria-expanded="true"]'), occ = c && [...c.children].find(x => /^\S+\s+(Sponsor — nuova offerta|Lo sponsor dello scarpino)$/i.test((x.textContent || '').trim()));
    return { passi: [...document.querySelectorAll('[data-cpm="passi2545"] li')].map(x => x.dataset.st).join(' '), et: (document.querySelector('.cpm-scroll [data-cpm="avanza23"]') || {}).innerText || '', sim: vis(document.querySelector('[data-cpm="simula-v2"]')), sp: !!t, doppio: vis(occ) }; });
  if (casa.sp) { sponsor++; if (casa.doppio) cade('D', id + ': titolo dello sponsor due volte'); }
  if (o.ordine && casa.passi !== 'fatto ora poi') cade('F', `${id}: passi «${casa.passi}»`);
  if (o.svinc && casa.sim) cade('E', id + ': «Simula» accanto ad «Avanza settimana»');
  const piatto = s => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
  for (const t of ['standings', 'calendar', 'club', 'profile']) { await vai(t);
    const m = await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="passo2652"]')], nav = document.querySelector('.cpm-nav-bar'), st = nav && (nav.querySelector('.cpm-nav-strisce') || nav), r = x[0] && x[0].getBoundingClientRect();
      return { n: x.length, t: x[0] ? x[0].querySelector('[data-passo2652]').innerText : '', r: r && [r.top, r.bottom, r.height], fondo: st ? st.getBoundingClientRect().top : innerHeight, lato: document.documentElement.scrollWidth - innerWidth }; });
    if (m.lato > 1) cade('lato', `${id} ${t}: ${m.lato}`);
    if (o.gioca && t === 'calendar') { if (m.n) cade('C', id + ': riga accanto a «Gioca»'); continue; }
    if (m.n !== 1 || m.r[2] < 44 || m.r[0] < 0 || m.r[1] > m.fondo || !(o.svinc ? /cerca una squadra/i.test(m.t) : piatto(casa.et).startsWith(piatto(m.t).replace(/( vs ).*/, '$1')/* il nome dell'avversario in Home puo' essere accorciato */))) { cade('A', `${id} ${t}: ${JSON.stringify(m)} (Home «${piatto(casa.et)}»)`); if (!m.n) { cade('B', `${id} ${t}: nessuna strada`); continue; } }
    const sopra = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && e.closest('[data-cpm="passo2652"]') ? '' : (e && e.outerHTML.slice(0, 160)) || 'niente'; }, [W / 2, (m.r[0] + m.r[1]) / 2]); if (sopra) cade('B', `${id} ${t}: coperta da ${sopra}`);
    await page.touchscreen.tap(W / 2, (m.r[0] + m.r[1]) / 2); await sleep(1300);
    const d = await page.evaluate(() => { const nav = document.querySelector('.cpm-nav-bar'), st = nav.querySelector('.cpm-nav-strisce') || nav, f = st.getBoundingClientRect().top; const ok = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.height > 2 && r.top >= 0 && r.bottom <= f + 1; };
      return { h: (document.querySelector('[data-cpm="titolo234"]') || {}).textContent || '', a: ok(document.querySelector('.cpm-scroll [data-cpm="avanza23"]')) || ok(document.querySelector('[data-cpm="gioca1939"]')) }; });
    if (o.svinc ? d.h !== 'Agente' : !(d.h === 'Home' && d.a)) cade('B', `${id} ${t}: arrivo ${JSON.stringify(d)}`);
    if (t === 'standings') righe.push(`  ${id}: «${m.t}» → ${d.h}`); }
  await page.close(); } };
await Promise.all([op(), op(), op()]); await b.close(); srv.close();
if (!sponsor) cade('D', 'nessuna offerta di sponsor vista: non giudicato');
righe.sort().forEach(x => console.log(x)); console.log('  offerte di sponsor aperte viste:', sponsor); for (const k in cad) cad[k].forEach(t => console.log(`  ✗ ${k} ${t}`));
const ok = ROSSO ? ['A', 'B', 'D', 'E', 'F'].every(k => cad[k]) && !cad.errori && sponsor > 0 : !Object.keys(cad).length && righe.length === lavori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] passo-2652: ${ok ? (ROSSO ? 'cade dove deve' : 'VERDE') : 'NO'}`); process.exit(ok ? 0 : 1);
