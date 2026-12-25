/* [giri 2554-2558 · PO-2781-2785] «bisogna evitare informazioni ridondanti, inutili e fuori contesto» (Antonio 25/12): partita, apertura e
   bilancio di stagione, 384x758, testo normale e 130%.
   B bilancio (save-1533-fine-st3): il posto finale non e' «5/18», niente «Infortunio in squadra» ne' «W12» nel film della stagione.
   A apertura (estero-1865 alla settimana 1): titolo su una riga; il corpo del passo non ripete l'icona del titolo.
   P pre-partita (save-190-s12): il punto debole del piano del mister non e' scritto due volte; il piano e almeno un consiglio restano.
   F formazioni: ogni squadra una volta sola; le due formazioni e i tasti restano.
   D dopo partita (soli salienti): il migliore in campo sta nella testata e non anche fra i giornali; nei momenti chiave il minuto una volta.
   Rosso (CPM_ROSSO=1, __CPM_NO_G2554…2558): ogni parte torna rossa. «Non giudicato» = rosso in tutti e due i bracci. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166, gioca166 } from './lib/partita-166.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO === '1', OUT = 'out/ridondanze-2554'; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const leggi = f => { const j = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url), 'utf8')); const s = j['cpm-v3'] || j; const o = typeof s === 'string' ? JSON.parse(s) : s; return o.player ? o : { phase: 'career', player: o }; };
const difetti = {}, ciechi = [], err = []; const no = (k, m) => { (difetti[k] = difetti[k] || []).push(m); console.log(`  [${k}] ${m}`); };
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function apri(file, pc, patch = {}) {
  const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(c);
  const p = await c.newPage(); p.on('pageerror', e => err.push(e.message)); const s = leggi(file); Object.assign(s.player, patch);
  await p.addInitScript(([s, r, pc]) => { window.__CPM_GLB = false; if (r) for (let n = 2554; n <= 2558; n++) window['__CPM_NO_G' + n] = 1;
    localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', pc > 100 ? '30' : '0'); }, [s, ROSSO, pc]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }); await sleep(1500);
  await p.getByText(/^\s*continua/i).last().click().catch(() => {});
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2000);
  return { p, chiudi: () => c.close(), foto: async n => { if (FOTO) await p.screenshot({ path: `${OUT}/${ROSSO ? 'prima' : 'dopo'}-${n}-${pc}.png` }); },
    lato: async n => { const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (x > 1) no('X', `${n} ${pc}%: si scorre di lato di ${x} px`); } };
}
async function bilancio(pc) {
  const { p, chiudi, foto, lato } = await apri('save-1533-fine-st3.json', pc);
  await p.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.apriFine302('stagione'); }); await sleep(3500);
  const t = await p.evaluate(() => document.body.innerText); await foto('bilancio'); await lato('bilancio');
  if (!/Inizia Stagione|Stagione \d/i.test(t) || !/squadre|\d+\/\d+/.test(t)) ciechi.push('bilancio ' + pc);
  if (/^\s*\d{1,2}\/(18|20|16)\s*$/m.test(t)) no('B', `${pc}%: il posto e' ancora scritto «N/18»`);
  if (/Infortunio in squadra|torna disponibile/i.test(t)) no('B', `${pc}%: gli infortuni dei compagni nel film della stagione`);
  if (/^\s*W\d+\s*$/m.test(t)) no('B', `${pc}%: settimane scritte «W12»`);
  await chiudi();
}
async function apertura(pc) {
  const { p, chiudi, foto, lato } = await apri('estero-1865.json', pc, { week: 1, campDone: false, injured: false });
  await p.getByText(/avvia\s*stagione/i).last().click().catch(() => {}); await sleep(1500);
  const r = await p.evaluate(() => { const e = [...document.querySelectorAll('div')].filter(e => /^(Settimana di apertura|Apertura) · /i.test((e.textContent || '').trim())).pop(); if (!e) return null;
    const g = document.createRange(); g.selectNodeContents(e); const righe = new Set([...g.getClientRects()].filter(x => x.width > 1).map(x => Math.round(x.top / 6))).size;
    const m = e.parentElement.parentElement, corpo = [...m.children].filter(x => x !== e.parentElement && x.tagName !== 'STYLE').map(x => x.innerText.trim()).join('\n');
    return { righe, passo: /Passo \d/.test(m.innerText), corpo }; });
  await foto('apertura'); await lato('apertura');
  if (!r || !r.passo || r.corpo.length < 30) ciechi.push('apertura ' + pc); else {
    if (r.righe > 1) no('A', `${pc}%: il titolo dell'apertura va su ${r.righe} righe`);
    if (/^\p{Extended_Pictographic}/u.test(r.corpo)) no('A', `${pc}%: il corpo del passo riparte con un'icona («${r.corpo.slice(0, 30)}»)`); }
  await chiudi();
}
async function partita(pc) {
  const { p, chiudi, foto, lato } = await apri('save-190-s12-ovr93.json', pc);
  await p.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.playMatch(); }); let pre = null, f = null;
  for (let i = 0; i < 30 && !f; i++) { await sleep(1200); const ph = await p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
    if (ph === 'matchday' && !pre) { await p.waitForSelector('[data-cpm="piano381"]', { timeout: 8000 }).catch(() => {}); await sleep(600);
      pre = await p.evaluate(() => { const e = document.querySelector('[data-cpm="piano381"]'); return e ? { piano: e.innerText, resto: e.parentElement.innerText.replace(e.innerText, '') } : { piano: '', resto: '' }; }); await foto('prepartita'); await lato('pre-partita'); }
    if (ph === 'formations') { await sleep(1000); f = await p.evaluate(() => { const e = document.querySelector('[data-cpm="formazioni23"]'); const nomi = [...e.querySelectorAll('[data-cpm="formaz2010"]')].map(x => x.innerText.split('\n').map(y => y.trim()).filter(y => /^FC |[A-Za-zÀ-ú]{4,}/.test(y))[0] || '');
        const t = e.innerText.toUpperCase(); return { nomi, volte: nomi.map(n => n ? t.split(n.toUpperCase()).length - 1 : 0), tasti: /INGRESSO IN CAMPO/.test(t) }; }); await foto('formazioni'); await lato('formazioni'); break; }
    await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /^GIOCA LA PARTITA/i.test(b.innerText.trim()) || /Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui/i.test(b.textContent)); x && x.click(); }); }
  const FAM = [[/Allarga/, /Cross tesi/], [/Punta l'uomo/, /Dribbling/], [/profondità/i, /Palle filtranti/]].find(([a]) => pre && a.test(pre.piano));
  if (!FAM) ciechi.push('pre-partita ' + pc); else { if (FAM[1].test(pre.resto)) no('P', `${pc}%: piano del mister e punto debole dicono la stessa cosa (${FAM[1].source})`);
    if (pc === 100 && !/ — /.test(pre.resto)) no('P', `${pc}%: sparito anche l'altro consiglio`); }
  if (!f || f.nomi.length !== 2 || f.nomi.some(n => !n)) ciechi.push('formazioni ' + pc); else { if (f.volte.some(n => n > 1)) no('F', `${pc}%: nomi delle squadre ripetuti (${f.nomi.map((n, i) => n + ' ×' + f.volte[i]).join(', ')})`);
    if (!f.tasti) no('F', `${pc}%: manca «Ingresso in campo»`); }
  await chiudi();
}
async function dopo() {
  const init = ROSSO ? Object.fromEntries([2554, 2555, 2556, 2557, 2558].map(n => ['__CPM_NO_G' + n, true])) : {};
  const A = await apriCarriera166({ vp: { width: 384, height: 758 }, mobile: true, dsf: 1, init, nome: 'Marco Ferri' }), P = A.page; P.on('pageerror', e => err.push(e.message));
  await apriPrompt166(P); const g = await gioca166(P, 'solo', { seme: 7304 }); await sleep(1500);
  const r = await P.evaluate(() => { const q = s => document.querySelector(s); return { mvp: (q('[data-cpm="fin2007-mvp"]') || {}).textContent || '', gior: !!q('[data-cpm="motm23"]'), curva: /La curva/i.test(document.body.textContent), mom: [...document.querySelectorAll('[data-cpm="momenti202"] > div')].map(e => e.textContent) }; });
  const ass = r.mom.filter(x => /Assist per/.test(x));
  if (!g.finita || !r.mvp || !r.curva || !ass.length) ciechi.push('dopo partita (assist ' + ass.length + ')'); else {
    if (r.gior) no('D', 'il migliore in campo e\' sia nella testata sia fra i giornali');
    if (r.mom.some(x => /^(\d+)'.* al \1'/.test(x))) no('D', `minuto scritto due volte («${ass[0]}»)`); }
  await P.close();
}
for (const [n, f] of [['bilancio', bilancio], ['apertura', apertura], ['partita', partita]]) for (const pc of [100, 130]) try { await f(pc); } catch (e) { ciechi.push(`${n} ${pc}: ${e.message.split('\n')[0]}`); }
await b.close(); srv.close(); try { await dopo(); } catch (e) { ciechi.push('dopo partita: ' + e.message.split('\n')[0]); }
if (ciechi.length) console.log('non giudicato: ' + ciechi.join(' · ')); if (err.length) console.log('errori di pagina: ' + err.slice(0, 3).join(' | '));
const parti = ['B', 'A', 'P', 'F', 'D'], cadute = parti.filter(k => difetti[k]), sani = !ciechi.length && !err.length;
const bene = ROSSO ? sani && cadute.length === parti.length : sani && !Object.keys(difetti).length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] ridondanze-2554: ${ROSSO ? `cadono ${cadute.join(' ') || 'nessuna'} su ${parti.join(' ')}` : `${Object.values(difetti).flat().length} doppioni`} → ${bene ? 'come atteso' : 'NON come atteso'}`);
process.exit(bene ? 0 : 1);
