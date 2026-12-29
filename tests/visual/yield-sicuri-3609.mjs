#!/usr/bin/env node
/* [giro 3609 · PO-3836] guardiano statico: I PUNTI DI PAUSA DEL MONTAGGIO DELLA PARTITA SONO SICURI.
   Il montaggio di ThreeMatchView (src/12) e' un generatore (giro 3587) che si ferma a ogni `yield` e riparte al compito dopo:
   nella pausa possono girare le callback asincrone (then/catch/finally, setTimeout, requestAnimationFrame, addEventListener,
   osservatori, on...=) gia' create. Se una di queste nomina — anche passando da un helper del corpo — un let/const/class
   dichiarato DOPO il punto di pausa, nel telefono si ha un ReferenceError (zona morta) solo quando il caso la fa girare li'.
   Il guardiano legge src/12 con Babel e controlla ogni yield del corpo.
   Due bracci nella stessa corsa. VERDE: almeno 25 punti di pausa, nessuno a rischio. ROSSO: si aggiunge un punto alla riga
   dei cartelloni, dopo il caricamento dei corpi (le callback dei modelli nominano refMesh, oppMesh, ...), e il guardiano deve
   trovarlo. Senza browser, pochi secondi. */
import fs from 'node:fs'; import { createRequire } from 'node:module';
const B = createRequire(import.meta.url)('@babel/standalone'); const T = B.packages.traverse.default;
const SRC0 = fs.readFileSync(new URL('../../src/12-three-match-view.jsx', import.meta.url), 'utf8'), fail = [];
for (const rosso of [false, true]) { let src = SRC0;
if (rosso) {
  /* il primo punto dopo il blocco dei corpi: le callback dei modelli sono gia' nate e nominano variabili dichiarate piu' avanti */
  /* il punto va dopo l'istruzione dei corpi: si cerca la prima riga di primo livello dopo di essa con un let/const di stadio (cartelloni) */
  const k = src.indexOf('\n    [-24,-12,0,12,24].forEach((z,i)=>{const _br573'); if (k < 0) { console.log('❌ yield-sicuri-3609: riga dei cartelloni non trovata'); process.exit(1); }
  src = src.slice(0, k + 1) + '    yield;/*rosso3609*/\n' + src.slice(k + 1); }
const ast = B.packages.parser.parse(src, { sourceType: 'script', plugins: ['jsx'], errorRecovery: true });
let gp = null; T(ast, { VariableDeclarator(p) { if (p.node.id.name === '_gen3587') { gp = p.get('init.callee'); p.stop(); } } });
if (!gp) { console.log('❌ yield-sicuri-3609: generatore del montaggio (_gen3587) non trovato'); process.exit(1); }
const body = gp.node.body.body, sc = gp.scope, topOf = n => body.findIndex(st => st.start <= n.start && n.end <= st.end);
const declIdx = new Map(), fnOf = new Map();
for (const [name, b] of Object.entries(sc.bindings)) { const d = topOf(b.path.node); if (['let', 'const', 'class'].includes(b.kind)) declIdx.set(name, d);
  const init = b.path.node.init || (b.path.node.type === 'FunctionDeclaration' ? b.path.node : null); if (init && /Function/.test(init.type)) fnOf.set(name, b.path); }
const cache = new Map();
function refs(fp) { if (cache.has(fp.node)) return cache.get(fp.node); const s = new Set(); cache.set(fp.node, s);
  fp.traverse({ Identifier(ip) { if (!ip.isReferencedIdentifier()) return; const b = ip.scope.getBinding(ip.node.name); if (b && b.scope === sc) s.add(ip.node.name); } });
  for (const n of [...s]) if (fnOf.has(n)) { const q = fnOf.get(n); for (const x of refs(q.isFunction() ? q : q.get('init'))) s.add(x); }
  return s; }
const ASY = /^(then|catch|finally|setTimeout|setInterval|requestAnimationFrame|addEventListener|queueMicrotask|requestIdleCallback)$/, asy = [];
T(gp.node, { Function(fp) { const par = fp.parentPath; let a = false;
  if (par.isCallExpression() && par.node.arguments.includes(fp.node)) { const c = par.node.callee; const nm = c.type === 'MemberExpression' ? c.property.name : c.name; if (ASY.test(nm || '')) a = true; }
  if (par.isNewExpression() && /Observer|Promise/.test(par.node.callee.name || '')) a = true;
  if (par.isAssignmentExpression() && par.node.left.type === 'MemberExpression' && /^on[a-z]+$/.test(par.node.left.property.name || '')) a = true;
  if (a) asy.push([topOf(fp.node), fp]); } }, gp.scope, gp);
const isY = st => (st.type === 'ExpressionStatement' && st.expression.type === 'YieldExpression') || (st.type === 'IfStatement' && st.consequent.type === 'ExpressionStatement' && st.consequent.expression.type === 'YieldExpression');
const ck = k => { const o = []; for (const [b, fp] of asy) { if (b >= k) continue; for (const n of refs(fp)) { const d = declIdx.get(n); if (d != null && d >= k) o.push(`${n} (riga ${body[d].loc.start.line}) da una callback della riga ${body[b].loc.start.line}`); } } return [...new Set(o)]; };
let ny = 0; const male = [];
body.forEach((st, i) => { if (!isY(st)) return; ny++; const o = ck(i); if (o.length) male.push(`pausa alla riga ${st.loc.start.line}: ${o.slice(0, 3).join(' · ')}`); });
console.log(`${rosso ? 'rosso' : 'verde'}: ${ny} punti di pausa, ${asy.length} callback asincrone nel corpo, ${male.length} punti a rischio`);
for (const m of male.slice(0, 6)) console.log('  - ' + m);
if (!rosso) { if (ny < 25) fail.push(`solo ${ny} punti di pausa (attesi almeno 25: il montaggio a pezzi e' sparito?)`); if (male.length) fail.push(`${male.length} punti a rischio`); }
else if (male.length < 1) fail.push('rosso: il punto aggiunto dopo i corpi non e\' stato trovato: il guardiano non separa');
}
console.log(fail.length ? '❌ yield-sicuri-3609 ROSSO: ' + fail.join(' · ') : '✅ yield-sicuri-3609 VERDE: nessun punto di pausa del montaggio a rischio di zona morta; il punto messo apposta dopo i corpi e\' stato trovato');
process.exit(fail.length ? 1 : 0);
