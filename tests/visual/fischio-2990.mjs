#!/usr/bin/env node
/* [giro 2990 · PO-3217] GUARDIANO «il dopo partita e' una schermata sola» (interfaccia «Il filo» accesa).
   Partite vere a soli salienti a 384x758: campionato, Coppa Nazionale, Coppa delle Nazioni.
   A) al fischio finale c'e' UNA schermata, tutta dentro il telefono (niente da scorrere, niente tagliato), un solo tasto pieno; niente schede numerate;
   B) i numeri sono quelli veri: risultato, voto = pagella dei dettagli, posto = riga dell'eroe in classifica;
   C) «Tutti i dettagli» si apre, la freccia indietro del telefono riporta alla schermata unica;
   D) UN tocco → carriera, partita salvata;
   E) casi difficili disegnati apposta (cinque marcatori, sconfitta, mai entrato, rigori, nomi lunghi) a 384x758, 360x640 e 360x640 col testo grande:
      niente fuori o tagliato, i gol dell'eroe sempre visibili; il tocco nei primi 0,7 s non fa uscire, dopo si'.
   Rosso __CPM_NO_G2990 (--rosso): A deve cadere (tornano le quattro schede). «Non giudicato» = rosso. */
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166, gioca166, CLUB166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || '';
const init = { __CPM_G2794: true, ...(ROSSO ? { __CPM_NO_G2990: true } : {}) };
const righe = [], esiti = { A: [], B: [], C: [], D: [], E: [] };
const ok = (p, c, t) => { esiti[p].push(!!c); righe.push(`  ${c ? '✓' : '✗'} ${p} ${t}`); };
const num = (s) => parseFloat(String(s || '').replace(',', '.'));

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
/* quel che si vede della schermata: fuori dal telefono, coperto dal piede, testo tagliato */
const guarda = (page) => page.evaluate(() => {
  const s = document.querySelector('[data-cpm="fine2990"]'); if (!s) return null;
  const q = k => s.querySelector('[data-cpm="' + k + '"]'), tx = k => { const e = q(k); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; };
  const corpo = s.querySelector('header').parentElement, piede = q('f2990-tutto').getBoundingClientRect(), fuori = [];
  for (const e of s.querySelectorAll('[data-cpm]')) { const r = e.getBoundingClientRect(), tasto = e.tagName === 'BUTTON'; if (!r.width) continue;
    if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > (tasto ? innerHeight : piede.top) + 1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') fuori.push(e.dataset.cpm); }
  const pieni = [...s.querySelectorAll('button')].filter(e => !/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(e).backgroundColor)).length;
  return { liv: +s.dataset.liv, tono: s.dataset.tono, scorre: corpo.scrollHeight - corpo.clientHeight, fuori, pieni, tasti: s.querySelectorAll('button').length, punti: tx('f2990-punti'), rigori: tx('f2990-rigori'), voto: (q('f2990-voto') || { dataset: {} }).dataset.voto || '',
    posto: tx('f2990-posto'), golmiei: tx('f2990-golmiei'), esito: tx('f2990-esito'), titolo: tx('f2990-giornale'), prossima: tx('f2990-prossima'), nomi: tx('f2990-gol-sx') + ' ' + tx('f2990-gol-dx'), puntini: document.querySelectorAll('[data-cpm="puntino200"]').length };
});
const grande = (page, si) => page.evaluate(si => { try { localStorage.setItem('cpm-testo-grande', si ? '30' : '0'); } catch (e) {} if (typeof applicaTesto234 === 'function') applicaTesto234(si ? 30 : 0); }, si).then(() => sleep(500));
const BASE = { tono: 'vinta', festa: 1, esito: 'Vittoria', comp: 'Campionato · Giornata 2 di 34', gs: 2, gd: 1, golSx: ["Ferri 12', 40'"], golDx: ["Klein 77'"], mio: 'Ferri', nome: 'Marco Ferri', maglia: '#dc2626', voto: 7.4, giudizio: 'Buona partita', minuti: null, gol: 2, assist: 0, pos: 3, posL: 'In classifica', mossa: 2, titolo: 'Ferri show: 2 gol', testata: 'Sport in Rete', mister: 'Bravo, sei stato decisivo.', misterNome: 'Mancuso', prossima: 'In trasferta contro FC Friburgo', prossimaL: 'Prossima partita', tasto: 'Torna alla Home' };
const CASI = {
  marcatori: { tono: 'grande', festa: 2, gs: 7, gd: 0, golSx: ["Alvarado 4'", "Lehmann 10'", "Sosa 14'", "Kruger 24'", "Ferri 32', 40', 67'"], golDx: [], voto: 9.3, gol: 3 },
  sconfitta: { tono: 'persa', festa: 0, esito: 'Sconfitta', gs: 0, gd: 2, golSx: [], golDx: ["De Vries 8'", "Mastrangelo 62'"], voto: 5.1, giudizio: 'Giornata storta', gol: 0, mossa: -3, minuti: "Sostituito al 78'", mister: 'Sotto le aspettative. Domani si torna al lavoro.' },
  panchina: { voto: null, giudizio: null, titolo: 'Vittoria di carattere', mister: 'Oggi sei rimasto fuori. Allenati forte, il tuo momento arriva.', golSx: ["Alvarado 12'", "Lehmann 40'"] },
  rigori: { festa: 0, esito: 'Sconfitta ai rigori', tono: 'persa', comp: 'Coppa Nazionale · Quarti di Finale', gs: 1, gd: 1, pos: null, rigori: '10-11', titolo: 'Fuori ai rigori: Ferri e i suoi compagni sono stati eliminati', minuti: "Entrato al 60'", lungo: true } };

