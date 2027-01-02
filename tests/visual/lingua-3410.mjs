/* [giro 3410 · PO-3637] GUARDIANO lingua-3410: L'INGLESE NON TOCCA L'ITALIANO, E IN INGLESE NON RESTANO SCRITTE ITALIANE.
   Si apre la stessa carriera tre volte e si fa lo stesso giro (Adesso, Tu, Squadra, Affari e le loro sezioni):
   (1) in italiano non parte nessuna richiesta per assets/lingua, non c'e' il motore e le letture del DOM sono quelle del browser;
   (2) assets/lingua/en.js corrisponde al dizionario di tools/lingua/diz (tools/lingua-build.mjs --check);
   (3) in inglese le scritte con parole italiane sono al massimo il 2% (club, persone e marchi restano come sono);
   (4) in inglese il gioco rilegge dal DOM le scritte in italiano, e il salvataggio dopo il giro e' lo stesso dell'italiano;
   (5) zero errori di pagina;
   (6) un blocco con lettere isolate (la forma V N P) si rilegge intero: «Deutsche Liga» non diventa «Neutsche Piga».
   Prova del rosso: CPM_ROSSO=1 serve un dizionario quasi vuoto e DEVE far cadere (3). Uscita: 0 verde, 1 rosso, 2 non giudicato (= rosso). */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, sleep, startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';

const ROSSO = process.env.CPM_ROSSO === '1', TETTO = 0.02, MINIMO = 250;
const fine = (code, msg) => { console.log(`\n[lingua-3410] braccio ${ROSSO ? 'ROSSO (dizionario vuoto)' : 'VERDE'} · ${msg}`); process.exit(code); };
if (!ROSSO) try { execFileSync('node', [path.join(ROOT, 'tools/lingua-build.mjs'), '--check'], { stdio: 'inherit' }); } catch (_e) { fine(1, 'ROSSO: assets/lingua/en.js non corrisponde al dizionario'); }

const salvataggio = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/visual/fixtures/home-2254.json'), 'utf8'));
const srv = await startServer(), port = srv.address().port, br = await launchBrowser();

