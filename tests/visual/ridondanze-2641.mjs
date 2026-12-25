#!/usr/bin/env node
/* [giri 2641-2650 · PO-2868-2877] SECONDO GIRO «bisogna evitare informazioni ridondanti, inutili e fuori contesto» (Antonio 25/12): finestre, scritte sopra
   le scene 3D fuori partita, Club, Profilo, Opzioni e diario. 384x758, testo normale e 130%. Ogni parte pretende DUE cose: il doppione non c'e' piu' E la
   cosa che serve (domanda e risposte, avversario, tasto, compito) c'e' ancora.
   I intervista (2641) · S impulso (2642) · V verifica, ufficio, bordo campo (2643) · T titoli delle scene (2644) · P pullman, volo, sorteggio (2645)
   F presentazione al club (2646) · C club e profilo (2648) · O opzioni (2649) · D diario (2650).
   Rosso (CPM_ROSSO=1, __CPM_NO_G2641..2650): ogni parte torna rossa. «Non giudicato» = rosso nei due bracci. CPM_FOTO=1: foto in out/ridondanze-2641/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO === '1', OUT = 'out/ridondanze-2641'; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const leggi = f => { const j = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url), 'utf8')); const s = j['cpm-v3'] || j; const o = typeof s === 'string' ? JSON.parse(s) : s; return o.player ? o : { phase: 'career', player: o }; };
const CLUB = { id: 'prova2641', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, OPP = { ...CLUB, id: 'opp2641', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff' };
const PL = { name: 'Marco Ferrante', avatarId: 3, jerseyNum: 9, club: CLUB, season: 1 };
const difetti = {}, ciechi = [], err = [], viste = new Set(); const no = (k, m) => { (difetti[k] = difetti[k] || []).push(m); console.log(`  [${k}] ${m}`); };
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function apri(pc, save, patch = {}, corpi = FOTO) {
  const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(c);
  const p = await c.newPage(); p.on('pageerror', e => err.push(e.message)); const s = save && leggi(save); if (s) Object.assign(s.player, patch);
  await p.addInitScript(([s, r, pc, glb]) => { window.__CPM_GLB = glb; if (r) for (let n = 2641; n <= 2650; n++) window['__CPM_NO_G' + n] = 1;
    if (s) localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', pc > 100 ? '30' : '0'); }, [s, ROSSO, pc, corpi]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  if (s) { await p.getByText(/^\s*continua/i).last().click().catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    await p.evaluate(() => { for (let i = 0; i < 6; i++) window.__CPM_CAREER.dismiss(); }); await sleep(500); }
  p.foto = async n => { if (FOTO) await p.screenshot({ path: `${OUT}/${ROSSO ? 'prima' : 'dopo'}-${n}-${pc}.png` });
    const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (x > 1) no('X', `${n} ${pc}%: si scorre di lato di ${x} px`); };
  p.fine = () => c.close(); return p;
}
/* legge il testo di un selettore; se la schermata non c'e' la parte e' «non giudicata» */
async function testo(p, sel, k) { const ok = await p.waitForSelector(sel, { timeout: 20000 }).then(() => true).catch(() => false); if (!ok) { ciechi.push(k); return null; } await sleep(700); viste.add(k); return p.evaluate(s => document.querySelector(s).innerText, sel); }
const serve = (k, t, re, che) => { if (t != null && !re.test(t)) no('MANCA-' + k, `sparito ${che}`); };
const via = (k, t, re, che) => { if (t != null && re.test(t)) no(k, che + ` («${(t.match(re) || [''])[0].replace(/\s+/g, ' ').slice(0, 60)}»)`); };

