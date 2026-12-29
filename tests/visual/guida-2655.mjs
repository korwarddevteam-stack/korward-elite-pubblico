#!/usr/bin/env node
/* [giro 2655 · PO-2882] GUARDIANO guida-2655 — LA GUIDA ALLA PRIMA PARTITA.
   PO 25/12: «Il wizard alla prima partita deve essere super utile e comprensibile». Percorso vero (senza ?cpmtest=1), telefono, dito vero:
   primo provino dall'inizio alla schermata del voto (e, se una lezione aspetta ancora la sua scena, i provini dopo), seguendo la guida.
   A  ogni lezione: elemento vero nel foro, fumetto intero dentro lo schermo e mai sopra il foro, una o due frasi brevi, corpo >= 12 px,
      tasti >= 44 px, contatore; un tocco fuori non fa niente;
   B  s'impara facendo: freccia, «Scegli», giocata e tasto per proseguire si toccano davvero e la guida va avanti da sola;
   C  tempo fermo: 18 s sulla lezione della scelta senza «Troppo tardi», 7 s sull'esito senza chiusura, minuto fermo al calcio d'inizio;
   D  tutte le lezioni del provino una volta sola, nell'ordine; nella partita dopo nessuna si ripete;
   E  «Salta la guida» la chiude per sempre, «Rivedi la guida» dalla pausa la fa ripartire.
   Verde: tutto. --rosso (__CPM_NO_G2655 = la nuvoletta di prima): A, B, D ed E devono cadere.
   CPM_FOTO=<cartella> una foto per lezione · CPM_VP=360x640 CPM_TESTO=30 · CPM_INTERA=1 partita intera invece dei soli momenti salienti.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node guida-2655.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || '', TESTO = process.env.CPM_TESTO || '', INTERA = process.env.CPM_INTERA === '1';
const [W, H] = (process.env.CPM_VP || '384x758').split('x').map(Number); if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); const errori = [], cade = { A: [], B: [], C: [], D: [], E: [] };
const no = (k, c, m) => { if (!c) cade[k].push(m); console.log(`  ${c ? '✓' : '✗'} ${k} ${m}`); };
const P = { name: 'Leo Prova', nation: 'Italia', avatarId: 0, age: 16, position: 'Attaccante', proStatus: 'u18', isU18: true, season: 1, week: 1,
  stats: { 'velocità': 62, tecnica: 62, fisico: 62, 'mentalità': 62, tiro: 62, passaggio: 62, dribbling: 62, posizionamento: 62 }, ovr: 62,
  totalGoals: 0, totalAssists: 0, totalMatches: 0, goals: 0, assists: 0, matches: 0, morale: 70, form: 70, coachTrust: 60, fatigue: 0, popularity: 20,
  log: [], history: [], matchHistory: [], transferOffers: [], offerHistory: [], contract: { duration: 1, wage: 577, expiresAtSeason: 2 }, trialsDone: 0, trialStats: [], u18Seasons: 0 };
async function apri() {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: FOTO ? 2 : 1 }); const p = await ctx.newPage();
  p.on('pageerror', e => errori.push(e.message.slice(0, 160))); await installCdnRoutes(p);
  await p.addInitScript(([d, r, t]) => { window.__CPM_GLB = false; window.__CPM_G2655 = []; if (r) window.__CPM_NO_G2655 = 1;
    if (!sessionStorage.getItem('p2655')) { sessionStorage.setItem('p2655', '1'); localStorage.clear(); if (t) localStorage.setItem('cpm-testo-grande', t);
      localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-trial-prog', JSON.stringify(d)); } }, [{ ph: 'trial', p: P, tn: 0, res: [], opps: ['t_reg', 't_acc', 't_rap'], slot: 0 }, ROSSO, TESTO]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }); return p;
}
const attendi = async (f, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await f().catch(() => null); if (v) return v; await sleep(120); } return null; };
/* centro di un tasto in vista, abilitato e davvero in cima (selettore css, oppure testo) */
const centro = (p, { sel, re }) => p.evaluate(({ sel, re }) => { const R = re && new RegExp(re, 'i');
  for (const e of document.querySelectorAll(sel || 'button')) { if (e.disabled || (R && (!R.test((e.innerText || '').trim()) || e.closest('[data-cpm="guida2655"]')/* [giro 2760] «^salta» prendeva anche «Salta la guida» se la nuvoletta usciva fra la lettura e il tocco: guida spenta, «voto» e «avanti» mai viste */))) continue; const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8) continue;
    const x = r.x + r.width / 2, y = r.y + r.height / 2, h = document.elementFromPoint(x, y); if (h && (h === e || e.contains(h))) return { x, y }; } return null; }, { sel, re });
