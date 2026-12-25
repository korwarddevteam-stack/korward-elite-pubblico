/* [giri 2549-2553 · PO-2776-2780] «bisogna evitare informazioni ridondanti, inutili e fuori contesto» (Antonio 25/12).
   384x758, testo normale e 130%, su due carriere vere (fixtures/estero-1865.json: pro con le qualificazioni in corso;
   fixtures/save-1457-sett5-chiave.json: Primavera).
   H testata: in Club, Profilo e Nazionale niente stemma/nome/lega/posto del club; in Home e Stagione restano.
   C Club: niente fiducia/popolarita' (sono in Home), nessun numero con decimali, obiettivo scritto una volta sola.
   P Profilo: la figurina e' la prima cosa; tre caselle + valore; il livello massimo sta in un posto solo.
   N Nazionale: la prossima gara di qualificazione scritta una volta, col tasto per giocarla; niente «0 presenze» nell'albo di sempre.
   S Coppe: durante le qualificazioni niente «Fase a gironi · 0/3». Primavera: niente date del calendario vecchio.
   Verde: tutto a posto, nessun errore di pagina, nessuno scorrimento di lato. Rosso (CPM_ROSSO=1, __CPM_NO_G2549…2553): ogni parte torna rossa. */
import { startServer, launchBrowser, installCdnRoutes, sleep, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const leggi = f => { const j = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url), 'utf8')); if (j['cpm-v3']) return typeof j['cpm-v3'] === 'string' ? JSON.parse(j['cpm-v3']) : j['cpm-v3']; return j.player ? j : { phase: 'career', player: j, savedAt: 1 }; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const difetti = [], err = []; const no = (k, m) => difetti.push(`[${k}] ${m}`); let viste = 0;
async function giro(nome, file, pc) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { for (let n = 2549; n <= 2553; n++) window['__CPM_NO_G' + n] = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: {} });
  await page.addInitScript(s => { localStorage.setItem('cpm-v3', s); }, JSON.stringify(leggi(file)));
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => err.push(nome + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  if (!await entraInCarriera(page, err)) { no('X', nome + ': carriera non aperta'); await page.close(); return; }
  const S = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { club: p.club.n, pro: p.proStatus === 'pro' }; });
  const vai = async t => { await page.evaluate(t => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab(t); }, t); await sleep(700);
    for (let k = 0; k < 2; k++) { await page.evaluate(() => { for (const x of document.querySelectorAll('.cpm-scroll [aria-expanded="false"]')) if (x.getBoundingClientRect().width > 200) x.click(); }); await sleep(250); }
    viste++;
    return page.evaluate(() => { const q = s => document.querySelector(s); const sc = q('.cpm-scroll') || document.body; const top = s => { const e = typeof s === 'string' ? q(s) : s; return e ? e.getBoundingClientRect().top : null; };
      const h = q('[data-cpm="testata-v2"]');
      return { testata: h ? h.innerText.replace(/\n+/g, ' | ') : null, txt: sc.innerText, grad: !!q('[data-cpm="gradini235-club"]'), fig: top('[data-cpm="carriera-v2"]'),
        cart: top([...document.querySelectorAll('.cpm-scroll div')].find(d => /^(\S+ )?(cartoline di fine stagione|sfide da grande)$/i.test((d.textContent || '').trim())) || null),
        caselle: document.querySelectorAll('[data-cpm="stat1293"]').length, valore: !!q('[data-cpm="valore2551"]'), titolo: (q('[data-cpm="titolo235"]') || {}).textContent || null,
        albo0: [...document.querySelectorAll('[data-albo441="io"]')].filter(e => /(^|\D)0$/.test(e.innerText.trim())).length,
        ox: Math.max(sc.scrollWidth - sc.clientWidth, document.documentElement.scrollWidth - innerWidth) }; }); };
  const T = {}; for (const t of ['dashboard', 'club', 'profile', 'nazionale', 'coppe']) { T[t] = await vai(t); if (T[t].ox > 1) no('X', `${nome} ${t}: scorrimento di lato ${T[t].ox} px`); }
  if (process.env.CPM_FOTO) { fs.mkdirSync('out/ridondanze-2549', { recursive: true }); await vai('club'); await page.screenshot({ path: `out/ridondanze-2549/${ROSSO ? 'rosso' : 'verde'}-${nome}.png` }); }
  await page.close();
  const haClub = x => (x.testata || '').toUpperCase().includes(S.club.toUpperCase());
  for (const t of ['club', 'profile', 'nazionale']) { if (haClub(T[t]) || /posto/.test(T[t].testata)) no('H', `${nome} ${t}: la testata ripete il club («${T[t].testata}»)`); if (!/^(club|carriera)$/i.test(T[t].titolo || '')) no('X', `${nome} ${t}: senza titolo di sezione`); }
  for (const t of ['dashboard', 'coppe']) if (!haClub(T[t])) no('X', `${nome} ${t}: la testata ha perso il club`);
  if (T.club.grad) no('C', `${nome}: fiducia e popolarità ripetute nel Club`);
  const dec = (T.club.txt.match(/\d+\.\d+(\s*\/100|\s*\n\s*PRESTIGIO)/gi) || []); if (dec.length) no('C', `${nome}: numeri non arrotondati ${dec.join(', ')}`);
  if (S.pro && /finire nei primi (\d+)[\s\S]*finisci nei primi \1/i.test(T.club.txt)) no('C', `${nome}: obiettivo scritto due volte`);
  if (T.profile.cart != null && T.profile.fig != null && T.profile.cart < T.profile.fig) no('P', `${nome}: sfide/cartoline sopra la figurina`);
  if (T.profile.caselle !== 3 || !T.profile.valore) no('P', `${nome}: caselle ${T.profile.caselle}, valore ${T.profile.valore}`);
  if (/miglior livello/i.test(T.profile.txt)) no('P', `${nome}: livello massimo ripetuto`);
  const n = T.nazionale.txt;
  if (S.pro) { if (/in corso — prossima gara/i.test(n) || /Punti qualif\./.test(n)) no('N', `${nome}: qualificazione raccontata più volte`); if (!/gioca qualificazione/i.test(n)) no('X', `${nome}: sparito il tasto della qualificazione`); if (!/girone di qualificazione/i.test(n)) no('X', `${nome}: sparito il girone`);
    if (T.nazionale.albo0) no('N', `${nome}: 0 nell'albo di sempre`);
    if (/fase a gironi · 0\/3/i.test(T.coppe.txt)) no('S', `${nome}: girone della fase finale durante le qualificazioni`); }
  else { if (/dalla settimana 20/.test(n)) no('N', `${nome}: date del calendario vecchio`); if (/Da sett\. 20|dalla settimana 20/.test(T.coppe.txt)) no('S', `${nome}: date del calendario vecchio nelle Coppe`); }
}
await Promise.all([giro('pro-100', 'estero-1865.json', 100), giro('primavera-100', 'save-1457-sett5-chiave.json', 100)]);
if (!ROSSO) await giro('pro-130', 'estero-1865.json', 130);
await b.close(); srv.close();
difetti.forEach(d => console.log('  · ' + d)); if (err.length) console.log('errori: ' + err.slice(0, 3).join(' | '));
const cieco = viste < (ROSSO ? 10 : 15) || err.length || difetti.some(d => d.startsWith('[X]'));
const ok = ROSSO ? !cieco && ['H', 'C', 'P', 'N', 'S'].every(k => difetti.some(d => d.startsWith(`[${k}]`))) : !cieco && !difetti.length;
console.log(`${ok ? '✅' : '❌'} ridondanze-2549 [${ROSSO ? 'rosso atteso' : 'verde'}] · ${viste} schermate · ${difetti.length} rilievi`);
process.exit(ok ? 0 : 1);