async function finestre(pc) {
  const p = await apri(pc, 'save-c177-s5w20.json', { ivToni194: { diplomatico: 2 } }), PAN = '.cpm-pan150';
  await p.evaluate(() => window.__CPM_CAREER.forceInterview('weekly'));
  let t = await testo(p, PAN, 'intervista ' + pc); await p.foto('intervista');
  via('I', t, /SETTIMANALE/, `${pc}%: etichetta «settimanale»`); via('I', t, /in fila|in sala/, `${pc}%: i colleghi «in fila» prima della risposta`); via('I', t, /Scegli il tono/, `${pc}%: la spiegazione del tono a chi ha gia' risposto`);
  serve('I', t, /«[^»]{8,}»[^]*«[^»]{5,}»/, 'domanda o risposte');
  for (let i = 0; i < 4; i++) { const f = await p.evaluate(() => { if (document.querySelector('[data-cpm="prima-pagina24"]')) return 1; const x = document.querySelector('[data-cpm="risposta24"]'); if (x) x.click(); return 0; }); await sleep(900); if (f) break; }
  t = await testo(p, '[data-cpm="prima-pagina24"]', 'prima pagina ' + pc); await p.foto('prima-pagina');
  via('I', t, /St\. \d+ · Sett|^di \S+/m, `${pc}%: data e firma gia' scritte nella testata`); serve('I', t, /Domani in edicola/i, 'la prima pagina');
  await p.evaluate(() => { [...document.querySelectorAll('[data-cpm="prima-pagina24"] button')].pop()?.click(); }); await sleep(900);
  await p.evaluate(() => { for (let i = 0; i < 4; i++) window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.apriSettimana('impulso'); });
  t = await testo(p, '[data-cpm="settimana23"]', 'impulso ' + pc); await p.foto('impulso');
  via('S', t, /^(Settimana \d+|Scelta|Tensione|Opportunità|Conseguenza|personale)$/mi, `${pc}%: settimana o categoria sopra l'impulso`); serve('S', t, /Impulso della settimana[^]{40,}/i, "il testo dell'impulso");
  await p.evaluate(() => { for (let i = 0; i < 4; i++) window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.apriVerifica421(); }); await sleep(600);
  t = await testo(p, '[data-cpm="testa1266"]', 'verifica ' + pc); if (t != null) t = await p.evaluate(() => { let e = document.querySelector('[data-cpm="testa1266"]'); return (e.closest('[data-cpm="ufficio862"]') || e.closest('[data-cpm="finestra-corpo"]') || e.parentElement.parentElement).innerText; }); await p.foto('verifica');
  via('V', t, /settimana \d+|Come rispondi/i, `${pc}%: settimana e domanda superflua nella verifica del mister`); serve('V', t, /Verifica trimestrale[^]*«[^»]+»/i, 'la frase del mister');
  await p.fine();
}
async function schede(pc) {
  const D = [['m1', '3 vittorie consecutive!', 'Striscia vincente: 3 partite di fila · S.5'], ['m2', 'Obiettivo: Segna 15 gol', 'Traguardo stagionale completato! S.5 · Settimana 12'], ['m3', '100 GOL', 'S.5 · Settimana 9'], ['m4', 'Verifica trimestrale: ottima forma', 'W.8 — risposta: "Darò il massimo"'], ['m5', 'Gol decisivo', 'Vinto il derby di Coppa (2-1) · S.5']]
    .map(([, headline, body], i) => ({ season: 5, week: 9 + i, type: 'milestone', e: '🏆', headline, body, color: '#16a34a' }));
  const p = await apri(pc, 'save-c177-s5w20.json', { diary: D, season: 5 });
  await p.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(1500);
  const apriTutto = async () => { for (let g = 0; g < 4; g++) { await p.evaluate(() => { for (const e of document.querySelectorAll('button[aria-expanded="false"]')) if (!e.closest('nav')) e.click(); }); await sleep(500); } };
  const note = await p.evaluate(() => [...document.querySelectorAll('[data-gruppo235]')].map(e => e.innerText).join('\n')); viste.add('gruppi ' + pc); if (!note) ciechi.push('gruppi ' + pc); via('C', note, /\d+ sezion[ei]/, `${pc}%: «N sezioni» nei gruppi del Profilo`);
  await apriTutto(); let t = await testo(p, '[data-cpm="sfide-390"]', 'sfide ' + pc); await p.evaluate(() => document.querySelector('[data-cpm="sfide-390"]')?.scrollIntoView({ block: 'center' })); await sleep(300); await p.foto('sfide');
  via('C', t, /Duecento|Trecento|Quattrocento|Cento volte|La fascia al braccio|aperte dalla stagione/i, `${pc}%: la sfida ripete il suo titolo`); serve('C', t, /72 o meno[^]*\d+\/\d+/, 'il requisito o il conto delle sfide');
  t = await testo(p, '[data-cpm="diario-sfoglia"]', 'diario ' + pc); await p.evaluate(() => document.querySelector('[data-cpm="diario-sfoglia"]')?.scrollIntoView({ block: 'center' })); await sleep(300); await p.foto('diario');
  via('D', t, /S\.5|W\.8|Striscia vincente|Traguardo stagionale/, `${pc}%: il diario riscrive stagione, settimana o titolo`);
  if (t != null && !ROSSO) for (const [re, che] of [[/Obiettivo raggiunto: Segna 15 gol/, "l'obiettivo raggiunto"], [/Hai risposto: «Darò il massimo»/, 'la risposta data'], [/Vinto il derby di Coppa \(2-1\)/, 'il fatto della partita'], [/Settimana 9/, 'la settimana']]) serve('D', t, re, che);
  await p.evaluate(() => window.__CPM_CAREER.goTab('club')); await sleep(1200); await apriTutto();
  const pz = await p.evaluate(() => { const e = [...document.querySelectorAll('button')].find(x => /^Piazzamenti/i.test(x.innerText)); if (!e) return null; let q = e; while (q && !/S\.\d/.test(q.innerText)) q = q.parentElement; e.scrollIntoView({ block: 'start' }); if (!q) return null;
    const r = [...q.querySelectorAll('span')].filter(s => /^S\.\d+$/.test(s.innerText.trim())).map(s => s.nextElementSibling.nextElementSibling.innerText.replace(/[^\p{L}\d ]/gu, '').trim()); return r; }); await sleep(300); await p.foto('piazzamenti');
  if (!pz || pz.length < 3) ciechi.push('piazzamenti ' + pc); else { viste.add('piazzamenti ' + pc); if (pz.some((x, i) => i && x && x === pz[i - 1])) no('C', `${pc}%: la stessa lega scritta su ${pz.filter((x, i) => i && x === pz[i - 1]).length + 1} righe di fila`); if (!pz[0]) no('MANCA-C', 'la lega sulla prima riga'); }
  await p.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /opzioni|impostazioni/i.test(b.getAttribute('aria-label') || b.title || b.innerText || '')); x && x.click(); }); await sleep(1500);
  const o = await p.evaluate(() => { const e = [...document.querySelectorAll('div')].filter(x => /Testo grande/.test(x.innerText || '') && /Privacy/i.test(x.innerText || '')).pop(); return e ? e.innerText : null; }); await p.foto('opzioni');
  if (!o) ciechi.push('opzioni ' + pc); else { viste.add('opzioni ' + pc); via('O', o, /salvano automaticamente|due gradini|resta quello di prima|riprende automaticamente/, `${pc}%: spiegazioni superflue nelle Opzioni`); serve('O', o, /Testo grande[^]*30%[^]*menu principale/i, 'testo grande o uscita al menu'); }
  await p.fine();
}
async function scene(pc) {
  const V = [
    ['T', 'infermeria', '1018', { tipo: 'visita', club: CLUB, label: 'Visita' }, '[data-cpm="infermeria1018"]', /^Infermeria$|Il primo giorno/mi, /^(?=[^]*Visite mediche)(?=[^]*idoneo)/i],
    ['T', 'fisio', '1018', { tipo: 'fisio', club: CLUB, label: 'Stiramento' }, '[data-cpm="infermeria1018"]', /^Infermeria$|Stiramento ·/mi, /^(?=[^]*Fisioterapia)(?=[^]*Stiramento)/i],
    ['T', 'autografi', null, ['AutografiScena883', { aut: { gradino: 2 }, player: PL }], '[data-cpm="autografi883"]', /centro sportivo|ti aspettano/i, /Autografi[^]*Ora sei «/i],
    ['T', 'spot', null, ['ImpegnoScena863', { imp: { tipo: 'ospedale' }, player: PL }], '[data-cpm="impegno863"]', /Fuori dal campo/i, /reparto pediatrico/i],
    ['T', 'firma', null, ['FirmaScena1019', { firma: { tipo: 'trasferimento', club: CLUB, anni: 3 }, player: PL }], '[data-cpm="firma1019"]', /Ufficio del presidente/i, /Firma con Atletico Valdora · 3 anni/i],
    ['P', 'pullman', '1020', { club: CLUB, opp: OPP, stadio: 'Stadio Montebruno' }, '[data-cpm="pullman1020"]', /arriva allo stadio/i, /Stadio Montebruno[^]*contro Real Montebruno/i],
    ['P', 'volo', '1348', { club: CLUB, opp: OPP, stadio: 'Stadio Montebruno' }, '[data-cpm="aereo1348"]', /è atterrato/i, /Trasferta europea[^]*domani contro Real Montebruno/i],
    ['P', 'sorteggio', '1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea' }, { ...OPP, id: 'o3', n: 'FK Dravo' }], comp: 'UCL' }, '[data-cpm="sorteggio1021"]', /notte dei sorteggi/i, /sorteggio del|Nel girone|Il girone/i],
    ['V', 'ufficio', null, ['UfficioColloquio862', { tema: 'fiducia', club: CLUB, coachName: 'Carlo Bruni', width: 380, children: 'corpo' }], '[data-cpm="ufficio862"]', /Ufficio del mister/i, /Salta/i, '__CPM_UFFICIO862'],
    ['V', 'bordocampo', null, ['BordoCampo876', { compito: { breve: 'Segna almeno un gol', testo: "Attacca l'area.", opp: 'Real Montebruno' }, club: CLUB, coachName: 'Carlo Bruni' }], '[data-cpm="bordocampo876"]', /A bordo campo/i, /Il tuo compito[^]*Segna almeno un gol[^]*Ricevuto/i, '__CPM_BC876'],
    ['F', 'presentazione', null, ['ClubPresentationScreen', { club: CLUB, contractType: 'Contratto Standard', playerName: 'Marco Ferrante', cop: 1 }], '#banco2641', /Manchette|firma per|storia a Atletico/i, /Atletico Valdora[^]*Contratto Standard[^]*Inizia la tua storia/i],
  ];
  const p = await apri(pc, null, {}, true);
  for (const [k, nome, gancio, pr, sel, doppio, resta, flag] of V) {
    await p.evaluate(([g, pr, fl]) => { if (fl) window[fl] = 1; document.querySelectorAll('#banco2641,[id^="banco1"]').forEach(e => { try { e._r && e._r.unmount(); } catch (_e) {} e.remove(); }); document.getElementById('root').style.display = 'none';
      if (g) return void window['__CPM_APRI' + g](pr);
      const el = document.createElement('div'); el.id = 'banco2641'; el.style.cssText = 'padding:12px'; document.body.appendChild(el); el._r = ReactDOM.createRoot(el); const f = () => {}; el._r.render(React.createElement((0, eval)(pr[0]), { ...pr[1], onFine: f, onOk: f, onContinue: f })); }, [gancio, pr, flag]);
    let t = await testo(p, sel, nome + ' ' + pc); if (FOTO) await sleep(nome === 'autografi' ? 6500 : 4000); t = t == null ? null : await p.evaluate(s => (document.querySelector(s) || {}).innerText || '', sel).then(x => x || t); await p.foto(nome);
    via(k, t, doppio, `${pc}%: ${nome}, scritta che ripete la scena`); serve(k, t, resta, `il testo utile di «${nome}»`);
  }
  await p.fine();
}
for (const pc of [100, 130]) { await finestre(pc); await schede(pc); await scene(pc); }
await b.close(); srv.close();
const ATTESE = ['I', 'S', 'V', 'T', 'P', 'F', 'C', 'O', 'D'], rosse = ATTESE.filter(k => difetti[k]), manca = Object.keys(difetti).filter(k => /^MANCA|^X/.test(k));
console.log(`schermate giudicate ${viste.size} · parti coi doppioni: ${rosse.join(' ') || 'nessuna'} · errori ${err.length}${err.length ? ' ' + err[0] : ''} · non giudicate: ${ciechi.join(', ') || 'nessuna'}`);
const ok = !ciechi.length && !err.length && !manca.length && (ROSSO ? rosse.length === ATTESE.length : !rosse.length);
console.log(ROSSO ? (ok ? 'ROSSO: ogni parte torna coi doppioni (come deve)' : 'ROSSO: qualcosa non distingue i due bracci') : (ok ? 'VERDE' : 'VERDE: CADE')); process.exit(ok ? 0 : 1);
