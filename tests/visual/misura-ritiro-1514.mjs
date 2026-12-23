/* [giro 1514d] SONDA DELLA SCHERMATA DEL RITIRO. La fine della carriera e' l'ultima cosa che vede chi finisce una carriera, e la sonda
   delle carriere intere non ci arriva (dopo l'ultima stagione il banco non riparte). Qui: banco V2 trasformato in un veterano di 35 anni
   all'ultima stagione (addio annunciato, 12 stagioni in due club, trofei, presenze in Nazionale), poi il ritiro vero del gioco
   (`__CPM_CAREER.apriFine302('carriera')` = lo stesso doRetire del tasto). Per ogni formato (360x800, 412x915) e carattere (100/130/200 %,
   come testo-grande-400) misura le tre pagine della cerimonia (tributo · lettera · riepilogo) coi rettangoli del DOM (MISURA400, preso
   da testo-grande-400.mjs) e le fotografa; scrive i testi per leggerli contro i fatti; alla fine prova i due passaggi a una carriera
   nuova («Torna al Menu Principale» → home; «figlio» → creazione). Sonda di collaudo, non guardiano. Foto in docs/sviluppo/giro1514/. */
import fs from 'fs';
import path from 'path';
import { startServer, launchBrowser, sleep, ROOT } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const SRC400 = fs.readFileSync(new URL('./testo-grande-400.mjs', import.meta.url), 'utf8');
const MIS = SRC400.slice(SRC400.indexOf('function MISURA400() {'), SRC400.indexOf('\n}\n', SRC400.indexOf('function MISURA400() {')) + 2);
const OUT = path.join(ROOT, 'docs', 'sviluppo', 'giro1514'); fs.mkdirSync(OUT, { recursive: true });
const FORMATI = [{ k: 't360', w: 360, h: 800, touch: true }, { k: 't412', w: 412, h: 915, touch: true }];
const SCALE = (process.env.SCALE || '100,130,200').split(',').map(Number);
const PREP = `p.age=35;p.season=12;p.retireAnnounced=12;p.nationalCaps=41;p.nationalGoals=14;
  p.history=[];const g=[3,6,9,12,8,14,17,21,13,15,11];for(let k=1;k<12;k++)p.history.push({season:k,club:k<=3?'FC Cittadino':p.club.n,clubId:k<=3?'cit':p.club.id,goals:g[k-1],assists:4,matches:31,ovr:60+k*2,league:p.club.lg});
  p.totalGoals=g.reduce((a,b)=>a+b,0)+(p.goals||0);p.totalMatches=11*31+(p.matches||0);p.totalAssists=44+(p.assists||0);
  p.trophies=[{season:6,type:'league',name:'Campionato'},{season:9,type:'cup',name:'Coppa Nazionale'}];`;
async function scala(page, pc) {
  await page.evaluate(pc => { let st = document.getElementById('__g400'); if (!st) { st = document.createElement('style'); st.id = '__g400'; document.head.appendChild(st); }
    st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*,*::before,*::after{transition:none!important;animation:none!important}`; }, pc);
}
const bottoni = page => page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => (b.textContent || '').trim().replace(/\s+/g, ' ')).filter(Boolean));
const premi = (page, rx) => page.evaluate(s => { const r = new RegExp(s); const b = [...document.querySelectorAll('button')].find(x => r.test((x.textContent || '').trim())); if (b) b.click(); return !!b; }, rx.source);
const srv = await startServer(); const br = await launchBrowser(); const port = srv.address().port;
const rapporto = { pagine: {}, difetti: [], passaggi: {} };
for (const f of FORMATI) for (const pc of SCALE) {
  const errs = []; const { ctx, page } = await apriBancoV2(br, port, f, { errs, prep: PREP });
  if (!page) { rapporto.difetti.push(`${f.k}/${pc}: carriera non raggiunta`); continue; }
  await page.evaluate(() => window.__CPM_CAREER.apriFine302('carriera')); await sleep(1500);
  const nomi = ['tributo', 'lettera', 'atto3', 'riepilogo'];
  for (let i = 0; i < 4; i++) {
    await scala(page, pc); await sleep(700);
    const m = await page.evaluate(`(${MIS})()`).catch(e => ({ err: e.message, difetti: [] }));
    const testo = await page.evaluate(() => (document.body.innerText || '').replace(/\n{2,}/g, '\n'));
    const id = `${nomi[i]}-${f.k}-${pc}`;
    rapporto.pagine[id] = { bottoni: await bottoni(page), difetti: (m.difetti || []).map(d => `${d.tipo}: ${String(d.testo || d.k || '').slice(0, 60)} ${d.extra || ''}`), err: m.err };
    if (f.k === 't412' || pc === 200) { fs.writeFileSync(path.join(OUT, `${id}.txt`), testo); }
    await page.screenshot({ path: path.join(OUT, `${id}.jpg`), type: 'jpeg', quality: 55, fullPage: true });
    console.log(id, 'difetti', (m.difetti || []).length, m.err || '');
    if (!(await premi(page, /^(Continua|Rivivi la carriera)/))) { rapporto.pagine[id].ultima = true; break; }
    await sleep(900);
  }
  if (f.k === 't412' && pc === 100) {
    const figlio = await page.evaluate(() => { const b = document.querySelector('[data-cpm="figlio850"]'); if (b) b.click(); return b ? (b.textContent || '').trim() : null; });
    await sleep(2500); rapporto.passaggi.figlio = { tasto: figlio, dopo: (await page.evaluate(() => (document.body.innerText || '').slice(0, 300))) };
    await page.screenshot({ path: path.join(OUT, `dopo-figlio-${f.k}.jpg`), type: 'jpeg', quality: 55 });
  }
  if (f.k === 't360' && pc === 100) {
    const salvato = await page.evaluate(() => { try { sessionStorage.setItem('v2s', localStorage.getItem('cpm-v3')); return JSON.parse(localStorage.getItem('cpm-v3')).player.retired; } catch (e) { return 'err ' + e.message; } });/* il banco rimette a ogni caricamento il salvataggio in sessione: ci va quello del ritiro */
    const ok = await premi(page, /Torna al Menu Principale/); await sleep(4000);
    rapporto.passaggi.menu = { salvato, tasto: ok, dopo: (await page.evaluate(() => (document.body.innerText || '').slice(0, 300))) };
    await page.screenshot({ path: path.join(OUT, `dopo-menu-${f.k}.jpg`), type: 'jpeg', quality: 55 });
  }
  if (errs.length) rapporto.difetti.push(`${f.k}/${pc}: errori pagina ${errs.join(' | ')}`);
  await ctx.close();
}
await br.close(); srv.close();
fs.writeFileSync(path.join(OUT, 'ritiro-1514.json'), JSON.stringify(rapporto, null, 1));
console.log(JSON.stringify(rapporto.passaggi).slice(0, 800)); console.log('difetti generali', rapporto.difetti);
console.log('foto e testi in ' + OUT);