const tocca = async (p, q) => { const c = await centro(p, q).catch(() => null); if (c) await p.touchscreen.tap(c.x, c.y); return !!c; };
/* fuori dal banco __CPM_PHASE non c'e': la fase si legge da cio' che e' a schermo */
const fase = p => p.evaluate(() => { const c = s => !!document.querySelector(s); return c('[data-cpm="provino-post"]') ? 'post' : c('[data-intro1976]') ? 'hl_intro' : c('[data-cpm="mossa"]') ? 'hl_move' : c('[data-cpm="scelte"]') ? 'hl_choose' : c('[data-cpm="esito"],[data-cpm="incorso94"]') ? 'hl_result' : c('[data-cpm="striscia"]') ? 'playing' : ''; }).catch(() => '');
const minuto = p => p.evaluate(() => (document.querySelector('[data-cpm="barra"]') || document.body).innerText.match(/(\d+)'/)?.[1] || null);
const guida = p => p.evaluate(() => { const g = document.querySelector('[data-cpm="guida2655"]'), n = g && g.querySelector('[data-g2655="nuvola"]'); if (!n) return null;
  const q = e => { const r = e.getBoundingClientRect(); return { t: r.top, b: r.bottom, l: r.left, r: r.right, h: r.height }; }; const px = [...n.querySelectorAll('*')].filter(e => !e.children.length && e.textContent.trim()).map(e => { const o = e.getBoundingClientRect(); return parseFloat(getComputedStyle(e).fontSize); });
  return { id: g.dataset.lezione, testo: n.querySelector('[data-g2655="testo"]').innerText, conto: n.querySelector('[data-g2655="conto"]').innerText, n: q(n), a: q(g.querySelector('[data-g2655="anello"]')), px: Math.min(...px), tasti: [...n.querySelectorAll('button')].map(e => q(e).h), W: innerWidth, H: innerHeight }; }).catch(() => null);
const VERO = { mossa: { sel: '[data-cpm="dpad"] button' }, scegli: { sel: '[data-cpm="scegli"]' }, scelta: { sel: '[data-cpm="scelte-righe"] button' }, avanti: { sel: '[data-g2655="avanti"]' } };
const viste = [], dopo = [];
async function segui(p, fino, ms, lista = viste) { const t0 = Date.now(); let ult = '';
  while (Date.now() - t0 < ms) { if (await fino()) return true; const g = await guida(p);
    if (g && g.id !== ult) { await sleep(500); const q = (await guida(p)) || g; ult = q.id; lista.push(q.id); console.log(`  · ${q.conto} ${q.id}: ${q.testo}`);
      if (FOTO) await p.screenshot({ path: `${FOTO}/${String(lista.length).padStart(2, '0')}-${q.id}.jpg`, type: 'jpeg', quality: 86 });
      const parole = q.testo.split(/\s+/).length, copre = !(q.n.b <= q.a.t + 1 || q.n.t >= q.a.b - 1) && (q.a.b - q.a.t) < q.H * 0.5;
      no('A', q.n.t >= 0 && q.n.b <= q.H + 1 && q.n.l >= 0 && q.n.r <= q.W + 1 && !copre && parole <= 24 && q.px >= 12 && q.tasti.every(h => h >= 43.5), `«${q.id}» intero, non copre, ${parole} parole, corpo ${q.px}, tasti ${q.tasti.map(Math.round)}`);
      const f0 = await fase(p), m0 = await minuto(p); if (q.a.t > 40) { await p.touchscreen.tap(q.W / 2, 12); await sleep(400); no('A', (await guida(p))?.id === q.id, 'un tocco fuori non fa niente'); }
      const att = lista === viste ? { scelta: 18000, esito: 7000, inizio: 5000 }[q.id] : 0; if (att) { await sleep(att); const f1 = await fase(p), m1 = await minuto(p); no('C', f0 === f1 && m0 === m1 && (await guida(p))?.id === q.id, `«${q.id}»: ${att / 1000} s fermi (${f0} ${m0}' → ${f1} ${m1}')`); }
      await sleep(800); const v = VERO[q.id]; const fatto = await tocca(p, v || { sel: '[data-g2655="capito"]' }); await sleep(300);
      const via = await attendi(async () => (await guida(p))?.id !== q.id, 5000); if (v) no('B', fatto && !!via, `«${q.id}»: tocco vero e la guida va avanti`); else if (!via) no('B', false, `«${q.id}» non si chiude`);
      continue; }
    if (g) { await sleep(200); continue; }
    ult = ''; const f = await fase(p);
    if (/hl_/.test(f) || f === 'playing') { if (f === 'hl_choose') { await sleep(500); if (!(await guida(p))) await tocca(p, { sel: '[data-cpm="scelte-righe"] button' }); } else if (f === 'hl_move') { await sleep(700); if (!(await guida(p))) await tocca(p, { sel: '[data-cpm="scegli"]' }); }
      else if (f === 'hl_result') { await sleep(2500); if (!(await guida(p))) await tocca(p, { sel: '[data-cpm="continua-hl-v2"]' }); } }
    else await tocca(p, { re: 'risultati provino|^continua|^avanti|^salta|inizia il provino' }) || await tocca(p, { sel: INTERA ? '[data-cpm="gioca-336"]' : '[data-cpm="solo-243"]' });
    await sleep(350); } return false; }
const vedeFine = p => p.evaluate(() => !!document.querySelector('[data-cpm="provino-post"]'));
const VOLUTE = ['inizio', 'mossa', 'scegli', 'numero', 'rischio', 'scelta', 'esito', 'energia', 'tempo', 'voto', 'avanti'].filter(x => process.env.CPM_FILO !== '1' || !['rischio', 'voto', 'avanti'].includes(x)/* [giro 3004] col filo la guida e' di 9 lezioni */);
try {
  let p; if (process.env.CPM_SOLO !== 'salta') { /* CPM_SOLO=salta: solo il punto 3 */ console.log('1) il primo provino seguendo la guida'); p = await apri();
  await segui(p, async () => viste.includes('avanti') || process.env.CPM_FILO === '1' && VOLUTE.every(x => viste.includes(x)) || ((await vedeFine(p)) && !(await p.evaluate(() => document.querySelector('[data-cpm="provino-post"]')?.dataset.guida2655))), ROSSO ? 200000 : 1200000/* [giro 2760] su macchine lente 700 s finivano a partita in corso */);
  if (FOTO) await p.screenshot({ path: `${FOTO}/80-fine-primo.jpg`, type: 'jpeg', quality: 86 }); console.log(`  fine del primo provino: fase ${await fase(p)}, guida ${await p.evaluate(() => localStorage.getItem('cpm-guida2655'))}`);
  const primo = [...viste]; no('D', ['inizio', 'numero', 'rischio', 'scelta', 'esito', 'voto', 'avanti'].filter(x => VOLUTE.includes(x)).every(x => primo.includes(x)), `primo provino: ${primo.join(' · ') || 'nessuna lezione'}`);
  if (!ROSSO && primo.length < VOLUTE.length) { console.log('2) le lezioni rimaste nel secondo provino'); await segui(p, async () => VOLUTE.every(x => viste.includes(x)), 260000); }
  no('D', VOLUTE.every(x => viste.includes(x)) && new Set(viste).size === viste.length, `tutte una volta sola: ${viste.length} di ${VOLUTE.length}${VOLUTE.filter(x => !viste.includes(x)).length ? ', mancano ' + VOLUTE.filter(x => !viste.includes(x)) : ''}`);
  await p.context().close(); }
  console.log('3) salta e rivedi'); p = await apri();
  await segui(p, async () => !!(await guida(p)) || (ROSSO && /playing|hl_/.test(await fase(p))), 90000); await sleep(900);
  let s = await tocca(p, { sel: '[data-g2655="salta"]' }); await sleep(500); if (process.env.CPM_FILO === '1') no('E', !!(await guida(p)) && !!await p.$('[data-g2655="conferma"]'), 'prima di saltare chiede conferma'); if (process.env.CPM_FILO === '1') s = s && await tocca(p, { sel: '[data-g2655="salta-tutto"]' }); await sleep(2500); no('E', s && !(await guida(p)) && /^(playing|hl_)/.test(await fase(p)), '«Salta la guida» la chiude e la partita riprende');
  /* se un momento saliente arriva insieme al tocco la pausa non resta: si riprova alla prossima fase di gioco */ for (let i = 0; i < 4 && !(await centro(p, { sel: '[data-cpm="rivedi2655"]' })); i++) { await attendi(async () => { const f = await fase(p); if (f === 'playing') return tocca(p, { sel: '[data-cpm="pausa475"]' }); await tocca(p, { sel: '[data-cpm="scelte-righe"] button,[data-cpm="scegli"],[data-cpm="continua-hl-v2"]' }); return null; }, 30000); await sleep(1200); } if (FOTO) await p.screenshot({ path: `${FOTO}/90-pausa.jpg`, type: 'jpeg', quality: 86 });
  const r = await tocca(p, { sel: '[data-cpm="rivedi2655"]' }); const g = r && await attendi(() => guida(p), 9000); no('E', !!g, `«Rivedi la guida» dalla pausa (${g ? g.id : 'assente'})`); await p.context().close();
} catch (e) { errori.push('eccezione ' + String(e.message).slice(0, 200)); }
await b.close(); srv.close(); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
if (ROSSO) { const giu = cade.D.length && cade.E.length && !viste.length; console.log(giu && !errori.length ? 'ROSSO: CADE (nessuna lezione, come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(giu && !errori.length ? 0 : 1); }
const su = Object.values(cade).every(x => !x.length); console.log(su && !errori.length ? 'VERDE: PASSA' : 'VERDE: CADE · ' + Object.values(cade).flat().slice(0, 4).join(' | ')); process.exit(su && !errori.length ? 0 : 1);
