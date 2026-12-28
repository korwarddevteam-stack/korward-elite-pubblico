#!/usr/bin/env node
/* [giro 2762 · PO-2989] GUARDIANO: NON SI TIRA ADDOSSO AL PORTIERE (Antonio 25/12: «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali»).
   Tre misure sulle funzioni vere del gioco (gancio __CPM_F2762, solo ?cpmtest=1), senza partita:
   1) CONCLUSIONI: 400 occasioni in area del motore (x 84-98) → la scena nasce ad almeno 14,5 u dalla linea di porta;
   2) COSTRUZIONE: per ogni scena e ogni azione di tiro di piede, l'ultimo punto dell'eroe prima di calciare sta ad almeno 13 u dalla linea di porta;
   3) PROBABILITA': il punto che legge il modello dell'esito e' lo stesso di prima (differenza massima 0,01): la scena si sposta, la percentuale di gol no.
   4) SCENE A MANO [giro 2763]: nessuna scena col pallone gia' dell'eroe parte a meno di 14,5 u; rosso __CPM_NO_G2763 sotto 11;
   5) SCAMBIO E TIRO [giro 2763]: partita vera (seme 822, terzo highlight): dopo lo scambio col compagno l'eroe finisce la costruzione ad almeno 14 u; rosso almeno 1,5 u piu' vicino.
   Verde: 1, 2 e 3. Rosso (__CPM_NO_G2762): 1 e 2 cadono. Uso: node distanza-tiro-2762.mjs */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { launchBrowser, installCdnRoutes, startServer } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port; const b = await launchBrowser(); const page = await b.newPage(); await installCdnRoutes(page);
await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => !!window.__CPM_F2762, null, { timeout: 90000 });
const una = rosso => page.evaluate(rosso => {
  window.__CPM_NO_G2762 = rosso; const F = window.__CPM_F2762, G = 48.6, player = { stats: {}, position: 'ATT', name: 'P', foot: 'R' };
  const med = r => (r[0] + r[1]) / 2, q = { concl: [], tl: [], b: 0, nb: 0 };
  for (let i = 0; i < 400; i++) {
    const occ = { tipo: 'conclusione', zona: 'area', x: 84 + (i * 7 % 15), y: 30 + (i * 11 % 41), press: i % 3, liberi: i % 2, cast: { ricevente: { nome: 'A Rossi' }, difensore: { nome: 'B Neri', i: 3 }, portiere: { nome: 'C Verdi' } } };
    const s = F.concl(occ, player, 1 + i * 7919); if (!s) continue; const p = { x: med(s.startZone.x), y: med(s.startZone.y) };
    q.concl.push(Math.hypot(98.6 - p.x, (p.y - 50) * .68));
    s.actions.forEach(a => {
      const on = F.brain(a, s, p, {}, {}); window.__CPM_NO_G2762 = true; const s0 = F.concl(occ, player, 1 + i * 7919), a0 = s0.actions.find(z => z.label === a.label);
      const of = a0 && F.brain(a0, s0, { x: med(s0.startZone.x), y: med(s0.startZone.y) }, {}, {}); window.__CPM_NO_G2762 = rosso;
      if (!of) { q.b = 99; return; } q.nb++; q.b = Math.max(q.b, Math.abs(on.x - of.x), Math.abs(on.y - of.y));
      if (a.rew !== 'goal') return; const h = F.hl(s, a); if (!h || /header|volley|penalty|freekick/.test(h.type + ' ' + h.variant)) return;
      const t = F.tl(h, { x: p.x, y: p.y, reward: a.rew, support: 1, nearby_def: 1, lbl: a.label }); if (!t || !t.beats || !t.beats.length || t.beats[t.beats.length - 1].ball.kind !== 'shot') return;
      if (/CROSS|CUTBACK|PENALTY|SET_PIECE/.test(String(h.pattern))) return; const u = t.beats[t.beats.length - 1].ball.from; if (typeof u !== 'string' || !t.actors[u]) return; let e = t.actors[u]; t.beats.forEach(z => z.moves.forEach(m => { if (m.who === u) e = m.to; })); q.tl.push(Math.hypot(98.6 - e[0], (e[1] - 50) * .68));
    });
  } return q;
}, rosso);
const v = await una(false), r = await una(true);
/* [giro 2763] scene scritte a mano: ogni azione di tiro di piede col pallone gia' dell'eroe (niente tap-in, deviazioni, ribattute, errori del portiere, corner) */
const mano = pg => pg.evaluate(() => { const med = r => (r[0] + r[1]) / 2, F = window.__CPM_F2762, L = [];
  SITUATIONS.forEach((s, i) => { if (!s.startZone || s.type === 'def' || F.palla(s) !== 'feet' || /Tap-in|Deviazione|sfuggire|fuori posizione|uscito|linea di fondo|Assist rasoterra/.test(s.text)) return; const x = med(s.startZone.x), y = med(s.startZone.y);
    if (x < 70 || !s.actions.some(a => a.rew === 'goal')) return; const p = F.brain(s.actions[0], s, { x, y }, {}, {}); L.push([i, +Math.hypot(98.6 - x, (y - 50) * .68).toFixed(1), +p.x.toFixed(2)]); }); return L; });