for (const tipo of ROSSO ? ['career'] : ['career', 'cup', 'naz']) {
  righe.push(`${tipo}:`);
  const A = await apriCarriera166({ vp: { width: 384, height: 758 }, mobile: true, dsf: FOTO ? 2 : 1, init, nome: 'Collaudo Fischio' }), P = A.page;
  try {
    if (tipo !== 'career') await prepara(P, tipo);
    await sleep(500); let g; const n0 = await P.evaluate(() => (window.__CPM_CAREER.snapshot().matchHistory || []).length);
    if (tipo === 'naz') g = await giocaNaz(P); else { await apriPrompt166(P); g = await gioca166(P, 'solo', { seme: 7304 }); }
    if (!g.finita) throw new Error('partita non finita');
    await sleep(2500); if (FOTO) await P.screenshot({ path: `${FOTO}/fischio-${tipo}-${ROSSO ? 'rosso' : 'verde'}.png` });
    const s = await guarda(P);
    if (!s) { const n = await P.evaluate(() => document.querySelectorAll('[data-cpm="puntino200"]').length); ok('A', false, `niente schermata unica: schede ${n}`); if (ROSSO) ok('D', n === 4, 'le quattro schede ci sono (il rosso e\' davvero il gioco di prima)'); else throw new Error('schermata assente'); }
    else {
      ok('A', s.scorre <= 1 && !s.fuori.length && s.liv <= 1, `tutto in uno schermo (gradino ${s.liv}, avanzo ${s.scorre} px, fuori: ${s.fuori.join(',') || 'niente'})`);
      ok('A', s.pieni === 1 && s.tasti === 2 && !s.puntini, `un tasto pieno (${s.pieni}) e uno facoltativo, schede ${s.puntini}`);
      ok('A', s.esito && s.titolo && s.prossima, `«${s.esito}» · «${s.titolo}» · «${s.prossima}»`);
      const sc = await P.evaluate(() => { const k = window.__CPM_SCORE; const v = typeof k === 'function' ? k() : k; return v ? [v.home, v.away].sort().join('-') : null; });
      ok('B', sc && s.punti.replace(/\s/g, '').split('-').map(Number).sort().join('-') === sc, `risultato «${s.punti}» = partita (${sc})`);
      const so = await P.evaluate(() => { const q = window.__CPM_SO1562; if (!q || !q.length) return null; const n = l => q.filter(k => k.s === l && k.e === 'goal').length; return [n('H'), n('A')]; });
      ok('B', /rigori/i.test(s.esito) ? so && (s.rigori.match(/\d+/g) || []).map(Number).sort().join('-') === so.slice().sort().join('-') : !s.rigori, `serie dei rigori «${s.rigori}» = calciati ${so ? so.join('-') : 'nessuno'}`);
      await P.click('[data-cpm="f2990-tutto"]'); await sleep(700);
      const tab = await P.evaluate(() => [...document.querySelectorAll('[role=tab]')].filter(e => e.getClientRects().length).map(e => e.innerText.trim()));
      const apri = async (i) => { await P.evaluate(i => [...document.querySelectorAll('[role=tab]')].filter(e => e.getClientRects().length)[i].click(), i); await sleep(500); if (FOTO) await P.screenshot({ path: `${FOTO}/fischio-${tipo}-dettagli-${i + 1}.png` }); };
      await apri(0); await apri(1); const pag = await P.evaluate(() => { const e = document.querySelector('[data-cpm="pagella2238"]'); return e ? e.innerText : ''; });
      ok('B', s.voto && num(s.voto) === num(pag), `voto «${s.voto}» = pagella «${pag}»`);
      await apri(2); await apri(3); const io = await P.evaluate(() => { const e = [...document.querySelectorAll('[data-cpm="classifica200-io"]')].find(e => e.getClientRects().length); return e ? e.innerText : ''; });
      if (tipo !== 'cup') ok('B', s.posto && parseInt(s.posto) === parseInt(io.trim()), `posto «${s.posto}» = classifica «${io.replace(/\s+/g, ' ').slice(0, 30)}»`);
      ok('C', tab.length === 4, `dettagli: ${tab.join(' · ')}`);
      await P.evaluate(() => window.__CPM_BACK_APP()); await sleep(900);
      ok('C', !!(await guarda(P)) && !(await P.evaluate(() => !!document.querySelector('[data-cpm="rassegna200"]'))), 'la freccia indietro torna alla schermata unica');
      await P.click('[data-cpm="post-continua-v2"]'); let ms = null; const t0 = Date.now();
      while (Date.now() - t0 < 30000) { await sleep(250); if (await P.evaluate(() => !document.querySelector('[data-cpm="fine2990"]') && !!window.__CPM_CAREER && typeof window.__CPM_CAREER.snapshot === 'function' && !!document.querySelector('.cpm-nav-tabs'))) { ms = Date.now() - t0; break; } }
      await sleep(800); const n1 = await P.evaluate(() => (window.__CPM_CAREER.snapshot().matchHistory || []).length);
      ok('D', ms != null && (tipo !== 'career' || n1 === n0 + 1), `un tocco → carriera ${ms != null ? 'si' : 'NO'} · partite salvate ${n0} → ${n1}`);
      if (tipo === 'career') for (const [w, h, gr] of [[384, 758, 0], [360, 640, 0], [360, 640, 1]]) { await P.setViewportSize({ width: w, height: h }); await grande(P, gr);
        for (const k of Object.keys(CASI)) { await P.evaluate((d) => { const C = CLUBS, l = C.slice().sort((a, b) => b.n.length - a.n.length); d.casa = d.lungo ? l[0] : C[0]; d.ospiti = d.lungo ? l[1] : C[1]; d.club = d.casa; d.avv = C[2];
            if (window.__R2990) window.__R2990.unmount(); let e = document.getElementById('f2990-prova'); if (e) e.remove(); e = document.createElement('div'); e.id = 'f2990-prova'; e.style.cssText = 'position:fixed;inset:0;z-index:2147483000'; document.body.appendChild(e);
            window.__USC2990 = 0; window.__R2990 = ReactDOM.createRoot(e); window.__R2990.render(React.createElement(Fine2990, { d, onHome() { window.__USC2990++; }, onTutto() {} })); }, { ...BASE, ...CASI[k] });
          await P.waitForSelector('#f2990-prova [data-cpm="post-continua-v2"]'); const pr = await P.evaluate(() => { document.querySelector('#f2990-prova [data-cpm="post-continua-v2"]').click(); return window.__USC2990; });
          await sleep(1800); const v = await guarda(P); const po = await P.evaluate(() => { document.querySelector('#f2990-prova [data-cpm="post-continua-v2"]').click(); return window.__USC2990; });
          if (FOTO) await P.screenshot({ path: `${FOTO}/fischio-caso-${w}${gr ? 'g' : ''}-${k}.png` });
          ok('E', v && v.scorre <= 1 && !v.fuori.length && pr === 0 && po === 1 && (k !== 'marcatori' || /Ferri 32', 40', 67'/.test(v.nomi)), `${k} ${w}x${h}${gr ? ' testo grande' : ''}: gradino ${v && v.liv}, avanzo ${v && v.scorre}, fuori ${v && (v.fuori.join(',') || 'niente')}, tocco subito ${pr} poi ${po}`); }
        await P.evaluate(() => { window.__R2990.unmount(); window.__R2990 = null; document.getElementById('f2990-prova').remove(); }); }
    }
    if (A.errs.length) ok('D', false, 'errori: ' + A.errs.slice(0, 2).join(' | '));
  } catch (e) { righe.push('  ✗ non giudicato: ' + String(e.message).slice(0, 200)); esiti.D.push(false); }
  await A.b.close(); A.srv.close();
}
righe.forEach(r => console.log(r));
const tutti = p => esiti[p].length > 0 && esiti[p].every(Boolean);
if (ROSSO) { const cade = esiti.A.length > 0 && !tutti('A') && tutti('D'); console.log(cade ? '[rosso] fischio-2990: CADE su A (come deve)' : '[rosso] fischio-2990: PASSA o non giudicato'); process.exit(cade ? 0 : 1); }
const v = ['A', 'B', 'C', 'D', 'E'].every(tutti); console.log(`[verde] fischio-2990: ${v ? 'VERDE' : 'ROSSO'}`); process.exit(v ? 0 : 1);
