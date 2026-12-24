#!/usr/bin/env node
/* [giro 1665, coordinatore 23/12 «censimento completo di inglese, segnaposto non sostituiti, plurali e articoli sbagliati, accenti e
   maiuscole, nomi di squadre e coppe scritti in modi diversi, in tutti i testi visibili, compresi quelli rari … un guardiano che scorre
   tutte le frasi del codice»]
   GUARDIANO testi-1665. Legge OGNI stringa, modello e testo JSX di src/*.jsx (parser di Babel, nessuna pagina) e tiene quelle che
   sembrano frasi visibili (almeno due parole, niente CSS/shader/codice). Fuori dal giudizio, dichiarati: le traduzioni (LOCALE.EN, i
   cori in lingua di LANG_CHANTS, le voci multilingue degli sponsor), i crediti delle licenze (CREDITI238/CREDITI254), i messaggi di
   console/errore, e il ramo VECCHIO dei rossi (secondo argomento di t1665, ramo di un ternario su __CPM_NO… o _no190).
   Regole sulle frasi:
     I  inglese: parole che nel gioco in italiano non hanno posto (week, transfer, team, caps, legacy, score, dashboard, the, your …);
     L  le regole d'italiano di lib/lingua-1426.mjs («1 punti», «la fisico», «del Italia», segnaposti undefined/NaN …);
     C  un nome solo per coppa: mai «Coppa dei Campioni», «Coppa Europa», «Coppa Conference» (sono Korward Champions/Europa/
        Conference Cup), mai «Coppa nazionale» con la n minuscola usato come nome;
     A  accento scritto con l'apostrofo («piu'», «cosi'», «e'», «c’e’»: 88 frasi corrette nel giro 1665); «po'» e' giusto;
     S  segnaposti {x}, [X], $X: ognuno deve avere chi lo sostituisce nello stesso file (sostituzione dedicata o quella generale
        /\{(\w+)\}/g). Le due tabelle morte (MARKET_NEWS_TPL, LEAGUE_NEWS_TEMPLATES) sono esenti finche' nessuno le usa.
   Verde: zero frasi segnalate, e nel gioco nomeEC1665/t1665 danno i nomi nuovi. Rosso (CPM_ROSSO1665=1): la stessa lettura col ramo
   vecchio dentro deve ritrovare le frasi di prima («Questo week», «lista transfer», «caps», «Coppa dei Campioni» …) e nella pagina con
   window.__CPM_NO_G1665 i nomi vecchi. Esce 0 solo se il verde e' pulito E il rosso vede. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
import { errori1426 } from './lib/lingua-1426.mjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const SRC = path.resolve(QUI, '../../src');
const B = createRequire(import.meta.url)('@babel/standalone'); const { parser } = B.packages; const traverse = B.packages.traverse.default || B.packages.traverse;
const LINGUE = new Set(['EN', 'en', 'de', 'fr', 'es', 'pt', 'nl', 'tr']);
const FUORI = new Set(['LANG_CHANTS', 'CROWD_CHANTS_LG', 'CREDITI238', 'CREDITI254', 'AD_BRANDS', 'LG_LANG', 'NAT_LANG']);
const MORTE = ['MARKET_NEWS_TPL', 'LEAGUE_NEWS_TEMPLATES'];
const CSS = /(^|\s)(px|rem|vh|vw|rgba?\(|#[0-9a-f]{3,8}\b|linear-gradient|cubic-bezier|translate|blur\(|var\(--)|;\s*$|=>|function\s*\(|\bdocument\.|\bwindow\.|void main|uniform |gl_|#include|\/\*/i;/* un /* dentro una stringa = foglio di stile o shader */
const EN = /\b(week|weeks|transfer|team|caps|legacy|score|dashboard|the|your|you|what|please|thanks|click|tap|loading|injured|advance|wins?|draw|players|stay|next|nations)\b/i;
const ACC = /\b(piu|perche|cioe|gia|puo|cosi|pero|citta|liberta|meta|virtu|societa|eta|qualita|novita|velocita|mentalita|realta|verita|responsabilita|identita|sara|fara|andra|potra|dovra|vorra|avra|potro|faro|saro|avro|li|lunedi|martedi|mercoledi|giovedi|venerdi)['’](?=\s|[.,!?;:»)"]|$)|(^|[\s«"(:])[eE]['’](?= )|\b[cC]['’]e['’]/;
const ROSSO_ACC = ["Uscire cosi' brucia. Adesso dobbiamo rialzarci in campionato.", "Non c’e’ piu’ tempo per la tattica: dentro l’area e crederci.", "E' la partita in cui si vede chi sei."];
const COPPE = /Coppa dei Campioni|Coppa Europa|Coppa Conference|\bCoppa nazionale\b/;
const ROSSO_ATTESI = ['Questo week', 'lista transfer', 'Caps Naz.', 'Legacy score', 'team vince', 'Vai alla dashboard', 'Coppa dei Campioni', 'Coppa nazionale'];
/* frasi giuste che una regola prende per errore (dichiarate, con il perche') */
const FALSI = [/la ritiro\.»/ /* «Firma adesso o la ritiro» = la ritiro, verbo */, /Tap-in!/ /* termine del calcio italiano */, /off-the-record/ /* idem del giornalismo */, /^Team building$/ /* idem */,
  /«Sing your heart out»/ /* i motti della curva inglese, citati come scritti sugli striscioni (PIAZZA, src/18) */,
  /^🏆 BIG WIN$/ /* in correzione nel thread delle schermate (Antonio 23/12): la riga va tolta quando la sua correzione arriva qui */];
