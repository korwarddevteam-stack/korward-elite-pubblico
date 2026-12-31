/* [conferma Simula · richiesta di Antonio 31/12 00:12: «Il simula questa partita deve avere un messaggio di conferma, perché un giocatore
   per sbaglio può premerlo.»] Guardiano: Simula della Home apre la finestra (avversario e competizione scritti, «non potrai tornare
   indietro»), Annulla e Indietro lasciano tutto com'era, un secondo tocco entro 450 ms non conferma, Simula conferma davvero; in inglese
   i testi sono tradotti; a 360/384/412 la finestra sta nello schermo e i due tasti sono lontani. Controllo statico: ogni punto che simula
   (Home club e Nazionale, convocazione, Coppa delle Nazioni, Europeo/Mondiale, prepartita, avviso 3D) passa dalla conferma.
   Rosso: __CPM_NO_GSIMCONF = 1 (Simula parte al primo tocco) → bocciato. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROOT = new URL('../../', import.meta.url).pathname;
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'));
const errs = []; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) errs.push(m); return c; };

/* statico */
const src = ['11-ui-kit-highlight', '13-prepartita-formazioni', '15-live-match', '18-career-app', '19-app-root'].map(n => fs.readFileSync(ROOT + 'src/' + fs.readdirSync(ROOT + 'src').find(f => f.startsWith(n)), 'utf8'));
const statico = () => {
  const [s11, s13, s15, s18, s19] = src;
  ok(/function ConfermaSimula\(/.test(s11) && /function useConfermaSimula\(/.test(s11), 'statico: la finestra di conferma esiste');
  ok((s18.match(/_simConf\.chiedi\(/g) || []).length >= 5, `statico: Home (club e Nazionale), convocazione, Coppa delle Nazioni, Europeo/Mondiale chiedono conferma (${(s18.match(/_simConf\.chiedi\(/g) || []).length})`);
  ok(/onClick=\{_chiediSim13\}/.test(s13) && (s13.match(/_simConf13\.nodo/g) || []).length >= 2, 'statico: il Simula del prepartita chiede conferma');
  ok(/avviso3d209-simula[^\n]*_simConf15\.chiedi/.test(s15), "statico: il Simula dell'avviso 3D chiede conferma");
  ok((s19.match(/data-indietro3984/g) || []).length >= 2, 'statico: Indietro del telefono = Annulla (con e senza filo)');
};

async function giro(rosso, W, H, lang) {
  const srv = await startServer(), b = await launchBrowser(); const tag = `${rosso ? 'rosso' : 'verde'} ${W}px ${lang}`;
  const res = { aperta: false };
  try {
    const page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await installCdnRoutes(page);
    page.on('pageerror', e => errs.push(tag + ' pageerror ' + e.message));
    await page.addInitScript(([d, rosso, lang]) => { window.__CPM_SIMCONF_SALTA = 0; window.__CPM_APP_TWA = true;/* Indietro del telefono c'e' solo nell'app */ if (rosso) window.__CPM_NO_GSIMCONF = 1; if (!sessionStorage.getItem('cs-ok')) { localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-lang', lang); sessionStorage.setItem('cs-ok', '1'); } }, [SAVE, rosso, lang]);
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.getByText(lang === 'EN' ? /Continue|Continua/ : 'Continua', { exact: false }).first().click();
    await page.waitForSelector('[data-cpm="simula-v2"]', { timeout: 60000 }); await sleep(1500);
    const stato = () => page.evaluate(() => { const P = JSON.parse(localStorage.getItem('cpm-v3')).player; return { w: P.week, s: P.season, mh: (P.matchHistory || []).length, wl: !!P.weekLived }; });
    const aperta = () => page.evaluate(() => !!document.querySelector('[data-cpm="simconf"]'));
    const s0 = await stato();
    const tocca = async sel => { const e = await page.$(sel); await e.scrollIntoViewIfNeeded(); const r = await e.boundingBox(); await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2); };
    /* la Home finisce di disporsi qualche secondo dopo l'apertura: aspetto che il tasto stia fermo e non coperto, poi tocco */
    const fermo = async () => { let p = null; for (let i = 0; i < 40; i++) { const q = await page.evaluate(() => { const e = document.querySelector('[data-cpm="simula-v2"]'); if (!e) return null; const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { y: Math.round(r.top), x: Math.round(r.left), su: !!(t && t.closest('[data-cpm="simula-v2"]')) }; }); if (q && q.su && p && q.x === p.x && q.y === p.y) return; p = q; await sleep(400); } };
    /* [collaudo finale 31/12] dopo ogni tocco «Avanza/Simula» la Home tiene il tasto fermo 1,2 s (freno ai tocchi ripetuti, giro 23 POC): riaprire la finestra prima
       non fa nulla per scelta. La prova aspettava un tempo che dipendeva dalla velocita' della pagina: ora aspetta che il freno sia passato. */
    const FRENO = 1300; let tHome = 0;
    /* si tocca di nuovo finche' la finestra non si apre (un tocco dentro il freno non fa nulla): si aspetta l'evento, non un tempo */
    const home = async () => { const d = FRENO - (Date.now() - tHome); if (d > 0) await sleep(d); tHome = Date.now(); return page.evaluate(async (n) => { for (let i = 0; i < n; i++) { document.querySelector('[data-cpm="simula-v2"]').click(); const t = performance.now(); while (performance.now() - t < 700) { if (document.querySelector('[data-cpm="simconf"]')) return i; await new Promise(r => setTimeout(r, 20)); } } return -1; }, rosso ? 1 : 20); };/* col rosso un tocco solo: simula subito *//* il tasto della Home lo premo dal documento: sotto la barra in basso la posizione dipende dallo scorrimento, e qui si prova la finestra */
    await home();
    await sleep(300); if (!rosso && !(await aperta())) await page.screenshot({ path: `out/conferma-simula-NONAPERTA-${W}.png` });
    if (rosso) { let s1 = s0; for (let i = 0; i < 40 && JSON.stringify(s1) === JSON.stringify(s0) && !(await aperta()); i++) { await sleep(500); s1 = await stato(); } res.aperta = await aperta(); res.simulata = JSON.stringify(s1) !== JSON.stringify(s0); return res; }
    res.aperta = await page.waitForSelector('[data-cpm="simconf-si"]', { timeout: 20000 }).then(() => true, () => false);
    if (!ok(res.aperta, `${tag}: Simula apre la conferma`)) return res;
    const info = await page.evaluate(() => { const m = document.querySelector('[data-cpm="simconf"]'); const q = s => m.querySelector(s).getBoundingClientRect(); const box = [...m.querySelectorAll('*')].map(e => e.getBoundingClientRect()).filter(r => r.width > 0);
      const si = q('[data-cpm="simconf-si"]'), no = q('[data-cpm="simconf-no"]');
      return { t: m.innerText, dentro: box.every(r => r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 && r.top >= -0.5), dist: si.left - no.right, hSi: si.height, hNo: no.height, sopra: document.elementFromPoint(si.left + si.width / 2, si.top + si.height / 2)?.closest('[data-cpm="simconf-si"]') != null }; });
    const EN = lang === 'EN';
    ok(EN ? /Simulate this match\?/.test(info.t) : /Simulare questa partita\?/.test(info.t), `${tag}: titolo`);
    ok(/Sicania/.test(info.t), `${tag}: avversario scritto`);
    ok(EN ? /can't go back|won't be able to go back/i.test(info.t) : /Non potrai tornare indietro/.test(info.t), `${tag}: dice che non si torna indietro`);
    ok(!(EN ? /Simulare|Annulla/ : /Simulate|Cancel/).test(info.t), `${tag}: nessuna parola dell'altra lingua`);
    ok(info.dentro, `${tag}: la finestra sta tutta nello schermo`);
    ok(info.dist >= 24 && info.hSi >= 44 && info.hNo >= 44, `${tag}: tasti lontani (${Math.round(info.dist)} px) e alti (${Math.round(info.hSi)}/${Math.round(info.hNo)} px)`);
    ok(info.sopra, `${tag}: il tasto Simula non e' coperto`);
    await page.screenshot({ path: `out/conferma-simula-${W}-${lang}.png` });
    /* doppio tocco: il dito che preme due volte Simula non conferma */
    /* chiudo e riapro con un doppio tocco vero: Simula della Home e subito Simula della finestra, nello stesso giro della pagina */
    await tocca('[data-cpm="simconf-no"]'); await page.waitForFunction(() => !document.querySelector('[data-cpm="simconf"]'), null, { timeout: 20000 });
    { const d = FRENO - (Date.now() - tHome); if (d > 0) await sleep(d); tHome = Date.now(); }
    await page.evaluate(async () => { window.__CPM_SIMCONF_VUOTO = 0; let t = performance.now();
      for (let i = 0; i < 20 && !document.querySelector('[data-cpm="simconf-si"]'); i++) { document.querySelector('[data-cpm="simula-v2"]').click(); t = performance.now(); while (!document.querySelector('[data-cpm="simconf-si"]') && performance.now() - t < 700) await new Promise(r => setTimeout(r, 5)); }
      const e = document.querySelector('[data-cpm="simconf-si"]'); if (e) e.click(); });
    await sleep(300);
    ok(await aperta() && JSON.stringify(await stato()) === JSON.stringify(s0) && await page.evaluate(() => window.__CPM_SIMCONF_VUOTO >= 1), `${tag}: un tocco su Simula appena aperta non conferma`);
    await tocca('[data-cpm="simconf-no"]'); await sleep(600);
    ok(!(await aperta()) && JSON.stringify(await stato()) === JSON.stringify(s0) && !!(await page.$('[data-cpm="simula-v2"]')), `${tag}: Annulla chiude e lascia tutto com'era (settimana ${s0.w}, ${s0.mh} partite)`);
    await home(); await page.waitForSelector('[data-cpm="simconf"]', { timeout: 20000 }); await sleep(500);
    await page.evaluate(() => window.__CPM_BACK_APP && window.__CPM_BACK_APP()); await sleep(600);
    ok(!(await aperta()) && JSON.stringify(await stato()) === JSON.stringify(s0), `${tag}: Indietro del telefono annulla`);
    await home(); await page.waitForSelector('[data-cpm="simconf-si"]', { timeout: 20000 }); await sleep(600);
    await tocca('[data-cpm="simconf-si"]');
    let s2 = s0; for (let i = 0; i < 40 && JSON.stringify(s2) === JSON.stringify(s0); i++) { await sleep(500); s2 = await stato(); }
    ok(!(await aperta()) && JSON.stringify(s2) !== JSON.stringify(s0), `${tag}: Simula conferma e la partita si simula (sett. ${s0.w}→${s2.w}, partite ${s0.mh}→${s2.mh})`);
    return res;
  } catch (e) { errs.push(tag + ': ' + e.message); return res; } finally { await b.close(); srv.close(); }
}

statico();
const giri = [[384, 758, 'IT'], [360, 640, 'IT'], [412, 915, 'EN']];
await Promise.all(giri.slice(0, 2).map(g => giro(false, ...g)));
const [, r] = await Promise.all([giro(false, ...giri[2]), giro(true, 384, 758, 'IT')]);
const bocc = !r.aperta && r.simulata;
console.log(bocc ? '  ✓ rosso (__CPM_NO_GSIMCONF): Simula parte al primo tocco, senza finestra → bocciato' : '  ✗ rosso non bocciato (aperta ' + r.aperta + ', simulata ' + r.simulata + ')');
if (!bocc) errs.push('rosso non distinto');
if (errs.length) { console.log('❌ conferma-simula rosso:\n - ' + errs.join('\n - ')); process.exit(1); }
console.log('✅ conferma-simula superato (verde col verde, rosso col rosso)');