async function giro(lingua) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage(), err = [], chieste = [];
  await installCdnRoutes(page);
  page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  page.on('request', r => { if (/assets\/lingua/.test(r.url())) chieste.push(r.url()); });
  if (ROSSO) await page.route('**/assets/lingua/en.js', r => r.fulfill({ contentType: 'text/javascript', body: 'window.__CPM_EN={"Tu":"You"};' + fs.readFileSync(path.join(ROOT, 'tools/lingua/motore.js'), 'utf8') }));
  await page.addInitScript(s => { window.__CPM_G2794 = 1; window.__CPM_GLB = false; window.__CPM_LINGUA_LOG = {};
    if (!sessionStorage.getItem('l3410')) { sessionStorage.setItem('l3410', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); } }, salvataggio);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html${lingua ? '?lang=' + lingua : ''}`, { waitUntil: 'load', timeout: 120000 });
  /* le scritte si cercano in italiano in tutte e due le lingue: e' la prova che il gioco le rilegge cosi' */
  const clic = s => page.evaluate(x => { const R = new RegExp(x, 'i'), L = [...document.querySelectorAll('button,[role=button]')].filter(e => e.offsetWidth > 8 && !e.disabled && R.test((e.innerText || '').trim().replace(/\s+/g, ' '))); if (!L.length) return false; L[L.length - 1].click(); return true; }, s);
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(e => /^(continua|riprendi da qui|affari)/i.test(e.innerText.trim())), null, { timeout: 45000 });
  await clic('^(continua|riprendi da qui)'); await sleep(2500);
  const libera = async () => { for (let i = 0; i < 8 && await clic('^(Rimanda a dopo|Salta la guida|Salta ›|Salta$|Chiudi$|Ho capito|Tocca per continuare|Dopo ›|Più tardi)'); i++) await sleep(500); };
  await libera(); const passi = [];
  for (const t of ['Adesso', 'Tu', 'Squadra', 'Affari']) {
    passi.push([t, await clic(`^${t}$`)]); await sleep(450);
    const sezioni = { Tu: ['Attributi', 'Storia e trofei', 'Nazionale'], Squadra: ['Calendario', 'Coppe', 'Rosa', 'Club'], Affari: ['Contratto', 'Offerte', 'Procuratore|Agente', 'Staff privato', 'Proprietà'] }[t] || [];
    for (const s of sezioni) { passi.push([s, await clic(`^(${s})\\b`)]); await sleep(450); await libera(); await clic(`^‹ ?${t}`); await sleep(250); }
  }
  await sleep(1200);
  /* [giro 3413 · PO-3640] (6) una lettera da sola («L», «W» della forma) non deve cambiare le altre parole quando il gioco rilegge il blocco */
  const riletto = lingua ? await page.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0';
    for (const t of ['Deutsche Liga', 'Worldwide', 'V', 'N', 'P', 'La tua stagione', 'Scegli']) { const x = document.createElement('div'); x.textContent = t; d.appendChild(x); }
    document.body.appendChild(d); const w = document.createTreeWalker(d, 4), v = []; while (w.nextNode()) v.push(w.currentNode.nodeValue);
    const o = { schermo: v, letto: d.innerText.split(/\n+/) }; d.remove(); return o; }) : null;
  const r = await page.evaluate(() => ({ motore: !!window.__LINGUA, log: window.__CPM_LINGUA_LOG, save: localStorage.getItem('cpm-v3'), lang: document.documentElement.lang,
    nativo: /native code/.test(Function.prototype.toString.call(Object.getOwnPropertyDescriptor(Node.prototype, 'textContent').get)),
    resti: window.__LINGUA ? Object.values(window.__CPM_LINGUA_LOG).filter(v => window.__LINGUA.resti(v) > 0) : [] }));
  await ctx.close(); return { ...r, riletto, err, chieste, passi };
}
const [it, en] = await Promise.all([ROSSO ? null : giro(''), giro('en')]);
await br.close(); srv.close();

const guai = [], aperti = g => g.passi.filter(p => p[1]).length;
if (it) {
  if (it.chieste.length || it.motore) guai.push('in italiano si carica la lingua inglese');
  if (!it.nativo) guai.push('in italiano le letture del DOM non sono quelle del browser');
  if (it.err.length) guai.push('errori in italiano: ' + it.err.join(' | '));
  if (aperti(it) !== aperti(en)) guai.push(`sezioni aperte: ${aperti(it)} in italiano, ${aperti(en)} in inglese`);
  /* date e orari di scrittura cambiano a ogni corsa: si confrontano i testi del salvataggio */
  const testi = s => { const o = new Set(); JSON.parse(s, (k, v) => { if (typeof v === 'string' && !/^\d|T\d\d:/.test(v)) o.add(v); return v; }); return o; };
  const a = testi(it.save), b = testi(en.save), nuovi = [...b].filter(x => !a.has(x));
  if (nuovi.length) guai.push(`nel salvataggio inglese ci sono ${nuovi.length} testi che in italiano non ci sono: ${JSON.stringify(nuovi.slice(0, 5))}`);
}
if (en.err.length) guai.push('errori in inglese: ' + en.err.join(' | '));
if (!ROSSO) { const t = en.riletto; console.log('rilettura', JSON.stringify(t));
  if (t.letto.join('|') !== 'Deutsche Liga|Worldwide|V|N|P|La tua stagione|Scegli') guai.push('il gioco rilegge male un blocco con lettere isolate: ' + t.letto.join('|'));
  if (t.schermo[3] !== 'D' || t.schermo[4] !== 'L') guai.push('le lettere della forma non sono tradotte a schermo: ' + t.schermo.join('|')); }
const n = Object.keys(en.log).length;
console.log(`scritte in inglese ${n} · con parole italiane ${en.resti.length} · sezioni aperte ${aperti(en)}/${en.passi.length}`);
for (const x of en.resti.slice(0, 12)) console.log('   ', JSON.stringify(x).slice(0, 160));
if (!en.motore || (n < MINIMO && !ROSSO) || aperti(en) < 10) fine(2, `NON GIUDICATO: scritte ${n}, sezioni ${JSON.stringify(en.passi.filter(p => !p[1]))}`);
const troppe = en.resti.length > n * TETTO;
if (ROSSO) fine(troppe || n && Object.entries(en.log).filter(([k, v]) => k === v && /[a-zà-ù]{4,} [a-zà-ù]{2,}/.test(k)).length > n * TETTO ? 0 : 1, 'il dizionario vuoto deve lasciare scritte italiane');
if (troppe) guai.push(`scritte con parole italiane oltre il ${TETTO * 100}%`);
fine(guai.length ? 1 : 0, guai.length ? 'ROSSO: ' + guai.join(' · ') : 'VERDE');
