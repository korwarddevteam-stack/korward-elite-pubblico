#!/usr/bin/env node
/* ESTRAE I TESTI ITALIANI DEL GIOCO per la versione in inglese.
   Legge src/*.jsx con Babel e scrive l'elenco dei messaggi: ogni messaggio e' un testo intero, con {0},{1}…
   al posto di cio' che si calcola in corsa (template, somme di stringhe, figli JSX misti).
   Uso: node tools/lingua-estrai.mjs <uscita.json> */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(ROOT, 'tests/visual/package.json'));
const { packages: { parser, traverse: T } } = require('@babel/standalone');
const traverse = T.default || T;

export const haParole = s => /[A-Za-zÀ-ÿ]{2}/.test(s.replace(/\{\d+\}/g, ''));
/* e' un testo per persone o un nome interno (chiave, colore, css, id)? */
export function eTesto(s, jsx) {
  const v = s.replace(/\{\d+\}/g, '\u0001').trim();
  if (!haParole(s) || v.length < 2) return false;
  if (jsx) return true;
  if (/^(https?:|data:|\.\/|assets\/|#|rgba?\(|hsla?\(|M[\d. -]|\[data|\.[a-z])/.test(v)) return false;
  if (/\b(px|rem|solid|rgba?\(|var\(--|cubic-bezier|translate|linear-gradient|radial-gradient|sans-serif|inset|ease-in|ease-out|drop-shadow)\b/.test(v)) return false;
  if (/(__CPM|=>|&&|\|\||gl_|vec[234]|uniform|;\s*$|\{\s*[a-z-]+\s*:|varying|<\/)/.test(v)) return false;
  if (/^[\w\u0001.:/-]*$/.test(v) && !/^[A-ZÀ-Ý][a-zà-ÿ]+[.:]?$|^[A-ZÀ-Ý]{3,}[.:]?$/.test(v)) return false;
  return true;
}
const pulisciJsx = t => { /* stessa regola di Babel per gli spazi del JSXText */
  const r = t.split(/\r\n|\n|\r/); let ultimo = 0; r.forEach((l, i) => { if (/[^ \t]/.test(l)) ultimo = i; });
  let out = ''; r.forEach((l, i) => { let x = l.replace(/\t/g, ' '); if (i) x = x.replace(/^ +/, ''); if (i !== r.length - 1) x = x.replace(/ +$/, ''); if (x) { if (i !== ultimo) x += ' '; out += x; } });
  return out;
};
export function estrai() {
  const m = new Map(); let ora = '';
  const metti = (s, dove, jsx) => { if (!eTesto(s, jsx)) return; const o = m.get(s); if (o) { o.n++; if (jsx) o.jsx = true; } else m.set(s, { s, dove, n: 1, jsx: !!jsx, ctx: ora }); };
  const parti = n => { /* espressione -> pezzi: stringhe o null (valore) ; undefined se non e' testo */
    if (n.type === 'StringLiteral') return [n.value];
    if (n.type === 'TemplateLiteral') { const o = []; n.quasis.forEach((q, i) => { o.push(q.value.cooked || ''); if (i < n.expressions.length) { const p = parti(n.expressions[i]); (p && n.expressions[i].type !== 'NumericLiteral') ? o.push(...p) : o.push(null); } }); return o; }
    if (n.type === 'BinaryExpression' && n.operator === '+') { const a = parti(n.left), b = parti(n.right); if (!a && !b) return undefined; return [...(a || [null]), ...(b || [null])]; }
    if (n.type === 'ParenthesizedExpression') return parti(n.expression);
    return undefined;
  };
  const componi = p => { let s = '', i = 0, prec = false; for (const x of p) { if (x === null) { if (!prec) s += '{' + (i++) + '}'; prec = true; } else if (x) { s += x; prec = false; } } return s; };
  for (const f of fs.readdirSync(path.join(ROOT, 'src')).filter(f => f.endsWith('.jsx')).sort()) {
    const src = fs.readFileSync(path.join(ROOT, 'src', f), 'utf8');
    /* i frammenti sono tagli: si analizza ognuno con recupero dagli errori */
    let ast; try { ast = parser.parse(src, { sourceType: 'script', plugins: ['jsx'], errorRecovery: true, allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true }); } catch (e) { console.error(f, e.message); continue; }
    const D = n => { ora = src.slice(Math.max(0, n.start - 70), n.start).split('\n').pop() + '⟦' + src.slice(n.start, Math.min(n.end, n.start + 260)) + '⟧'; return f.slice(0, 2) + ':' + n.loc.start.line; }, fatto = new Set();
    traverse(ast, {
      JSXElement(p) { figli(p); }, JSXFragment(p) { figli(p); },
      'TemplateLiteral|BinaryExpression'(p) { if (fatto.has(p.node) || p.parent.type === 'TaggedTemplateExpression') return; const q = parti(p.node); if (!q) return; segna(p.node); metti(componi(q), D(p.node)); },
      StringLiteral(p) {
        if (fatto.has(p.node)) return; const g = p.parent;
        if (g.type === 'ObjectProperty' && g.key === p.node) return;
        if (g.type === 'MemberExpression' || g.type === 'SwitchCase') return;
        if (g.type === 'BinaryExpression' && /^[!=]=/.test(g.operator)) return;
        if (g.type === 'CallExpression' && g.callee.type === 'MemberExpression' && /^(includes|indexOf|startsWith|endsWith|getItem|setItem|getElementById|querySelector|querySelectorAll|closest|split|join|addEventListener|createElement|setAttribute|getAttribute|warn|error|log)$/.test(g.callee.property.name || '') && g.arguments.includes(p.node)) return;
        if (g.type === 'JSXAttribute' && !/^(title|placeholder|alt|aria-label|label|t|txt|text|sub|sotto|titolo|testo|nome|descr?|msg)$/.test(g.name.name || '') && !/\s/.test(p.node.value)) return;
        metti(p.node.value, D(p.node), false);
      }
    });
    function segna(n) { fatto.add(n); if (n.type === 'TemplateLiteral') n.expressions.forEach(e => { if (parti(e)) segna(e); }); else if (n.type === 'BinaryExpression') { if (parti(n.left)) segna(n.left); if (parti(n.right)) segna(n.right); } }
    function figli(p) {
      let q = [], i = 0; const chiudi = () => { if (q.some(x => typeof x === 'string')) metti(componi(q).trim(), D(p.node), true); q = []; };
      for (const c of p.node.children) {
        if (c.type === 'JSXText') { const t = pulisciJsx(c.value); if (t) q.push(t); }
        else if (c.type === 'JSXExpressionContainer') { const e = c.expression; if (e.type === 'JSXEmptyExpression') continue; const r = parti(e); if (r) { segna(e); q.push(...r); } else if (eElem(e)) chiudi(); else q.push(null); }
        else chiudi();
      }
      chiudi();
    }
    function eElem(e) { if (/^JSX/.test(e.type)) return true; if (e.type === 'LogicalExpression') return eElem(e.right); if (e.type === 'ConditionalExpression') return eElem(e.consequent) || eElem(e.alternate); if (e.type === 'CallExpression') return e.callee.type === 'MemberExpression' && e.callee.property.name === 'map' || e.callee.type === 'ArrowFunctionExpression'; return false; }
  }
  return [...m.values()];
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const v = estrai(); fs.writeFileSync(process.argv[2] || 'testi.json', JSON.stringify(v, null, 0));
  const k = v.reduce((a, x) => a + x.s.length, 0); console.log(v.length, 'messaggi', k, 'caratteri', v.filter(x => /\{0\}/.test(x.s)).length, 'con valori');
}