const m1 = await mano(page), p2 = await b.newPage(); await installCdnRoutes(p2); await p2.addInitScript(() => { window.__CPM_NO_G2763 = 1; });
await p2.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded' }); await p2.waitForFunction(() => !!window.__CPM_F2762, null, { timeout: 90000 });
const m0 = await mano(p2);
/* [giro 3512 PO-3739] BORDO DELLA ZONA: l'eroe nasce in un punto qualunque della zona di partenza, quindi conta il bordo vicino alla porta e non il centro. Stesse scene di «mano».
   Verde: nessuna oltre x 84,1 (14,5 u) · rosso (__CPM_NO_G3512) almeno 15 scene oltre. */
const bordo = pg => pg.evaluate(() => { const F = window.__CPM_F2762; let n = 0; const L = []; SITUATIONS.forEach((s, i) => { if (!s.startZone || s.type === 'def' || F.palla(s) !== 'feet' || !s.actions.some(a => a.rew === 'goal') || /Tap-in|Deviazione|sfuggire|fuori posizione|uscito|linea di fondo|Assist rasoterra/.test(s.text)) return; n++; if (s.startZone.x[1] > 84.1) L.push([i, +s.startZone.x[1].toFixed(1)]); }); return { n, L }; });
const p3 = await b.newPage(); await installCdnRoutes(p3); await p3.addInitScript(() => { window.__CPM_NO_G3512 = 1; });
await p3.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded' }); await p3.waitForFunction(() => !!window.__CPM_F2762, null, { timeout: 90000 });
const bv = await bordo(page), br = await bordo(p3), okB = bv.n >= 20 && !bv.L.length && br.L.length >= 15;
/* [giro 3510 PO-3737] CORSA INTERA: scene a mano dal bordo PIU' VICINO alla porta. Si misura il punto piu' vicino alla porta di tutta la corsa di chi tira, non solo l'ultimo:
   verde = nessuna corsa porta chi tira sotto 13 u se non per 2,1 u oltre la partenza; rosso (__CPM_NO_G3510) = almeno tre azioni la superano. */
const corsa = rosso => page.evaluate(rosso => { window.__CPM_NO_G2762 = false; window.__CPM_NO_G3510 = rosso; const F = window.__CPM_F2762, L = [], D = q => Math.hypot(98.6 - q[0], (q[1] - 50) * .68); let n = 0;
  SITUATIONS.forEach((s, gi) => { if (!s.startZone || s.type === 'def' || F.palla(s) !== 'feet') return; const z = s.startZone;
    s.actions.forEach((a, k) => { if (a.rew !== 'goal') return; const h = F.hl(s, a); if (!h || /header|volley|penalty|freekick/.test(h.type + ' ' + h.variant) || /CROSS|CUTBACK|PENALTY|SET_PIECE/.test(String(h.pattern))) return;
      for (const fy of [.2, .5, .8]) { const x = z.x[1], y = z.y[0] + (z.y[1] - z.y[0]) * fy, t = F.tl(h, { x, y, reward: a.rew, support: 1, nearby_def: 1, lbl: a.label }); if (!t || !t.beats || !t.beats.length) continue;
        const u = t.beats[t.beats.length - 1].ball; if (u.kind !== 'shot' || typeof u.from !== 'string' || !t.actors[u.from]) continue; n++; const x0 = t.actors.HERO[0]; let e = t.actors[u.from]; t.beats.forEach(q => q.moves.forEach(m => { if (m.who === u.from && D(m.to) < D(e)) e = m.to; }));
        const d = Math.hypot(98.6 - e[0], (e[1] - 50) * .68); if (d < 13 && e[0] > x0 + 2.1) L.push([gi + ':' + k, +d.toFixed(1), +(e[0] - x0).toFixed(1)]); } }); }); return { n, L }; }, rosso);
