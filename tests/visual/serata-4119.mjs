#!/usr/bin/env node
/* [giro 4119 · PO-4346] GUARDIANO «il galà ogni anno ha una sala, una città e parole diverse».
   A  logica (serata4119): 12 stagioni di fila per tre carriere e tre campionati: la sala e ogni frase non sono mai quelle dell'anno prima,
      la città non si ripete se il campionato ne ha più d'una, le 8 sale compaiono tutte in 8 stagioni, stessa risposta a una seconda chiamata
   B  serata vera (fixtures/gala-1354.json, SeasonAwardsScreen) montata alle stagioni 9 e 10: sotto il titolo c'è la riga sala · città, diversa
      fra le due stagioni; diverse anche la frase d'apertura e quella della busta
   C  a 384 e 360 px (testo 130 %) la riga sta tutta sullo schermo e non tocca la fascia in basso
   D  ogni sala e ogni frase nuova ha la sua traduzione in assets/lingua/en.js
   Rosso (--rosso, __CPM_NO_G4119): la serata di prima, B deve cadere. CPM_FOTO=<cartella> = foto a 360 e 412 (deviceScaleFactor 2). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || '';
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const FX = JSON.parse(fs.readFileSync(new URL('./fixtures/gala-1354.json', import.meta.url), 'utf8'));
const srv = await startServer(); const b = await launchBrowser(); const err = []; let ok = true;
const no = m => { ok = false; console.log('✗ ' + m); }, si = m => console.log('✓ ' + m);
async function pagina(w, h) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G4119 = 1; });
  if (FOTO) await page.addInitScript(() => { window.__CPM_G2794 = 1; });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(600); return page;
}
async function serata(w, h, pc, season) {
  const page = await pagina(w, h);
  await page.evaluate(({ fx, pc, season }) => {
    const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st);
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco'; document.body.appendChild(el);
    const pl = { ...fx.player, season };
    ReactDOM.createRoot(el).render(React.createElement(SeasonAwardsScreen, { awards: JSON.parse(JSON.stringify(fx.aw)), player: pl, season, club: pl.club, onContinue: () => {} }));
  }, { fx: FX, pc, season });
  await page.waitForSelector('[data-cpm="gala51"]', { timeout: 30000 }); await sleep(FOTO ? 9000 : 1200);
  const leggi = () => page.evaluate(() => { const S = document.querySelector('[data-cpm="sala4119"]'), F = document.querySelector('[data-cpm="gala51-fascia"]');
    const r = S && S.getBoundingClientRect(), f = F.getBoundingClientRect(), T = S && S.parentElement.getBoundingClientRect();
    return { sala: S ? S.innerText.trim() : null, fuori: r ? (r.left < 0 || r.right > innerWidth || r.top < 0) : null, tocca: T ? T.bottom > f.top : null,
      frase: F.innerText.split('\n').find(x => /Loreti|Varesi/.test(x)) || '' }; });
  const a = await leggi(); if (FOTO) await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${w}-stagione${season}-apertura.png` });
  await page.locator('[data-cpm="gala51"] button', { hasText: /Apri la busta|Vedi i premi/ }).first().click(); await sleep(FOTO ? 4000 : 600);
  const busta = await page.evaluate(() => { const B = document.querySelector('[data-cpm="busta199"]'); return B ? B.innerText.split('\n').find(x => x.trim()) || '' : ''; });
  if (FOTO) await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${w}-stagione${season}-busta.png` });
  await page.close(); return { ...a, busta };
}
/* A + D */
{ const page = await pagina(384, 758);
  const r = await page.evaluate(() => { const out = { rip: [], citta: {}, sale: [], stabile: true, spento: !!window.__CPM_NO_G4119 };
    const club = id => CLUBS.find(c => c.id === id);
    for (const [nome, id] of [['Sonda Lunga', 'bar'], ['Marco Esposito', 'napoli'], ['Lee Park', 'che']]) { const c = club(id); if (!c) { out.rip.push('club ' + id + ' assente'); continue; }
      const p = { name: nome, club: c }; let prima = null; const sale = new Set(), cit = new Set();
      for (let sn = 1; sn <= 12; sn++) { const s = serata4119(p, sn); if (!s) { out.rip.push(nome + ' s' + sn + ' null'); continue; }
        const due = serata4119(p, sn); if (JSON.stringify(due.sala + due.citta + due.frase('apre', 0)) !== JSON.stringify(s.sala + s.citta + s.frase('apre', 0))) out.stabile = false;
        const cur = { sala: s.sala, citta: s.citta, apre: s.frase('apre', 0), prima: s.frase('prima', 0), busta: s.frase('busta', 1), podio: s.frase('podio', 1) };
        if (sn <= 8) sale.add(s.sala); cit.add(s.citta);
        if (prima) for (const k of Object.keys(cur)) if (cur[k] === prima[k] && !(k === 'citta' && cit.size < 2)) out.rip.push(`${nome} s${sn} ${k}=${cur[k]}`);
        if (s.frase('busta', 1) === s.frase('busta', 2)) out.rip.push(nome + ' s' + sn + ' due buste uguali');
        prima = cur; }
      out.sale.push(sale.size); out.citta[id] = [...cit].join(', '); }
    const testi = [...SALE4119, ...Object.values(FRASI4119).flat()]; return { ...out, testi }; });
  await page.close();
  if (r.spento) si('A logica: braccio rosso, non giudicata');
  else { (r.rip.length ? no : si)(`A 12 stagioni × 3 carriere: ripetizioni dall'anno prima ${r.rip.length}${r.rip.length ? ' — ' + r.rip.slice(0, 4).join(' | ') : ''}`);
    (r.sale.every(n => n === 8) ? si : no)(`A sale diverse nelle prime 8 stagioni: ${r.sale.join(' · ')} (attese 8)`);
    (r.stabile ? si : no)('A stessa serata a una seconda chiamata (riaprendo l\'app non cambia)');
    (Object.values(r.citta).every(x => x && x !== 'null') ? si : no)('A città: ' + JSON.stringify(r.citta)); }
  const en = fs.readFileSync(new URL('../../assets/lingua/en.js', import.meta.url), 'utf8'), D = JSON.parse(en.slice(en.indexOf('{'), en.indexOf('};\n') + 1));
  const manca = r.testi.filter(t => !(t in D) && t !== 'Villa Belvedere');
  (manca.length ? no : si)(`D traduzioni inglesi: mancano ${manca.length}${manca.length ? ' — ' + manca.join(' | ') : ''}`); }
/* B + C */
let cadeB = 0;
for (const [w, h, pc] of FOTO ? [[360, 640, 100], [412, 915, 100]] : [[384, 758, 100], [360, 640, 130]]) {
  const [x, y] = await Promise.all([serata(w, h, pc, 9), serata(w, h, pc, 10)]);
  const bB = !!x.sala && !!y.sala && x.sala !== y.sala && x.frase !== y.frase && x.busta !== y.busta; if (!bB) cadeB++;
  const bC = !!x.sala && !x.fuori && !x.tocca && !y.fuori && !y.tocca;
  console.log(`${w}/${pc}%  s9: «${x.sala}» «${x.frase}» «${x.busta}»\n         s10: «${y.sala}» «${y.frase}» «${y.busta}»`);
  if (!ROSSO) { (bB ? si : no)(`B ${w}: sala, apertura e busta cambiano dalla stagione 9 alla 10`); (bC ? si : no)(`C ${w}: la riga della sala sta sullo schermo e non tocca la fascia`); }
}
await b.close(); srv.close(); if (err.length) { ok = false; console.log('errori di pagina: ' + err.join(' | ')); }
if (ROSSO) { const cade = cadeB === 2; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
