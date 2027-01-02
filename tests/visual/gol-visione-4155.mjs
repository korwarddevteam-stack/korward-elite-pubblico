#!/usr/bin/env node
/* [giro 4155 — rosso __CPM_NO_G4155] GUARDIANO «IL GOL DEL COMPAGNO DAL DISCHETTO O SU PUNIZIONE SI CONTA DOPO IL TIRO».
   Antonio, 2/1/2027: «Prima della punizione di un compagno già aveva assegnato il gol!».
   Partite VERE (partite-926.mjs, autoplay con seme, corpi spenti, primi 170 s; sul banco ogni punizione vicina si calcia in porta ed entra
   quasi sempre, __CPM_OST926 + __CPM_GOLPUN4155, uguale nei due bracci: a caso ne segna 6 su 100): un campionatore in pagina, ogni 60 ms, legge mentre la scena di sola
   visione (data-cpm=visione204) e' aperta il punteggio A SCHERMO (__CPM_TAB3301), quello del motore (__CPM_SCORE), l'esito scritto e se la
   riga di cronaca del gol e' gia' in pagina.
   VERDE: almeno un calcio del compagno finito in gol visto in scena (altrimenti NON GIUDICATO = uscita 1); in ognuno, finche' l'esito non e'
   scritto, tabellone fermo e nessuna riga del gol; dopo, tabellone +1 e riga del gol in pagina; alla fine schermo = motore.
   ROSSO (CPM_ROSSO=1): stesse partite, il tabellone o la riga arrivano prima dell'esito; uscita 0 se il difetto si vede.
   Uso: node gol-visione-4155.mjs · CPM_ROSSO=1 · CPM_NOMI=nome:seme,… · CPM_PAR */
import { partite926 } from './partite-926.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const NOMI = (process.env.CPM_NOMI || 'p926-1:2,p926-5:6,p926-7:8').split(',');
const initV = () => {
  window.__CPM_GOLPUN4155 = 1; window.__CPM_TXT487 = []; const W = window.__GV = { vis: [], fin: null }; let c = null;
  setInterval(() => { try {
    const V = document.querySelector('[data-cpm="visione204"]'), E = document.querySelector('[data-cpm="visione204-esito"]');
    const tab = window.__CPM_TAB3301 ? String(window.__CPM_TAB3301().home) : null;
    const sc = window.__CPM_SCORE ? String(window.__CPM_SCORE().home) : null;
    W.fin = { tab, sc };
    if (!V) { W.prima = tab; if (c && c.coda++ > 40) c = null; if (!c) return; }
    else if (!c || c.coda > 0) { c = { txt: V.innerText.replace(/\s+/g, ' '), prima: W.prima, q: [], coda: 0 }; W.vis.push(c); }
    const g = (window.__CPM_TXT487 || []).filter(x => x.ef === 'team_goal').pop();
    const corpo = document.body.innerText.replace(/\s+/g, ' ').toLowerCase();
    const riga = g ? corpo.includes(String(g.txt).replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 40)) : false;
    const s = { t: Math.round(performance.now()), v: !!V, e: E ? E.innerText : null, tab, sc, riga, g: g ? g.m + ' ' + String(g.txt).slice(0, 60) : null }, u = c.q[c.q.length - 1];
    if (!u || u.v !== s.v || u.e !== s.e || u.tab !== s.tab || u.sc !== s.sc || u.riga !== s.riga || u.g !== s.g) c.q.push(s);
  } catch (e) { window.__GV.err = String(e); } }, 60);
};
const initR = () => { window.__CPM_NO_G4155 = 1; };
const res = await partite926(NOMI, { rosso: false, cap: +(process.env.CPM_CAP || 170000), par: +(process.env.CPM_PAR || 3), init: ROSSO ? `(${initR})();(${initV})();` : `(${initV})();`, leggi: () => window.__GV });
let gol = 0, casi = 0, presto = 0, dopo = 0; const note = [];
for (const r of res) {
  if (r.err || r.errs) note.push(`${r.nome}: errori ${r.err || (r.errTxt || []).join(' | ')}`);
  for (const v of (r.x && r.x.vis) || []) { const e = v.q.find(s => s.e); if (process.env.CPM_V) console.log(r.nome, v.txt, 'prima', v.prima, JSON.stringify(v.q));
    if (!e || !/GOO/.test(e.e)) continue; gol++;
    const pre = v.q.filter(s => s.v && !s.e), post = v.q.filter(s => s.t >= e.t), fine = post[post.length - 1];
    const p = pre.some(s => s.tab !== v.prima || s.riga), d = fine.tab === fine.sc && fine.tab !== v.prima && post.some(s => s.riga);
    const nellaScena = pre.some(s => s.sc !== v.prima);/* il motore lo ha contato a scena aperta: e' il caso del difetto (se lo conta al minuto dopo, tabellone e riga escono da soli a scena chiusa) */
    if (nellaScena) casi++; if (p) presto++; if (nellaScena && d) dopo++;
    const anticipo = pre.find(s => s.tab !== v.prima);
    console.log(`${r.nome} «${v.txt}»: tabellone ${v.prima} → ${fine.tab}; ${anticipo ? 'cambiato ' + (e.t - anticipo.t) + ' ms PRIMA dell\'esito' : 'fermo fino all\'esito'}; riga del gol ${pre.some(s => s.riga) ? 'PRIMA' : post.some(s => s.riga) ? 'dopo' : 'MAI'}`); }
}
const ok = ROSSO ? presto > 0 : casi > 0 && !presto && dopo === casi && !note.length;
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'}: ${gol} gol del compagno in scena, ${casi} gia' contati dal motore a scena aperta, ${presto} assegnati prima del tiro, ${dopo} contati dopo${note.length ? ' · ' + note.join(' · ') : ''}`);
console.log(ok ? '✅ gol-visione-4155' : casi ? '❌ gol-visione-4155' : '❌ gol-visione-4155 NON GIUDICATO: nessun gol del compagno da fermo');
process.exit(ok ? 0 : 1);