const cv = await corsa(false), cr = await corsa(true);
await b.close(); srv.close();
const d = L => { const o = L.slice().sort((a, z) => a - z); return { n: o.length, min: +(o[0] || 0).toFixed(1), med: +(o[o.length >> 1] || 0).toFixed(1) }; };
const riga = (n, q) => { const c = d(q.concl), t = d(q.tl); console.log(`${n}: scena a ${c.min} u dalla porta come minimo, mediana ${c.med} (${c.n}) · calcio a ${t.min} u come minimo, mediana ${t.med} (${t.n}) · punto letto dall'esito spostato al massimo di ${q.b.toFixed(3)} (${q.nb} azioni)`); return { c, t }; };
const V = riga('VERDE', v), R = riga('ROSSO', r), giud = V.c.n >= 200 && V.t.n >= 100 && v.nb >= 300;
const okV = V.c.min >= 14.5 && V.t.min >= 13 && v.b <= 0.01, okR = R.c.min < 8 && R.t.min < 8;
if (!giud) console.log('NON GIUDICATO: troppe poche scene');
const mv = Math.min(...m1.map(z => z[1])), mr = Math.min(...m0.map(z => z[1])), sp = Math.max(...m1.map((z, i) => Math.abs(z[2] - m0[i][2]))), okM = m1.length === m0.length && m1.length >= 20 && mv >= 14.5 && sp <= 0.01 && mr < 11;
console.log(`SCENE A MANO ${okM ? 'ok' : 'KO'}: la piu' vicina parte a ${mv} u (rosso ${mr}) su ${m1.length} · punto letto dall'esito spostato al massimo di ${sp.toFixed(3)}`);
/* [giro 3136] scambio e tiro su tre scene del catalogo forzate (prima: seme 822, terza azione, che il 26/12 e' diventata un'altra azione): non dipende piu' da una partita.
   [giro 3301] dal giro 3254 chi ha il pallone e sceglie il tiro tira subito: qui quella regola e' spenta nei due bracci, cosi' lo scambio c'e' e la sua distanza si misura.
   Misura __CPM_TS2763: distanza dalla porta a cui l'eroe finisce lo scambio. Misurato: verde 14,8-14,9 u, rosso 12,8-13,0: il rosso separa se ogni scena finisce almeno 1,5 u piu' vicino. Scena mancante = non giudicato = rosso. */
/* [giro 3510] in alcune scene (gi8) oggi l'eroe tira senza scambio: sei scene, si confrontano a coppie quelle con lo scambio nei due bracci, almeno tre. */
/* [giro 3512] scene scelte su una scansione di venti: lo scambio c'e' in tutti e due i bracci */
const GI = [0, 11, 69, 70, 98, 104, 166, 172];
const film = (rosso, gi = GI.join(',')) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ts2763-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '1', CPM_GI: gi, CPM_AZ: '0', CPM_SEC: '3.5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.5', CPM_ARRAY: '__CPM_TS2763', CPM_FLAGS: '__CPM_NO_G3254' + (rosso ? ',__CPM_NO_G2763' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(Object.fromEntries(A.map(r => [+r[0] % 10000, r[1]]))); }); });
const [sv, sr2] = await Promise.all([film(0), film(1)]);
/* sotto le tre coppie le scene mancanti si rigiocano da sole, una pagina per scena: l'esito dipende dalle scene giocate prima nella stessa pagina (sul runner ne restavano due) */
for (const g of GI) { if (GI.filter(z => sv[z] != null && sr2[z] != null).length >= 3) break; if (sv[g] != null && sr2[g] != null) continue; const [a, c] = await Promise.all([film(0, String(g)), film(1, String(g))]); if (a[g] != null && c[g] != null) { sv[g] = a[g]; sr2[g] = c[g]; } }
const cop = GI.filter(g => sv[g] != null && sr2[g] != null), okS = cop.length >= 3 && Object.values(sv).every(d => d >= 14) && cop.filter(g => sv[g] - sr2[g] >= 1.5).length >= 3;
console.log(`SCAMBIO E TIRO ${okS ? 'ok' : 'KO'}: l'eroe finisce lo scambio a ${cop.map(g => `gi${g} ${sv[g]}`).join(' · ') || 'niente'} u dalla porta (rosso ${cop.map(g => sr2[g]).join(' · ') || 'niente'}) · ${cop.length} coppie`);
console.log(`BORDO DELLA ZONA ${okB ? 'ok' : 'KO'}: scene che possono nascere oltre x 84 ${bv.L.length} su ${bv.n} ${JSON.stringify(bv.L.slice(0, 6))} (rosso ${br.L.length})`);
const okC = cv.n >= 100 && !cv.L.length && new Set(cr.L.map(z => z[0])).size >= 3; console.log(`CORSA INTERA ${okC ? 'ok' : 'KO'}: corse sotto porta ${cv.L.length} su ${cv.n} ${JSON.stringify(cv.L.slice(0, 6))} (rosso ${cr.L.length}: ${JSON.stringify(cr.L.slice(0, 8))})`);
const ok = giud && okB && okC && okV && okR && okM && okS; console.log(ok ? '✅ distanza-tiro-2762: si tira da una distanza vera e la percentuale di gol non cambia' : `❌ distanza-tiro-2762 ROSSO (verde ${okV} · braccio rosso ${okR})`); process.exit(ok ? 0 : 1);
