#!/usr/bin/env node
/* [giro 4067 · PO-4294] GUARDIANO targa-4067 — la targa dei tifosi a 50 e 100 partite in prima squadra con lo stesso club.
   A REGOLE (storyChapter vera): a 51 e a 102 partite arriva la targa e mai la maglia del club (una cerimonia sola); a 65 e a 130, o se quel traguardo
     e' gia' stato festeggiato, non arriva niente di arretrato; le partite in Primavera non contano; a 202 resta la maglia; con la targa presa non torna;
     la chiusura segue la storia (promessa mancata, gol che non arrivano, prestito, altro club, prima targa).
   B SCHERMO (384x800 e 360x740, tocchi veri): il momento mostra la targa disegnata, «Continua la storia» la salva una volta sola e la pagina Tifosi la
     mostra senza scorrere di lato.  C INGLESE: momento e pagina tradotti, nessuna parola italiana rimasta.
   Rosso `CPM_ROSSO=1` → window.__CPM_NO_G4067: torna la maglia del capitano a 50 e 100, nessuna targa. «Non giudicato» = rosso.
   Uso: cd tests/visual && node targa-4067.mjs · CPM_FOTO=<cartella> per le foto (nome inventato) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO;
let IT = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url))); IT = IT.player || IT;
const st = (s, cid, m, x) => ({ season: s, club: cid === IT.club.id ? IT.club.n : 'Altro', clubId: cid, goals: 9, matches: m, league: 'x', ...x });
const base = { ...IT, name: 'Marco Prova', weekLived: false, injured: false, injury: null, loan: null, patto872: null, arcSeen: {}, targhe4067: undefined, matches: 11 };
const srv = await startServer(), port = srv.address().port, br = await launchBrowser(), no = [], dico = [];
const ok = (c, t) => { if (!c) no.push(t); };
async function apri(W, H, hist, lingua) {
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => no.push('errore di pagina: ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_LINGUA_LOG = {}; if (r) window.__CPM_NO_G4067 = 1; if (!sessionStorage.getItem('g')) { sessionStorage.setItem('g', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); } }, [{ ...base, history: hist }, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1${lingua ? '&lang=' + lingua : ''}`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x && !window.__CPM_CAREER) x.click(); return !!window.__CPM_CAREER && !!window.__CPM_CAREER.storyChapter; }, null, { timeout: 90000, polling: 300 });
  await sleep(1500); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(700); return page;
}
const cid = IT.club.id, S = IT.season;
/* A — le regole */
async function regole() {
  const page = await apri(384, 800, [st(S - 1, cid, 40)]);
  const R = await page.evaluate(([cid, S]) => {
    const C = window.__CPM_CAREER, p0 = C.snapshot(), H = (m, x) => ({ season: S - 1, club: p0.club.n, clubId: cid, goals: 9, matches: m, league: 'x', ...x });
    const cerca = q => { const p = { ...p0, arcSeen: {}, targhe4067: undefined, ...q }; p.arcSeen = { ...p.arcSeen }; for (let k = 0; k < 40; k++) { const c = C.storyChapter(p); if (!c || typeof c !== 'object' || !c.key) return null; if (/^trib\d+_/.test(c.key)) return { k: c.key.split('_')[0], t: c.title, b: c.body, g: c.targa || null, br: c.breve || '' }; if (p.arcSeen[c.key]) return null; p.arcSeen[c.key] = true; } return null; };
    const mh = Array.from({ length: 8 }, (_, i) => ({ goals: 0, assists: 0, rating: 6.1, week: i + 1, season: S, minutes: 90, played: true, opponentName: 'X', result: 'D', homeGoals: 0, awayGoals: 0 }));
    const T = (n, c) => ({ n, cid: c, club: 'Altrove', season: 1 });
    return { a51: cerca({ history: [H(40)] }), a102: cerca({ history: [H(91)] }), a63: cerca({ history: [H(52)] }), a65: cerca({ history: [H(54)] }), a130: cerca({ history: [H(119)] }), a202: cerca({ history: [H(191)] }),
      vista: cerca({ history: [H(40)], arcSeen: { ['trib50_' + cid]: true } }), vista100: cerca({ history: [H(40)], arcSeen: { ['trib100_' + cid]: true } }), presa: cerca({ history: [H(40)], targhe4067: [T(50, cid)] }),
      primav: cerca({ history: [H(40, { league: 'Primavera 2' })] }), primav51: cerca({ history: [H(30, { league: 'Primavera' }), H(40)] }),
      tradito: cerca({ history: [H(40)], patto872: { stato: 'tradito', cid, s: S, k: 'gol' } }), prestito: cerca({ history: [H(40)], loan: { active: true }, matchHistory: [] }), altra: cerca({ history: [H(40)], targhe4067: [T(50, 'zz')], matchHistory: [] }),
      secco: cerca({ history: [H(40)], matchHistory: mh, position: 'Attaccante' }), pulita: cerca({ history: [H(40)], matchHistory: [] }), seconda: cerca({ history: [H(91)], targhe4067: [T(50, cid)] }), scaduto: cerca({ history: [H(40)], contractExpired: true }) };
  }, [cid, S]);
  await page.context().close(); const e = (x, k) => x && x.k === k, tg = x => !!(x && x.g);
  if (ROSSO) { ok(e(R.a51, 'trib50') && /volte questa maglia/.test(R.a51.t) && !tg(R.a51), 'A: a 50 non torna la maglia'); ok(e(R.a102, 'trib100') && !tg(R.a102), 'A: a 100 non torna la maglia'); return; }
  ok(e(R.a51, 'trib50') && tg(R.a51) && R.a51.g.n === 50 && /targa/i.test(R.a51.t) && /PROVA/.test(R.a51.g.iscr), 'A: niente targa a 51 partite'); ok(e(R.a102, 'trib100') && tg(R.a102) && R.a102.g.n === 100 && /ottone/.test(R.a102.b), 'A: niente targa a 102 partite');
  ok(e(R.a63, 'trib50') && tg(R.a63), 'A: dopo un salto lungo (63 partite) la targa e\' persa');
  for (const k of ['a65', 'a130', 'vista', 'vista100', 'presa', 'primav', 'scaduto']) ok(R[k] === null, `A: ${k} non doveva dare niente (${R[k] && R[k].t})`);
  ok(e(R.a202, 'trib200') && /volte questa maglia/.test(R.a202.t) && !tg(R.a202), 'A: a 200 manca la maglia del club');
  const fr = { primav51: /guardava già in Primavera/, tradito: /promessa che non hai mantenuto/, prestito: /in prestito/, altra: /quella di Altrove/, secco: /sette partite/, pulita: /le hanno viste tutte/, seconda: /il giorno della prima/, a102: /tutta la curva/ };
  for (const k in fr) ok(R[k] && fr[k].test(R[k].b), `A: ${k}: «${R[k] && R[k].b}»`);
  for (const k in R) if (tg(R[k])) ok(!/undefined|null|NaN|\{|  /.test(R[k].b + R[k].br), `A: ${k} testo rotto`);
  dico.push('  50: ' + R.pulita.b, '  100: ' + R.a102.b);
}
/* B, C — lo schermo */
const testo = p => p.evaluate(() => { const m = [...document.querySelectorAll('*')].filter(e => e.children.length < 60 && /Una targa dai tifosi|Cento partite, e la curva|volte questa maglia/.test(e.textContent || '')).pop(); return m ? m.textContent : ''; });
async function schermo(W, H, n, lingua) {
  const qui = `${W}x${H} ${n}${lingua || ''}`, page = await apri(W, H, [st(S - 1, cid, n === 50 ? 40 : 91)], lingua), foto = async x => { if (FOTO) await page.screenshot({ path: `${FOTO}/targa${ROSSO ? '-rosso' : ''}-${W}-${n}${lingua || ''}-${x}.png` }); };
  /* prima gli altri capitoli della settimana, se ce ne sono */
  await page.evaluate(async cid => { const C = window.__CPM_CAREER; for (let k = 0; k < 30; k++) { const p = C.snapshot(), c = C.storyChapter(p); if (!c || /^trib/.test(c.key)) break; C.patch({ arcSeen: { ...(p.arcSeen || {}), [c.key]: true } }); await new Promise(r => setTimeout(r, 60)); } }, cid);
  await sleep(600);
  const trova = () => page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => /Continua la storia/.test(x.textContent || '')).pop(); if (!b) return 0; b.scrollIntoView({ block: 'center' }); return 1; });
  for (let i = 0; i < 4; i++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /^(Bentornato|Chiudi)$/.test((x.textContent || '').trim())); if (b) b.click(); }); await sleep(350); }
  let v = 0; for (let i = 0; i < 12 && !v; i++) { v = await trova(); if (!v) { await page.evaluate(() => { const a = [...document.querySelectorAll('[data-cpm="momento2794"] button,[aria-expanded="false"]')].find(x => /La tua storia|targa|Cento partite|volte questa maglia/i.test((x.closest('section') || x).textContent || '')); if (a) a.click(); }); await sleep(500); } }
  ok(v, `B ${qui}: il momento non si apre (non giudicato)`); if (!v) { await foto('chiuso'); await page.context().close(); return; }
  await sleep(600); await foto('momento'); const t = await testo(page), svg = await page.evaluate(() => document.querySelectorAll('svg[aria-label^="Targa dei tifosi"],svg[aria-label^="Plaque from"]').length);
  if (ROSSO) ok(/volte questa maglia/.test(t) && !svg, `B ${qui}: braccio rosso con la targa`); else ok(svg > 0, `B ${qui}: la targa non si vede nel momento`);
  await page.evaluate(() => [...document.querySelectorAll('button')].filter(x => /Continua la storia/.test(x.textContent || '')).pop().click()); await sleep(1200);
  const s = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { t: p.targhe4067 || [], d: (p.diary || []).slice(-1)[0] || {}, seen: Object.keys(p.arcSeen || {}).filter(k => /^trib/.test(k)) }; });
  if (ROSSO) ok(!s.t.length, `B ${qui}: braccio rosso salva la targa`); else { ok(s.t.length === 1 && s.t[0].n === n && s.seen.length === 1, `B ${qui}: salvate ${s.t.length} targhe`); ok(/regalato una targa/.test(s.d.body || ''), `B ${qui}: diario «${s.d.body}»`); }
  const tocca = async q => { const z = await page.evaluate(q => { const e = document.querySelector(q); if (e) e.click(); return !!e; }, q); await sleep(600); return z; };
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await page.evaluate(() => { const e = document.querySelectorAll('.cpm-nav-tabs button')[1]; if (e) e.click(); }); await sleep(700);
  const arr = await tocca('[data-porta="profilo"]') && await tocca('[data-porta="tifosi"]'); ok(arr, `B ${qui}: pagina Tifosi non raggiunta (non giudicato)`);
  const g = await page.evaluate(() => { const c = document.querySelector('[data-cpm="targhe-4067"]'), r = c && c.getBoundingClientRect(); return { c: !!c, n: c ? c.querySelectorAll('[data-targa]').length : 0, lato: document.documentElement.scrollWidth - innerWidth, fuori: r ? r.right > innerWidth + 1 : false, alto: r ? r.top : -1, tg: c ? [...c.querySelectorAll('svg text')].filter(x => x.getBBox().width > 126).length : 0 }; });
  await foto('tifosi');
  if (ROSSO) ok(!g.c, `B ${qui}: braccio rosso mostra la targa`); else ok(g.c && g.n === 1 && g.lato <= 1 && !g.fuori && !g.tg, `B ${qui}: pagina Tifosi ${JSON.stringify(g)}`);
  if (lingua && !ROSSO) { const L = await page.evaluate(() => { const L = window.__CPM_LINGUA_LOG || {}, K = Object.entries(L).filter(([k]) => /targ|cancello|curva lo sa|cinquanta partite|tutta la curva|attacca il coro/i.test(k)); return { n: K.length, resti: K.filter(([, v]) => window.__LINGUA.resti(v)).map(x => x[1]), prova: K.map(x => x[1]) }; });
    ok(L.n >= 3 && !L.resti.length, `C ${qui}: ${L.n} frasi, in italiano: ${L.resti.join(' | ')}`); dico.push(`  ${lingua} ${n}: ` + L.prova.filter(x => x.length > 40).join(' / ').slice(0, 700)); }
  await page.context().close();
}
await Promise.all([regole(), schermo(384, 800, 50), schermo(360, 740, 100)]);
await Promise.all([schermo(360, 740, 50, 'en'), schermo(384, 800, 100, 'en')]);
await br.close(); srv.close(); dico.forEach(x => console.log(x)); no.forEach(x => console.log('  ✗ ' + x));
/* il braccio rosso esce 0 solo se ritrova il gioco di prima (la maglia del club, nessuna targa) */
console.log(ROSSO ? `[rosso] targa-4067: ${no.length ? 'NON ritrova il gioco di prima' : 'maglia del club, nessuna targa'}` : `[verde] targa-4067: ${no.length ? 'ROSSO' : 'VERDE'}`);
process.exit(no.length ? 1 : 0);
