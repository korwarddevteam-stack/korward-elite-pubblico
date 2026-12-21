/* [molte partite, numero dal treno] Catena dei trattenitori da un'istantanea dell'heap SU FILE, letta a pezzi: a 12 partite l'istantanea supera il
   tetto di una stringa V8 (0x1fffffe8) e JSON.parse sull'intero file non si puo' fare. Si leggono nodes/edges come numeri e strings una per una.
   catene(file, re, k) -> per i primi k nodi il cui nome soddisfa re, il percorso piu' corto dalla radice (archi deboli esclusi). */
import fs from 'fs';
function numeri(B, da) { const out = []; let i = B.indexOf(91, da) + 1, n = 0, in_ = false; for (; i < B.length; i++) { const c = B[i]; if (c >= 48 && c <= 57) { n = n * 10 + (c - 48); in_ = true; } else { if (in_) { out.push(n); n = 0; in_ = false; } if (c === 93) break; } } return Uint32Array.from(out); }
function stringhe(B, da) { const out = []; let i = B.indexOf(91, da) + 1; for (; i < B.length; i++) { const c = B[i]; if (c === 93) break; if (c !== 34) continue; let j = i + 1; while (true) { if (B[j] === 92) { j += 2; continue; } if (B[j] === 34) break; j++; }
    out.push(JSON.parse(B.slice(i, j + 1).toString('utf8'))); i = j; } return out; }
export function catene(file, re, k = 3) {
  const B = fs.readFileSync(file); const at = s => B.indexOf(Buffer.from(s));
  const mi = at('"meta"'); let d = 0, a = B.indexOf(123, mi), e = a; for (; e < B.length; e++) { if (B[e] === 123) d++; else if (B[e] === 125 && --d === 0) break; }
  const m = JSON.parse(B.slice(a, e + 1).toString()); const NF = m.node_fields.length, EF = m.edge_fields.length;
  const nodes = numeri(B, at('"nodes":')), edges = numeri(B, at('"edges":')), strs = stringhe(B, at('"strings":'));
  const ntypes = m.node_types[0], etypes = m.edge_types[0]; const N = nodes.length / NF;
  const fe = new Uint32Array(N + 1); for (let i = 0, x = 0; i < N; i++) { fe[i] = x; x += nodes[i * NF + 4] * EF; } fe[N] = edges.length;
  const name = i => strs[nodes[i * NF + 1]], type = i => ntypes[nodes[i * NF]];
  const head = new Int32Array(N).fill(-1); const nxt = new Int32Array(edges.length / EF), src = new Uint32Array(edges.length / EF);
  for (let i = 0; i < N; i++) for (let x = fe[i]; x < fe[i + 1]; x += EF) { if (etypes[edges[x]] === 'weak') continue; const to = edges[x + 2] / NF, id = x / EF; src[id] = i; nxt[id] = head[to]; head[to] = id; }
  const tg = []; for (let i = 0; i < N; i++) if (re.test(name(i))) tg.push(i);
  const out = { bersagli: tg.length, catene: [] };
  for (const t of tg.slice(0, k)) { const prev = new Map([[t, null]]); const q = [t]; let found = null;
    while (q.length && found == null) { const x = q.shift(); for (let id = head[x]; id >= 0; id = nxt[id]) { const from = src[id]; if (prev.has(from)) continue; const ex = id * EF, et = etypes[edges[ex]];
        prev.set(from, [x, (et === 'element' || et === 'hidden') ? '[' + edges[ex + 1] + ']' : strs[edges[ex + 1]]]); if (from === 0) { found = 0; break; } q.push(from); } }
    const p = []; let x = found; while (x != null && x !== t) { const [nx, en] = prev.get(x); p.push(`${type(x)}:${String(name(x)).replace(/\s+/g, ' ').slice(0, 70)} -[${en}]->`); x = nx; }
    out.catene.push(p); }
  return out;
}
