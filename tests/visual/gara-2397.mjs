#!/usr/bin/env node
/* [giro 2397 · PO-2624] GUARDIANO «le scelte della settimana si sentono il giorno della partita» (solo parole, momenti che c'erano gia').
   A. regole, su giocatori scritti a mano: la promessa si cita una volta sola, mai a un altro mister, mai dopo che il seguito l'ha chiusa;
      il compagno solo al primo tuo gol giocato dopo l'aiuto, solo se e' ancora in rosa; fuori dal club (Nazionale) e in un altro club niente.
   B. il discorso vero prima di una partita pesante (startMatch) contiene la promessa e la frase di prima; la seconda volta non la ripete.
   C. lo spogliatoio 3D (derby): il mister ha letto l'intervista.
   D. una partita di campionato vera fino al fischio, 360x740 col testo a +30%: la scheda 2 dice quello che la regola prevede per il risultato
      uscito (compagno se hai segnato, mister se il voto e' almeno 7) e niente esce di lato. Se la partita non lo permette si cambia seme
      (fino a 3, dichiarato); mai uscito = non giudicato = rosso.
   Rosso (--rosso, __CPM_NO_G2397): A, B, C e D devono cadere. */
import { mkdirSync } from 'node:fs';
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166, gioca166 } from './lib/partita-166.mjs';
const ROSSO = process.argv.includes('--rosso'), init = ROSSO ? { __CPM_NO_G2397: 1 } : {}; const OUT = 'out/gara-2397'; mkdirSync(OUT, { recursive: true });
const giu = new Set(); const dice = (n, x, t) => { if (!x) giu.add(n); console.log(`${n} ${t} ${x ? '✓' : '✗'}`); }; const nomeF = ROSSO ? 'rosso' : 'verde', err = [];
/* la memoria come la scrivono i gesti veri (promessa2394, risposta2395, spogliatoio2395), quattro settimane fa */
const semina = (P, extra) => P.evaluate((extra) => { const C = window.__CPM_CAREER, p = C.snapshot(), q = { ...p, week: (p.week || 1) - 4, impMem: {} }; if (q.week < 1) { q.season -= 1; q.week += 38; } const mate = (p.teammates || [])[0].name;
  let m = promessa2394(q, 'Ha ragione. Alzo il ritmo da domani.').impMem; m = risposta2395({ ...q, impMem: m }, { txt: 'Io non devo dimostrare niente a nessuno.', ef: { t: -4 } }, 'x', 'Sprint Sportivo').impMem; if (extra.mate !== false) m = spogliatoio2395({ ...q, impMem: m }, 'sm_amico_problema', 0, mate).impMem;
  C.patch({ impMem: m, matchHistory: [], ...(extra.p || {}) }); return mate; }, extra || {});