const redFlag = (src, n) => /__CPM_NO|_no\d+\(|_g\d+[a-zA-Z]*\(/.test(src.slice(n.start, n.end));
/* un interruttore «_gNNN()» e' vero col codice nuovo (ramo vecchio = il secondo); __CPM_NO… e _noNNN() sono veri col rosso (ramo vecchio = il primo) */
const positivo = (src, n) => { const t = src.slice(n.start, n.end); return /_g\d+[a-zA-Z]*\(/.test(t) && !/__CPM_NO|_no\d+\(/.test(t); };

function leggi(rosso) {
  const frasi = []; const segn = []; const morte = {};
  for (const f of fs.readdirSync(SRC).filter(x => x.endsWith('.jsx')).sort()) {
    const src = fs.readFileSync(path.join(SRC, f), 'utf8');
    const ast = parser.parse(src, { sourceType: 'script', plugins: ['jsx'], errorRecovery: true });
    const generale = /replace\(\/\\\{\(\\w\+\)\\\}\/g/.test(src);
    const fuori = p => {
      for (let q = p; q; q = q.parentPath) {
        const n = q.node, par = q.parent;
        if (n.type === 'VariableDeclarator' && n.id && (FUORI.has(n.id.name) || (!rosso && n.id.name === 'EURO_VECCHIO1665'))) return true;
        if (n.type === 'ObjectProperty' && n.key && LINGUE.has(n.key.name || n.key.value)) return true;
        if (n.type === 'CallExpression') { const c = src.slice(n.callee.start, n.callee.end); if (/^(console\.\w+|cpmEv|cpmEmit|Error|.*\.(warn|error|log))$/.test(c)) return true; }
        if (n.type === 'NewExpression' || n.type === 'ThrowStatement') return true;
        if (n.type === 'BinaryExpression' && /^[!=]==?$/.test(n.operator)) return true;/* un confronto non si legge a schermo */
        if (!rosso && par && par.type === 'CallExpression' && par.callee.name === 't1665' && par.arguments[1] === n) return true;
        if (!rosso && par && par.type === 'ConditionalExpression' && q.key !== 'test' && redFlag(src, par.test)) {
          const neg = src.slice(par.test.start, par.test.end).trim().startsWith('!');
          const vecchio = (neg !== positivo(src, par.test)) ? 'alternate' : 'consequent';
          if (q.key === vecchio) return true;
        }
        if (n.type === 'JSXAttribute' && /^(className|style|data-|id|key|src|href|type|role)/.test(n.name.name || '')) return true;
      }
      return false;
    };
    const metti = (p, t) => {
      if (!/[a-zà-ù]{3,}.*\s.*[a-zà-ù]{2,}/i.test(t) || CSS.test(t)) return;
      if (fuori(p)) return;
      const decl = p.findParent(q => q.isVariableDeclarator()); const nome = decl && decl.node.id && decl.node.id.name;
      frasi.push({ f, l: p.node.loc.start.line, t, nome, generale, src });
    };
    traverse(ast, {
      StringLiteral(p) { if (p.parent.type === 'ObjectProperty' && p.parent.key === p.node) return; metti(p, p.node.value); },
      TemplateLiteral(p) { if (p.parent.type !== 'TaggedTemplateExpression') metti(p, p.node.quasis.map(q => q.value.cooked).join('X')); },
      JSXText(p) { const t = p.node.value.replace(/\s+/g, ' ').trim(); if (t) metti(p, t); },
      Identifier(p) { if (MORTE.includes(p.node.name) && !(p.parent.type === 'VariableDeclarator' && p.parent.id === p.node)) (morte[p.node.name] = morte[p.node.name] || []).push(f + ':' + p.node.loc.start.line); },
    });
  }
  const tutto = fs.readdirSync(SRC).filter(x => x.endsWith('.jsx')).map(x => fs.readFileSync(path.join(SRC, x), 'utf8')).join('\n');
  const rilievi = [];
  for (const o of frasi) {
    const t = o.t; const dove = `${o.f.slice(0, 2)}:${o.l}`;
    if (FALSI.some(r => r.test(t))) continue;
    const e = t.match(EN); if (e) rilievi.push(['I inglese', dove, e[0], t]);
    for (const [k, m] of errori1426(t)) rilievi.push(['L ' + k, dove, m, t]);
    const a = t.match(ACC); if (a && !/E' Burdèl/.test(t)/* romagnolo: «E'» e' l'articolo */) rilievi.push(['A accento', dove, a[0], t]);
    const c = t.match(COPPE); if (c) rilievi.push(['C coppa', dove, c[0], t]);
    for (const m of t.matchAll(/\{([A-Za-zÀ-ù_]+)\}|\[([A-Z_]{3,})\]|\$([A-Z])\b/g)) {
      if (MORTE.includes(o.nome)) continue;
      const k = m[1] || m[2] || m[3]; const esc = k.replace(/[$]/g, '\\$');
      const dedicata = new RegExp(`\\\\\\{${esc}\\\\\\}|["'\`]\\{${esc}\\}["'\`]|\\\\\\[${esc}\\\\\\]|["']\\[${esc}\\]["']|\\\\\\$${esc}\\b|["']\\$${esc}["']`).test(tutto);
      const gen = m[1] && o.generale;
      if (!dedicata && !gen) rilievi.push(['S segnaposto', dove, m[0], t]);
    }
  }
  return { frasi: frasi.length, rilievi, morte };
}

const V = leggi(false), R = leggi(true);
const dif = [];
for (const [k, usi] of Object.entries(V.morte)) dif.push(`tabella ${k} non piu' morta (${usi.join(', ')}): i suoi segnaposti vanno giudicati`);
if (V.frasi < 8000) dif.push(`verde: lette solo ${V.frasi} frasi (cieco?)`);
for (const r of V.rilievi) dif.push(`verde ${r[0]} ${r[1]} «${r[2]}» — ${r[3].slice(0, 110)}`);
const accVisti = ROSSO_ACC.filter(t => ACC.test(t));
if (accVisti.length < ROSSO_ACC.length) dif.push(`rosso: la regola degli accenti riconosce ${accVisti.length}/${ROSSO_ACC.length} frasi di prima`);
const visti = ROSSO_ATTESI.filter(a => R.rilievi.some(r => r[3].includes(a)));
if (visti.length < ROSSO_ATTESI.length) dif.push(`rosso: ritrovate ${visti.length}/${ROSSO_ATTESI.length} frasi di prima (mancano ${ROSSO_ATTESI.filter(a => !visti.includes(a)).join(' · ')})`);

/* nella pagina: i nomi che il giocatore legge */
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function pagina(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1665 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const x = await page.evaluate(() => ({ ucl: nomeEC1665('UCL'), uel: nomeEC1665('UEL'), uecl: nomeEC1665('UECL'),
    banner: bannerEuropa155(true, false, 'FC Prova', nomeEC1665('UCL')).titolo,
    domanda: (JSON.stringify(typeof INTERVIEW_QUESTIONS !== 'undefined' ? INTERVIEW_QUESTIONS : []).match(/«Quest[oa] (week|settimana) mi aspettavo/) || [''])[0] }));
  await page.close(); return { ...x, err };
}
const PV = await pagina(false), PR = await pagina(true);
await browser.close(); srv.close();
if (PV.ucl !== 'Korward Champions Cup' || PV.uel !== 'Korward Europa Cup' || PV.uecl !== 'Korward Conference Cup') dif.push(`verde: nomi in pagina ${JSON.stringify(PV)}`);
if (!/DIFENDE IL TITOLO/.test(PV.banner)) dif.push(`verde: col titolo europeo vinto il banner dice «${PV.banner}»`);
if (PR.ucl !== 'Coppa dei Campioni') dif.push(`rosso: in pagina il nome vecchio non torna (${PR.ucl})`);
if (PV.err.length || PR.err.length) dif.push(`errori di pagina: ${[...PV.err, ...PR.err].join(' | ')}`);
console.log(`verde: ${V.frasi} frasi lette · ${V.rilievi.length} segnalate · in pagina ${PV.ucl} / ${PV.uel} / ${PV.uecl} · banner «${PV.banner}» ${PV.domanda ? '· ' + PV.domanda : ''}`);
console.log(`rosso: ${R.frasi} frasi lette · ${R.rilievi.length} segnalate · frasi di prima ritrovate ${visti.length}/${ROSSO_ATTESI.length} · in pagina ${PR.ucl}`);
for (const d of dif.slice(0, 60)) console.log('  ✗ ' + d);
console.log(dif.length ? `❌ testi-1665 ROSSO: ${dif.length} rilievi` : '✅ testi-1665 VERDE (e il rosso ritrova le frasi di prima)');
process.exit(dif.length ? 1 : 0);
