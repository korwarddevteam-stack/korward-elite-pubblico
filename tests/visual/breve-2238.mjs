#!/usr/bin/env node
/* [giri 2238-2241 · PO-2465/2466/2467/2468] GUARDIANO «il dopo partita si legge nella prima scheda e si chiude con un tocco».
   Partita a soli salienti dal prompt vero (campionato, Coppa Nazionale) e dal gancio della Nazionale (Coppa delle Nazioni), a 360x640:
   A) scheda 1: fascia «In breve» con voto = Pagella della scheda 2, posto = riga dell'eroe nella scheda 4 (solo campionato e gironi),
      prossima partita (o motivo) = quella della scheda 4; scheda 1 entro 1,3 schermi; anche col testo grande (+30%) niente esce di lato;
   B) piede: i puntini non finiscono sotto il tasto accanto, in nessuna delle quattro schede, testo normale e grande; «Tutte le
      statistiche» si legge (contrasto >= 4,5);
   C) «Salta tutto» riporta alla carriera con UN tocco e la partita e' salvata (una gara in piu' in matchHistory; in campionato);
   E) i numeri di stagione della scheda 4 (gol e presenze) sono quelli salvati tornando alla carriera, in ogni competizione;
   D) la testata delle schede porta il nome della voce accesa nella barra in basso.
   Rosso __CPM_NO_G2238 + __CPM_NO_G2239 + __CPM_NO_G2240 (--rosso, campionato): A, B e D devono cadere; __CPM_NO_G2241 (--rosso, coppa): deve cadere E. «Non giudicato» = rosso. */
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166, gioca166, CLUB166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || '';
const init = ROSSO ? { __CPM_NO_G2238: true, __CPM_NO_G2239: true, __CPM_NO_G2240: true, __CPM_NO_G2241: true } : {};
const righe = [], esiti = { A: [], B: [], C: [], D: [], E: [] };
const ok = (p, c, t) => { esiti[p].push(!!c); righe.push(`  ${c ? '✓' : '✗'} ${p} ${t}`); };
const pul = (s) => String(s || '').replace(/\s+/g, ' ').trim();

async function prepara(page, tipo) {
  return page.evaluate(({ tipo, CL }) => {
    const p = window.__CPM_CAREER.snapshot() || {}, W = p.week || 1;
    if (tipo === 'cup') { const avv = window.__CPM_CLUBS232().filter(c => c.lg === CL.lg && c.id !== CL.id)[3];
      window.__CPM_CAREER.patch({ cup: { active: true, round: 1, champion: false, eliminated: false, results: [], nextWeek: W, club: CL.id },
        calendar: [...(p.calendar || []).filter(m => (m.week | 0) !== W), { matchday: 991, week: W, isHome: true, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 1, cupRoundName: 'Ottavi di Finale', opponentId: avv.id, opponentName: avv.n }] }); }
    if (tipo === 'naz') window.__CPM_CAREER.patch({ nationalCaps: 5, nationsCupQueue: { active: true, done: false, season: p.season || 2, opponents: ['Spagna', 'Francia', 'Germania'], matchIdx: 1, pts: 3, matches: [{ opp: 'Spagna', won: true, drew: false, homeScore: 2, awayScore: 1 }] } });
  }, { tipo, CL: CLUB166 });
}
async function giocaNaz(page) {
  await page.evaluate(() => { window.__CPM_SOLO166 = true; window.__CPM_CAREER.apriNC243(); });
  let su = false;
  for (let i = 0; i < 80 && !su; i++) { su = await page.evaluate(() => typeof window.__CPM_PHASE === 'function' && /matchday|formations|walkout|playing/.test(String(window.__CPM_PHASE())) && typeof window.__CPM_AUTOPLAY === 'function').catch(() => false); if (!su) await sleep(500); }
  if (!su) return { finita: false };
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7304, policy: 'seeded', tickMs: 300 }));
  for (const t0 = Date.now(); Date.now() - t0 < 420000; await sleep(300)) if (await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'ended').catch(() => false)) { await sleep(1500); return { finita: true }; }
  return { finita: false };
}
const vai = async (page, k) => { await page.evaluate(k => { const d = document.querySelectorAll('[data-cpm="puntino200"]'); if (d[k]) d[k].click(); }, k); await sleep(500); };
const leggi = (page) => page.evaluate(() => {
  const vis = e => !!e && e.getClientRects().length > 0, q = s => [...document.querySelectorAll(s)].find(vis) || null, tx = e => e ? e.innerText : '';
  const lum = c => { const v = (c.match(/[\d.]+/g) || []).slice(0, 3).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const fondo = e => { for (; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; } return 'rgb(0,0,0)'; };
  const r = q('[data-cpm="rassegna200"]'), piede = q('[data-cpm="piede202"]'), ap = q('[data-cpm="tab2079-apri"]'), io = q('[data-cpm="classifica200-io"]');
  const pt = [...document.querySelectorAll('[data-cpm="puntino200"]')].filter(vis).map(e => e.getBoundingClientRect());
  const alt = piede ? [...piede.querySelectorAll('button')].filter(e => vis(e) && e.dataset.cpm !== 'puntino200').map(e => e.getBoundingClientRect()) : [];
  let sovra = 0; for (const a of pt) for (const b of alt) if (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0) sovra = Math.max(sovra, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  let ct = null; if (ap) { const a = lum(getComputedStyle(ap).color), b = lum(fondo(ap)); ct = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); }
  return { schermi: r && piede ? (r.firstElementChild.scrollHeight + piede.getBoundingClientRect().height) / innerHeight : null, puntini: pt.length, sovra, ct,
    fuori: Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('[data-cpm="breve2238"] *, [data-cpm="piede202"] button')].filter(vis).map(e => Math.round(e.getBoundingClientRect().right - innerWidth))),
    voci: [...document.querySelectorAll('[data-cpm="breve2238-voce"]')].filter(vis).map(e => e.innerText.split('\n').map(x => x.trim()).filter(Boolean)), prossimaB: tx(q('[data-cpm="breve2238-prossima"]')),
    io: tx(io), prossima4: tx(q('[data-cpm="prossima200"]')), salta: tx(q('[data-cpm="salta200"]')), num: [...document.querySelectorAll('[data-cpm="stagione224"] .cpm-num')].filter(vis).filter(e => e.nextElementSibling).map(e => [e.nextElementSibling.innerText.trim(), e.innerText.trim()]), nota: tx(q('[data-cpm="stagione336-nota"]')), pagella: tx(q('[data-cpm="pagella2238"]')),
    margine: piede ? Math.round(piede.getBoundingClientRect().right - Math.max(...alt.map(b => b.right))) : -99 }; });
