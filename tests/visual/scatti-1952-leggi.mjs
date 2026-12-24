#!/usr/bin/env node
/* [giro 1952] Lettura dei dati di scatti-1952.mjs: scatti per fase e per causa, e per ognuno le funzioni della sua finestra (profilo CPU).
   Uso: node scatti-1952-leggi.mjs /tmp/scatti-1952 [quanti scatti stampare] */
import fs from 'node:fs';
const base = process.argv[2] || '/tmp/scatti-1952', TOP = +(process.argv[3] || 25);
const D = JSON.parse(fs.readFileSync(base + '.json', 'utf8')), P = JSON.parse(fs.readFileSync(base + '.cpuprofile', 'utf8'));
const fr = D.fr; /* [ts, js, fase, link, tex, texMB, mut, heapMB] */
const byId = new Map(P.nodes.map(n => [n.id, n])); const par = new Map(); for (const n of P.nodes) for (const c of (n.children || [])) par.set(c, n.id);
const orig = P.startTime / 1000 - D.t0p; let t = P.startTime; const st = P.samples.map((id, i) => { t += P.timeDeltas[i] || 0; return [t / 1000 - orig, id]; });
const nome = id => { const c = byId.get(id).callFrame; return `${c.functionName || '(anon)'}${/three\.min/.test(c.url) ? '·three' : ''}:${c.lineNumber + 1}`; };
const radiceGioco = id => { let x = id; while (x) { const c = byId.get(x).callFrame; if (c.url && !/three\.min/.test(c.url) && c.functionName && !/^\((root|program|idle|garbage collector)\)$/.test(c.functionName)) return nome(x); x = par.get(x); } return nome(id); };
const finestra = (a, b) => { const self = {}, gioco = {}; let gc = 0, prog = 0, idle = 0, js = 0; let lo = 0, hi = st.length; while (lo < hi) { const m = (lo + hi) >> 1; if (st[m][0] < a) lo = m + 1; else hi = m; }
  for (let i = lo; i < st.length && st[i][0] <= b; i++) { const id = st[i][1], f = byId.get(id).callFrame.functionName, d = (st[i + 1] ? st[i + 1][0] - st[i][0] : 1);
    if (f === '(idle)') idle += d; else if (f === '(program)') prog += d; else if (f === '(garbage collector)') gc += d; else { js += d; const k = nome(id); self[k] = (self[k] || 0) + d; const g = radiceGioco(id); gioco[g] = (gioco[g] || 0) + d; } }
  const top = o => Object.entries(o).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([k, v]) => `${k} ${v.toFixed(0)}`).join(' · ');
  return { gc, prog, idle, js, self: top(self), gioco: top(gioco) }; };
const perFase = {}; for (let i = 1; i < fr.length; i++) { const g = fr[i][0] - fr[i - 1][0], f = fr[i][2] || '?'; (perFase[f] = perFase[f] || []).push(g); }
const med = {}; for (const [f, a] of Object.entries(perFase)) { const s = [...a].sort((x, y) => x - y); med[f] = s[Math.floor(s.length / 2)]; }
console.log(`partita ${D.fine ? 'finita' : 'NON finita'} al ${D.ultimoMin}' · ${fr.length} fotogrammi · errori di pagina ${D.pe.length}`);
console.log('mediana dell\'intervallo per fase: ' + Object.entries(med).map(([f, m]) => `${f} ${m.toFixed(0)} ms (${perFase[f].length})`).join(' · '));
const sc = []; for (let i = 1; i < fr.length; i++) { const g = fr[i][0] - fr[i - 1][0], f = fr[i][2] || '?'; if (g > 50 && g > 2.5 * med[f]) sc.push(i); }
const cause = {}; const righe = [];
for (const i of sc) { const [ts, js, ph, link, tex, texMB, mut, hp] = fr[i], g = ts - fr[i - 1][0], w = finestra(fr[i - 1][0], ts); const dHeap = hp - fr[i - 1][7];
  /* il lavoro che ha ritardato QUESTO fotogramma e' quello del fotogramma precedente (js di i-1) piu' cio' che e' girato fra i due */
  const prev = fr[i - 1]; let c;
  if (prev[3] + link > 0) c = 'compilazione'; else if (w.gc > 0.3 * g || dHeap < -3) c = 'spazzino'; else if (prev[5] + texMB > 1) c = 'trame caricate';
  else if (prev[1] > 0.6 * g) c = 'JS del fotogramma'; else if (w.js > 0.5 * g) c = 'compito fuori dal fotogramma'; else if (w.prog > 0.5 * g) c = 'disegno / motore'; else c = 'altro';
  cause[c] = (cause[c] || 0) + 1; righe.push({ g, c, ph, js: prev[1], link: prev[3] + link, tex: prev[4] + tex, texMB: +(prev[5] + texMB).toFixed(1), mut: prev[6], dHeap: +dHeap.toFixed(1), w }); }
console.log(`scatti (>50 ms e >2,5x la mediana della fase): ${sc.length} · per causa: ${JSON.stringify(cause)}`);
const ph = {}; for (const r of righe) ph[r.ph] = (ph[r.ph] || 0) + 1; console.log('per fase: ' + JSON.stringify(ph));
const peggio = [...righe].sort((a, b) => b.g - a.g).slice(0, TOP);
for (const r of peggio) console.log(`${r.g.toFixed(0).padStart(5)} ms ${r.ph.padEnd(10)} ${r.c.padEnd(28)} js ${r.js} · prog ${r.link} · trame ${r.tex}/${r.texMB} MB · dom ${r.mut} · heap ${r.dHeap} · gc ${r.w.gc.toFixed(0)} · sw ${r.w.prog.toFixed(0)}\n        gioco: ${r.w.gioco}\n        proprie: ${r.w.self}`);
const tot = {}; for (const r of righe) for (const part of r.w.gioco.split(' · ')) { const m = part.match(/^(.*) (\d+)$/); if (m) tot[m[1]] = (tot[m[1]] || 0) + +m[2]; }
console.log('funzioni del gioco piu\' presenti negli scatti (ms sommati): ' + Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([k, v]) => `${k} ${v}`).join(' · '));
