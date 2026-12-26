// [giro 2943 · PO-3170] UNA GRAFICA SOLA nell'interfaccia nuova (?filo=1). Apre le schermate fuori dalle quattro schede (offerte iniziali,
// Opzioni, fine Primavera, addio al calcio, finestre della carriera) e misura cio' che si vede: nessun viola o indaco della grafica vecchia,
// un giallo solo, niente etichette tutte maiuscole fuori dal carattere TV, nessuna emoji del sistema (bandiere, stelle e pallini di stato restano).
// --rosso = tavolozza spenta (__CPM_NO_G2943): deve dire NO.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, TRIALPROG } from './c178-graf-lib.mjs';
const ROSSO = process.argv.includes('--rosso'), srv = await startServer(), port = srv.address().port, b = await launchBrowser(), guai = [], errori = [];
let viste = 0;
async function apri(init, q = '?cpmtest=1') {
  const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage();
  await installCdnRoutes(p); p.on('pageerror', e => errori.push(e.message.slice(0, 160)));
  await p.addInitScript(([i, r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (r) window.__CPM_NO_G2943 = 1; localStorage.setItem('cpm-intro-seen', '1'); for (const k in i) if (i[k]) localStorage.setItem(k, JSON.stringify(i[k])); }, [init, ROSSO]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html${q}`, { timeout: 120000 });
  await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200); return p;
}
const premi = (p, re) => p.evaluate(re => { const r = new RegExp(re, 'i'), x = [...document.querySelectorAll('button')].find(q => q.getBoundingClientRect().width > 0 && (r.test((q.innerText || '').trim()) || r.test(q.getAttribute('aria-label') || ''))); if (x) x.click(); return !!x; }, re);
async function guarda(p, nome, attesa) {
  if (attesa && !await p.waitForFunction(a => new RegExp(a, 'i').test(document.body.innerText), attesa, { timeout: 20000 }).then(() => true, () => false)) guai.push(nome + ': non si e\' aperta');
  await sleep(700);
  const r = await p.evaluate(() => {
    const VIOLA = new Set(['167, 139, 250', '196, 181, 253', '129, 140, 248', '165, 180, 252', '199, 210, 254', '224, 231, 255', '147, 197, 253', '29, 23, 51', '59, 42, 99', '30, 27, 75', '49, 46, 129']), GIALLO = new Set(['251, 191, 36', '252, 211, 77', '245, 197, 66', '253, 230, 138']);
    const o = { testi: 0, viola: [], gialli: [], maiusc: [], emoji: [] }, rgb = s => (String(s).match(/\d+, \d+, \d+/g) || []);
    const EM = /(?![\u00a9\u00ae\u2122\u2190-\u21FF\u23F8-\u23FA\u25A0-\u25FF\u2605\u2606\u2713\u2716\u26A0\u26AA\u26AB]|[\u{1F534}\u{1F535}]|[\u{1F7E0}-\u{1F7EB}])\p{Extended_Pictographic}/u;
    for (const e of document.querySelectorAll('.cpm-root *, #root *')) {
      if (e.closest('svg,canvas,[data-emo2940]') || !e.getClientRects().length) continue;
      const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').trim(), c = getComputedStyle(e); if (c.visibility === 'hidden') continue;
      const chi = (t || e.getAttribute('data-cpm') || e.tagName).slice(0, 40);
      const col = [...(t ? rgb(c.color) : []), ...rgb(c.backgroundColor), ...rgb(c.backgroundImage), ...(parseFloat(c.borderTopWidth) ? rgb(c.borderTopColor) : [])];
      if (col.some(x => VIOLA.has(x))) o.viola.push(chi); if (col.some(x => GIALLO.has(x))) o.gialli.push(chi);
      if (t) { o.testi++; if (c.textTransform === 'uppercase' && !/Condensed/.test(c.fontFamily)) o.maiusc.push(chi); if (EM.test(t)) o.emoji.push(chi); }
    } return o;
  });
  const g = ['viola', 'gialli', 'maiusc', 'emoji'].filter(k => r[k].length).map(k => `${k} ${r[k].length} (${[...new Set(r[k])].slice(0, 3).join(' | ')})`);
  if (r.testi < 4) g.push('schermata vuota: ' + r.testi + ' scritte'); viste++;
  console.log(`  ${nome}: ${r.testi} scritte${g.length ? ' — ' + g.join(' · ') : ''}`); if (g.length) guai.push(nome + ': ' + g.join(' · '));
}
let p = await apri({ 'cpm-trial-prog': TRIALPROG }, ''); await p.waitForFunction(() => /Offerte/i.test(document.body.innerText), null, { timeout: 40000 }).catch(() => {}); await sleep(600); await guarda(p, 'offerte iniziali'); await p.context().close();
p = await apri({ 'cpm-v3': SAVE }); await premi(p, '^Opzioni'); await sleep(600); await guarda(p, 'opzioni'); await p.context().close();
const R = structuredClone(SAVE); R.player.retired = true; R.player.age = 36;
p = await apri({ 'cpm-v3': R }); await premi(p, '^Rivivi il finale'); await sleep(1800); await guarda(p, 'addio', 'Fine di un.era'); await premi(p, '^Continua'); await sleep(900); await guarda(p, 'lettera', 'Lettera d.addio'); await premi(p, '^Rivivi la carriera'); await sleep(900);
await p.evaluate(() => document.querySelectorAll('[aria-expanded="false"]').forEach(x => x.click())); await sleep(500); await guarda(p, 'fine carriera', 'Il percorso'); await p.context().close();
p = await apri({ 'cpm-v3': SAVE }); await premi(p, '^Continua'); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
const via = async () => { for (let i = 0; i < 3; i++) { await p.evaluate(() => { const C = window.__CPM_CAREER; C.chiudi163 && C.chiudi163(); C.dismiss(); }); await sleep(250); } };
for (const [n, attesa, k, ...a] of [['adesso', 'Settimana', 'goTab', 'dashboard'], ['offerta', 'Offerta ufficiale', 'forceOffer'], ['momento', 'Un momento', 'forceMoment', 'cm_tit_leader_designato'], ['fine Primavera', 'Le tue opzioni', 'goScreen', 'proTransition']]) {
  await via(); const ok = await p.evaluate(([k, a]) => { const f = window.__CPM_CAREER[k]; if (!f) return false; f(...a); return true; }, [k, a]); await sleep(1000);
  if (!ok) guai.push(n + ': porta mancante ' + k); else await guarda(p, n, attesa);
}
await b.close(); srv.close();
/* le scritte messe a mano (sipari, cartelli, tabellone) non passano da React e nessuno toglieva le loro emoji: si leggono nel codice. Il tasto 📊 e' solo della prova di velocita' */
{ const fs = await import('node:fs'), D = new URL('../../src/', import.meta.url), EMO = /(?![\u2605\u2606])[\u{1F300}-\u{1FAFF}\u{26BD}\u{2600}-\u{26FF}]/u;
  for (const f of fs.readdirSync(D)) fs.readFileSync(new URL(f, D), 'utf8').split('\n').forEach((r, i) => { for (const m of r.replace(/\/\*.*?\*\//g, '').matchAll(/(?:innerHTML|textContent)\s*=\s*(?:'[^']*'|"[^"]*"|`[^`]*`)|fillText\((?:'[^']*'|"[^"]*"|`[^`]*`)/g)) if (EMO.test(m[0]) && !/📊/.test(m[0])) guai.push(`emoji scritta a mano in ${f}:${i + 1} (${m[0].slice(0, 60)})`); }); }
if (errori.length) guai.push('errori di pagina: ' + [...new Set(errori)].join(' | '));
if (viste < 9) guai.push('viste solo ' + viste + ' schermate su 9');
console.log(`[${ROSSO ? 'rosso' : 'verde'}] coerenza-2943: ${guai.length ? 'NO · ' + guai.length + ' · ' + guai[0] : 'VERDE · ' + viste + ' schermate'}`);
process.exit(ROSSO ? (guai.some(g => /viola|gialli|maiusc/.test(g)) ? 0 : 1) : guai.length ? 1 : 0); // il rosso deve cadere sulla tavolozza