const grande = (page, si) => page.evaluate(si => { try { localStorage.setItem('cpm-testo-grande', si ? '30' : '0'); } catch (e) {} if (typeof applicaTesto234 === 'function') applicaTesto234(si ? 30 : 0); }, si).then(() => sleep(700));

for (const tipo of ROSSO ? ['career', 'cup'] : ['career', 'cup', 'naz']) {
  righe.push(`${tipo}:`);
  const A = await apriCarriera166({ vp: { width: 360, height: 640 }, mobile: true, dsf: FOTO ? 2 : 1, init, nome: 'Collaudo Breve' }), P = A.page;
  try {
    if (tipo !== 'career') await prepara(P, tipo);
    await sleep(500); let g; const n0 = await P.evaluate(() => (window.__CPM_CAREER.snapshot().matchHistory || []).length);/* prima della partita: a fine 3D il gancio del banco viene svuotato (giro 2482) */
    if (tipo === 'naz') g = await giocaNaz(P); else { await apriPrompt166(P); g = await gioca166(P, 'solo', { seme: 7304 }); await sleep(1500); }
    if (!g.finita) throw new Error('partita non finita');
    const s = []; for (const k of [0, 1, 2, 3]) { await vai(P, k); s.push(await leggi(P)); if (FOTO) await P.screenshot({ path: `${FOTO}/breve-${tipo}-${ROSSO ? 'rosso' : 'verde'}-${k + 1}.png` }); }
    const voce = l => { const v = s[0].voci.find(x => x[1] === l); return v ? v[0] : null; };
    const voto = voce('Il tuo voto'), pos = voce('In classifica') || voce('Nel girone');
    ok('A', voto && s[1].pagella && parseFloat(voto.replace(',', '.')) === parseFloat(s[1].pagella.replace(',', '.')), `voto in breve «${voto}» uguale alla pagella «${s[1].pagella}»`);
    if (tipo !== 'cup') ok('A', pos && parseInt(pos) === parseInt(pul(s[3].io)), `posto in breve «${pos}» uguale alla scheda 4 «${pul(s[3].io).slice(0, 30)}»`);
    const pb = pul(s[0].prossimaB).replace(/^Prossima:\s*/, '');
    ok('A', pb && pul(s[3].prossima4).includes(pb), `prossima in breve «${pb}» uguale alla scheda 4 «${pul(s[3].prossima4).slice(0, 80)}»`);
    ok('A', s[0].schermi != null && s[0].schermi <= 1.3, `scheda 1 in ${s[0].schermi && s[0].schermi.toFixed(2)} schermi (max 1,3)`);
    ok('A', s[0].salta.toLowerCase() === 'salta tutto', `tasto «${s[0].salta}»`);
    ok('B', s.every(x => x.puntini === 4 && x.sovra <= 1), `puntini sotto un tasto: ${s.map(x => x.sovra.toFixed(0)).join('/')} px (4 puntini: ${s.every(x => x.puntini === 4)})`);
    if (s[0].ct != null) ok('B', s[0].ct >= 4.5, `contrasto «Tutte le statistiche» ${s[0].ct.toFixed(1)}`); else ok('B', false, '«Tutte le statistiche» non trovato (non giudicato)');
    await grande(P, true); const G = []; for (const k of [0, 1, 2, 3]) { await vai(P, k); G.push(await leggi(P)); if (FOTO && (k === 0 || k === 3)) await P.screenshot({ path: `${FOTO}/breve-${tipo}-${ROSSO ? 'rosso' : 'verde'}-grande-${k + 1}.png` }); }
    ok('B', G.every(x => x.puntini === 4 && x.sovra <= 1 && x.fuori <= 0 && x.margine >= 8), `testo grande: puntini sotto un tasto ${G.map(x => x.sovra.toFixed(0)).join('/')} px · fuori di lato ${G.map(x => x.fuori).join('/')} px · margine a destra del piede ${G.map(x => x.margine).join('/')} px`);
    await grande(P, false); await vai(P, 0);
    await P.click('[data-cpm="salta200"]'); let ms = null; const t0 = Date.now();
    while (Date.now() - t0 < 20000) { await sleep(250); if (await P.evaluate(() => !document.querySelector('[data-cpm="rassegna200"]') && !!document.querySelector('.cpm-nav-tabs') && typeof window.__CPM_CAREER.snapshot === 'function')) { ms = Date.now() - t0; break; } }
    await sleep(800); const n1 = await P.evaluate(() => (window.__CPM_CAREER.snapshot().matchHistory || []).length);
    ok('C', ms != null && (tipo !== 'career' || n1 === n0 + 1), `un tocco → carriera ${ms != null ? 'si' : 'NO'} · partite salvate ${n0} → ${n1}`);
    const fin = await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { Gol: p.goals | 0, Presenze: p.matches | 0 }; }), num = Object.fromEntries(s[3].num);
    ok('E', num.Gol != null && num.Presenze != null && +num.Gol === fin.Gol && +num.Presenze === fin.Presenze && !/^Prima/.test(s[3].nota), `scheda 4 gol ${num.Gol} presenze ${num.Presenze} («${s[3].nota}») = salvati ${fin.Gol} e ${fin.Presenze}`);
    if (tipo === 'career') { const D = [];
      for (const t of ['dashboard', 'standings', 'calendar', 'coppe', 'club', 'profile', 'agente', 'ufficio']) { await P.evaluate(t => window.__CPM_CAREER.goTab(t), t); await sleep(500);
        D.push(await P.evaluate(t => { const h = document.querySelector('[data-cpm="titolo235"]'), b = document.querySelector('.cpm-nav-tabs button.cpm-tab-act'); const f = e => e ? (e.textContent || '').replace(/[^\p{L} ]/gu, '').trim().toLowerCase() : ''; return { t, h: f(h), b: f(b) }; }, t)); }
      const no = D.filter(d => !d.h || !d.b || d.h !== d.b); ok('D', D.length === 8 && !no.length, `titolo = voce della barra in ${8 - no.length}/8 ${no.map(d => `${d.t}: «${d.h}» contro «${d.b}»`).join(' · ')}`); }
    if (A.errs.length) ok('C', false, 'errori: ' + A.errs.slice(0, 2).join(' | '));
  } catch (e) { righe.push('  ✗ non giudicato: ' + String(e.message).slice(0, 200)); esiti.C.push(false); }
  await A.b.close(); A.srv.close();
}
righe.forEach(r => console.log(r));
const tutti = p => esiti[p].length > 0 && esiti[p].every(Boolean);
if (ROSSO) { const cade = !!esiti.D.length && ['A', 'B', 'D', 'E'].every(p => !tutti(p)) && tutti('C'); console.log(cade ? '[rosso] breve-2238: CADE su A, B, D ed E (come deve)' : '[rosso] breve-2238: PASSA o non giudicato — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const v = ['A', 'B', 'C', 'D', 'E'].every(tutti); console.log(`[verde] breve-2238: ${v ? 'VERDE' : 'ROSSO'}`); process.exit(v ? 0 : 1);