const G = await apriCarriera166({ vp: { width: 384, height: 758 }, mobile: true, init, nome: 'Dino Prova' }), P = G.page;
try {
  const mate = await semina(P); await sleep(400);
  const a = await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), ora = absW154(p), g = (o) => dopoGara2397(p, { club: true, gol: 1, voto: 7.4, persa: false, ...o }), con = (o) => ({ ...p, ...o }), mh = [{ season: p.season, week: p.week - 2, won: true, goals: 1, rating: 7.5 }], G1 = { club: true, gol: 1, voto: 7.4, persa: false };
    const d = discorso2397(p); return { d: d && d.testo, d2: d && discorso2397(con({ impMem: { ...p.impMem, ...d.segna } })), dAltro: discorso2397(con({ coach: { ...p.coach, name: 'Un Altro' } })), dChiusa: discorso2397(con({ impMem: { ...p.impMem, wi_s93_mantenuta: { c: 0, a: ora } } })), dClub: discorso2397(con({ club: { ...p.club, id: 'zz' } })),
      gol: g(), zero: g({ gol: 0 }), basso: g({ gol: 0, voto: 6.4 }), persa: g({ persa: true }), naz: g({ club: false }), dopo: dopoGara2397(con({ matchHistory: mh }), G1), simulata: dopoGara2397(con({ matchHistory: [{ ...mh[0], simulated: true }] }), G1), via: dopoGara2397(con({ teammates: [] }), { ...G1, voto: 6.5 }), s: spogliatoio2397(p, 'derby'), sNaz: spogliatoio2397(p, 'nazionale') }; });
  dice('A', /Prova, quattro settimane fa mi hai detto: “Ha ragione\. Alzo il ritmo da domani\.” Oggi/.test(a.d || '') && !a.d2 && !a.dAltro && !a.dChiusa && !a.dClub, `discorso: «${a.d}» · ripetuto ${!!a.d2} · altro mister ${!!a.dAltro} · promessa chiusa ${!!a.dChiusa} · altro club ${!!a.dClub}`);
  dice('A', a.gol && a.gol.tipo === 'compagno' && a.gol.nome === mate && a.simulata && a.simulata.tipo === 'compagno' && !(a.dopo) && !a.via && !a.persa && !a.naz && !a.basso && a.zero && a.zero.tipo === 'mister', `fischio finale: ${JSON.stringify(a.gol)} · senza gol ${JSON.stringify(a.zero)} · voto basso ${a.basso} · persa ${a.persa} · Nazionale ${a.naz} · secondo gol ${JSON.stringify(a.dopo)} · compagno partito ${a.via}`);
  dice('A', a.s && /giornali/.test(a.s.mister) && a.s.cap.n === mate && !a.sNaz, `spogliatoio: ${JSON.stringify(a.s)}`);
  /* B */
  await P.evaluate(() => { window.__peso2397 = window.calcMatchWeight; window.calcMatchWeight = () => 7; window.__CPM_CAREER.patch({ tutorialDone: false, presentato214: true }); }); await sleep(300);
  const leggi = async () => { const r = await P.evaluate(() => String(window.__CPM_CAREER.playMatch(true))); let t = null; for (let i = 0; i < 20 && !t; i++) { await sleep(250); t = await P.evaluate(() => { const e = document.querySelector('[data-cpm="discorso215"]'); return e ? e.parentElement.nextElementSibling.innerText : null; }); } return { r, t }; };
  const b1 = await leggi(); await P.screenshot({ path: `${OUT}/discorso-${nomeF}.png` });
  dice('B', /Alzo il ritmo da domani/.test(b1.t || '') && (b1.t || '').length > 130, 'discorso a schermo: ' + JSON.stringify(b1));
  const segn = await P.evaluate(() => { const m = window.__CPM_CAREER.snapshot().impMem; return !!(m.gd_2397 && m.gd_2397.a === m.pr_2394.a); }); if (!ROSSO) dice('B', segn, 'promessa segnata come gia\' citata');
  /* C */
  await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); window.__CPM_APRI854({ tipo: 'derby', club: p.club, avatarId: 0, heroNum: 10, heroName: p.name, compagni: [], mister: p.coach, memo2397: spogliatoio2397(p, 'derby') }); });
  let c = ''; for (let i = 0; i < 80 && !c; i++) { await sleep(300); c = await P.evaluate(() => { const e = document.querySelector('#banco854 [data-cpm="frase854"]'); return e && getComputedStyle(e).opacity > 0.9 ? document.querySelector('#banco854 [data-cpm="testo854"]').innerText : ''; }); }
  await P.screenshot({ path: `${OUT}/spogliatoio-${nomeF}.png` }); dice('C', /ai giornali/.test(c), 'spogliatoio: ' + c); err.push(...G.errs);
} finally { await G.b.close(); G.srv.close(); }
/* D */
let fatto = false, daComp = !ROSSO;/* 7304 bis: il gol si dichiara dalla sonda (la partita col gol dell'eroe non si sa quando esce), per vedere a schermo il riquadro del compagno */
for (const seme of ['7304bis', 7304, 7311, 7322]) { const bis = seme === '7304bis'; if (bis && ROSSO) continue; const g = await apriCarriera166({ vp: { width: 360, height: 740 }, mobile: true, init, nome: 'Dino Prova' }), Q = g.page;
  try { const mate = await semina(Q, { p: { ovr: 88, stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 92])) } }); await sleep(400); if (bis) await Q.evaluate(() => { const f = window.dopoGara2397; window.dopoGara2397 = (p, g) => f(p, { ...g, gol: 1, persa: false }); }); await apriPrompt166(Q); const r = await gioca166(Q, 'solo', { seme: parseInt(seme) }); if (!r.finita) { console.log(`D seme ${seme}: partita non finita`); continue; }
    await Q.evaluate(() => { localStorage.setItem('cpm-testo-grande', '30'); applicaTesto234(30); }); await sleep(700); await Q.evaluate(() => document.querySelectorAll('[data-cpm="puntino200"]')[1].click()); await sleep(600);
    const d = await Q.evaluate(() => { const v = parseFloat((document.querySelector('[data-cpm="pagella2238"]') || {}).innerText?.replace(',', '.')), co = document.querySelector('[data-cpm="compagno2397"]'), mi = document.querySelector('[data-cpm="mister2397"]'), e = co || mi, q = e && e.getBoundingClientRect(); return { v, gol: +(/(\d+)\s*\n?\s*GOL/i.exec(document.body.innerText) || [])[1], ev: [...document.querySelectorAll('[data-cpm="momenti202"] > div')].map(x => x.innerText.replace(/\n/g, ' ')), co: co && co.innerText, mi: mi && mi.innerText, l: q && Math.round(q.left), r: q && Math.round(q.right), W: innerWidth, sw: document.documentElement.scrollWidth }; });
    if (d.co || d.mi) await Q.evaluate(() => (document.querySelector('[data-cpm="compagno2397"]') || document.querySelector('[data-cpm="mister2397"]')).scrollIntoView({ block: 'center' })); await sleep(300); await Q.screenshot({ path: `${OUT}/fischio-${nomeF}-${seme}.png` });
    console.log(`  seme ${seme}: risultato ${JSON.stringify(r.score)} voto ${d.v} · ${d.ev.join(' / ')}`); err.push(...g.errs);
    if (ROSSO) { if (!d.co && !d.mi) { dice('D', false, 'nessun richiamo a schermo'); fatto = true; break; } }
    else if (d.co || d.mi) { dice('D', d.l >= 0 && d.r <= d.W && d.sw <= d.W && (d.co ? d.co.toUpperCase().includes(mate.toUpperCase()) : d.v >= 7), `a schermo «${(d.co || d.mi).replace(/\n/g, ' ')}» x ${d.l}-${d.r} su ${d.W}`); if (bis) { daComp = !d.co; continue; } fatto = true; break; }
  } finally { await g.b.close(); g.srv.close(); } }
if (daComp) dice('D', false, 'riquadro del compagno mai visto');
if (!fatto) dice('D', false, 'non giudicato: in tre semi nessun gol e nessun voto da 7');
dice('E', !err.length, `errori ${err.length} ${err[0] || ''}`);
const L = [...giu].join(' ');
if (ROSSO) { const v = ['A', 'B', 'C', 'D'].every(x => giu.has(x)) && fatto; console.log(v ? `PASS gara-2397 · braccio rosso: il difetto si vede (${L})` : `FAIL gara-2397 · braccio rosso cieco: caduti solo ${L}`); process.exit(v ? 0 : 1); }
console.log(giu.size ? `FAIL gara-2397 · braccio verde: ${L}` : 'PASS gara-2397 · braccio verde'); process.exit(giu.size ? 1 : 0);
