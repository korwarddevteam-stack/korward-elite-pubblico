/* [giro 1426, coordinatore 23/12 «cerca errori di italiano in tutti i testi composti a pezzi»]
   PAGINA CON I TESTI COMPOSTI REGISTRATI. Stessa traduzione del banco (precompila-237: presets react), piu' un passo di Babel
   che avvolge ogni testo composto del gioco in window.__T1426(sito, valore):
   - ogni template literal non etichettato con almeno un'espressione (`... ${x} ...`);
   - ogni catena di + che contiene almeno un pezzo di testo e almeno un'espressione («"la tua "+k»).
   __T1426 restituisce il valore identico (nessun effetto sul gioco) e ne tiene da parte fino a 40 versioni diverse per sito,
   solo se e' testo da leggere (almeno una parola di 2 lettere e uno spazio). I siti portano file:riga del sorgente src/.
   I testi scritti in JSX («la tua {bv.weak}») non passano da qui: si leggono dal DOM (sonda e guardiano lingua-1426). */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { BABEL_TAG } from './precompila-237.mjs';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const RX_BABEL_CDN = /<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/babel-standalone\/[^"]+"><\/script>\s*<script>window\.Babel\|\|document\.write\([^\n]*\)<\/script>/;
const REG = `window.__T1426S={};window.__T1426=function(s,v){try{if(typeof v!=='string'||v.length<6||v.indexOf(' ')<0||!/[a-zà-ù]{2}/i.test(v))return v;var m=window.__T1426S[s]||(window.__T1426S[s]={});if(!(v in m)){var k=Object.keys(m).length;if(k<40)m[v]=1;}}catch(e){}return v;};`;

/* riga dell'HTML ricomposto -> frammento src/ (stessa ricomposizione di tools/build-src.mjs: intestazione tolta, contenuti in fila) */
async function mappaRighe(root) {
  /* come stripHeader di tools/build-src.mjs (non si importa: quel file all'import ricompone la pagina) */
  const B = { stripHeader: (t) => { const at = t.indexOf('CMAV-SRC-HEADER-END'); return t.slice(t.indexOf('\n', at) + 1); } };
  const dir = path.join(root, 'src'); const out = []; let base = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d\d-/.test(x)).sort()) {
    const txt = fs.readFileSync(path.join(dir, f), 'utf8'); const corpo = B.stripHeader(txt, f);
    const testa = txt.slice(0, txt.length - corpo.length).split('\n').length - 1; const n = corpo.split('\n').length - 1;
    out.push({ f, da: base, n, testa }); base += n; }
  return out;
}

export async function paginaTesti1426(root) {
  const html = fs.readFileSync(path.join(root, 'CARRIER-MANAGER-AV.html'), 'utf8');
  const bStart = html.indexOf(BABEL_TAG); const cStart = bStart + BABEL_TAG.length; const bClose = html.lastIndexOf('</script>');
  const src = html.slice(cStart, bClose);
  const Babel = require(path.join(__dirname, '..', 'node_modules', '@babel', 'standalone'));
  const sorgenti = await mappaRighe(root); const prima = html.slice(0, cStart).split('\n').length - 1;
  const dove = (line) => { const g = line - 1 + prima; for (const s of sorgenti) { if (g >= s.da && g < s.da + s.n) return s.f.slice(0, 2) + ':' + (g - s.da + s.testa + 1); } return 'html:' + (g + 1); };
  const plugin = ({ types: t }) => {
    const testo = n => t.isStringLiteral(n) || (t.isTemplateLiteral(n) && n.expressions.length === 0);
    const avvolgi = (p, node) => { const loc = node.loc && node.loc.start; const id = loc ? dove(loc.line) : '?';
      p.replaceWith(t.callExpression(t.memberExpression(t.identifier('window'), t.identifier('__T1426')), [t.stringLiteral(id), node])); p.skip(); };
    return { visitor: {
      TemplateLiteral(p) { if (p.node.expressions.length === 0 || t.isTaggedTemplateExpression(p.parent)) return; if (p.node._t1426) return; p.node._t1426 = 1; avvolgi(p, p.node); },
      BinaryExpression(p) { if (p.node.operator !== '+') return; if (t.isBinaryExpression(p.parent) && p.parent.operator === '+') return;
        const pezzi = []; (function raccogli(n) { if (t.isBinaryExpression(n) && n.operator === '+') { raccogli(n.left); raccogli(n.right); } else pezzi.push(n); })(p.node);
        if (!pezzi.some(n => t.isStringLiteral(n) && /[a-zà-ù]{2}/i.test(n.value)) || !pezzi.some(n => !testo(n))) return; avvolgi(p, p.node); },
    } };
  };
  const code = Babel.transform(src, { presets: ['react'], plugins: [plugin], compact: false, comments: false, sourceMaps: false, parserOpts: {} }).code;
  let out = html.slice(0, bStart) + '<script>' + REG + '</script>\n<script>\n' + code + '\n</script>' + html.slice(bClose + '</script>'.length);
  out = out.replace(RX_BABEL_CDN, '<!-- [giro 1426] pagina tradotta con i testi composti registrati -->');
  return out;
}

/* cartella servibile: symlink a tutto il repo tranne la pagina, che e' quella registrata. */
export async function cartellaTesti1426(root, dest) {
  fs.rmSync(dest, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true });
  for (const f of fs.readdirSync(root)) { if (f === 'CARRIER-MANAGER-AV.html' || f === '.git') continue; fs.symlinkSync(path.join(root, f), path.join(dest, f)); }
  fs.writeFileSync(path.join(dest, 'CARRIER-MANAGER-AV.html'), await paginaTesti1426(root));
  return dest;
}
