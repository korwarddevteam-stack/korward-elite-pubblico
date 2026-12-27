/* [giro 3088 · PO-3315] A OGNI PASSO DELL'APERTURA DI STAGIONE L'IMMAGINE DI CIO' DI CUI SI PARLA.
   Antonio 27/12 00:05 «Non ci deve essere sempre il faccione dell'eroe mentre avanzo nell'avvio di stagione». Prima: a tutti e nove i passi stadio + volto dell'eroe.
   Si percorre l'apertura dal tasto della Home, passo per passo, e a ogni passo si legge il quadro sopra il foglio. Si giudica:
   luogo e oggetto (o volto) giusti per il passo · il volto dell'eroe mai · nessuna coppia luogo+cosa ripetuta · la maglia col numero vero (e quello che si sta scegliendo) ·
   il foglio non scorre · nessun file nuovo da scaricare (i disegni sono nel codice). Tre schermi: 384x758, 360x640 col testo grande, PC.
   Verde + rosso (CPM_NO_G3088=1: com'era prima, deve cadere). CPM_FOTO=<prefisso> salva le foto. CPM_CASO=<nome> uno solo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G3088, FOTO = process.env.CPM_FOTO, v = 70, S = 3;
const save = () => ({ phase: 'career', player: { name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 1, weekLived: false, age: 34, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, estate955: S, estateSeason955: S - 1, campDone: false,
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega B' }, stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v },
  form: 60, morale: 50, fatigue: 30, coachTrust: 55, teamChemistry: 50, popularity: 20, matchHistory: [], log: [], diary: [], contract: { duration: 3, wage: 2000, expiresAtSeason: S + 3 } } });
const EURO = { active: true, phase: 'group', competition: 'UCL', groupResults: [], groupOpponents: [{ n: 'FC Munchen', p: 90, nat: '🇩🇪', id: 'a' }, { n: 'FC Augusta', p: 66, nat: '🇩🇪', id: 'b' }, { n: 'FC Westfalen', p: 80, nat: '🇩🇪', id: 'c' }] };
/* cosa si deve vedere: luogo + oggetto, oppure luogo + persona che non e' l'eroe */
const ATTESO = { estate: ['mare', 'ombrellone'], ritiro: [/^(mare|monti)$/, 'pullman'], presidente: ['ufficio', 'VOLTO'], mercato: ['spogliatoio', 'VOLTO|pallone'], stampa: ['stampa', 'microfoni'], maglia: ['spogliatoio', 'maglia'],
  addio: ['campo', 'scarpini'], presentazione: ['stadio', 'microfono'], sorteggi: ['palco', 'urna'], fine: ['stadio', 'pallone'] };
const CASI = [{ n: 'A', vp: [384, 758] }, { n: 'B', vp: [360, 640], testo: '30' }, { n: 'PC', vp: [1280, 800] }].filter(c => !process.env.CPM_CASO || process.env.CPM_CASO === c.n);
const srv = await startServer(), b = await launchBrowser(), male = []; let visti = 0;
for (const c of CASI) {
  const no = (k, t) => { male.push(`${c.n} ${k}: ${t}`); }, largo = c.vp[0] >= 900;
  const page = await b.newPage({ viewport: { width: c.vp[0], height: c.vp[1] }, isMobile: !largo, hasTouch: !largo }); await installCdnRoutes(page);
  const file = []; let conta = false; page.on('request', r => { if (conta && /^http/.test(r.url())) file.push(r.url()); }); page.on('pageerror', e => no('pagina', e.message.slice(0, 160)));
  await page.addInitScript(([s, t, r]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G3088 = 1; if (t) localStorage.setItem('cpm-testo-grande', t); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save(), c.testo || '', ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1500);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await page.evaluate(e => window.__CPM_CAREER.patch({ euro: e, drawSeen: 0 }), EURO); await sleep(300);
  await page.locator('button:visible').filter({ hasText: /avvia\s*(la\s*)?stagione|inizia la stagione/i }).first().click({ timeout: 8000 }); await sleep(900);
  const leggi = () => page.evaluate(() => { const Q = [...document.querySelectorAll('[data-cpm="quadro2797"]')].filter(x => x.getClientRects().length), q = Q[Q.length - 1], pa = [...document.querySelectorAll('.cpm-pan150')].pop();
    const vo = q && q.querySelector('[data-cpm="volto2797"]'), co = q && q.querySelector('[data-cosa]'), n = q && q.querySelector('[data-cpm="numero3088"]');
    return { luogo: q && q.dataset.luogo, alto: q ? +q.dataset.alto : 0, volto: vo ? q.dataset.chi : null, cosa: co && co.dataset.cosa, num: n && n.textContent, sc: pa ? pa.scrollHeight - pa.clientHeight : 0 }; });
  const foto = async k => { if (FOTO) await page.screenshot({ path: `${FOTO}-${c.n}-${String(Object.keys(fatti).length).padStart(2, '0')}-${k}.png` }); };
  const fatti = {}, coppie = new Map();
  const giudica = (k, i) => { visti++; const [L, C] = ATTESO[k];
    if (!i.luogo) return no(k, 'nessun quadro'); if (!(L instanceof RegExp ? L.test(i.luogo) : i.luogo === L)) no(k, `luogo ${i.luogo}`);
    if (i.volto && /giocatore:Marco Ferri/.test(i.volto)) no(k, "c'e' il volto dell'eroe");
    /* sul PC il quadro e' il fondo del foglio, senza busto ne' oggetto: si giudica il luogo. Sotto i 90/150 px d'altezza l'oggetto/il volto non ci stanno */
    if (!largo && i.alto >= 150) { const ok = C.split('|').some(x => x === 'VOLTO' ? !!i.volto : i.cosa === x); if (!ok) no(k, `cosa ${i.cosa} volto ${i.volto}, atteso ${C}`); }
    if (i.sc > 2 && !largo && !c.testo) no(k, `il foglio scorre di ${i.sc} px`);
    const cp = `${i.luogo}+${i.cosa || i.volto}`; if (!largo && i.alto >= 150) { if (coppie.has(cp)) no(k, `stessa immagine di «${coppie.get(cp)}» (${cp})`); coppie.set(cp, k); } };
  for (let i = 0; i < 40; i++) {
    const k = (await page.evaluate(() => window.__CPM_CAREER.openingPending()))[0] || 'fine'; await sleep(600);
    if (!fatti[k]) { const inf = await leggi(); fatti[k] = 1; await foto(k); giudica(k, inf); console.log(`${c.n} ${k} ${JSON.stringify(inf)}`);
      if (k === 'maglia' && inf.alto >= 150 && !largo) { if (inf.num !== '9') no(k, `numero disegnato ${inf.num}, il mio e' 9`);
        await page.locator('.cpm-pan150 button').filter({ hasText: /^Scegli/ }).first().click(); await sleep(500); const s1 = await leggi(); await foto('maglia-scelta'); if (s1.alto >= 150 && (s1.cosa !== 'maglia' || !s1.num)) no('scelta maglia', JSON.stringify(s1));
        const nuovo = page.locator('.cpm-pan150 button:enabled').filter({ hasText: /^\s*(2[0-9]|3[0-9])\s*$/ }); if (await nuovo.count()) { const t = (await nuovo.first().textContent()).trim(); await nuovo.first().click(); await sleep(400); const s2 = await leggi(); await foto('maglia-nuova'); if (s2.alto >= 150 && s2.num !== t) no('scelta maglia', `toccato ${t}, disegnato ${s2.num}`); else console.log(`${c.n} scelta maglia: toccato ${t}, disegnato ${s2.num}`); } else no('scelta maglia', 'nessun numero da toccare');
        await page.locator('.cpm-pan150 button').filter({ hasText: /conferma|indossa|scegli #|prendi/i }).first().click(); await sleep(900); continue; } }
    if (k === 'fine') break;
    const re = { ritiro: /Salta il racconto/, mercato: /Benvenuti|Avanti tutta/, stampa: /Obiettivi chiari/, maglia: /Tieni #/, presentazione: /^Salta$/, addio: /Non ancora/, sorteggi: /Estrai|Al lavoro/, presidente: /^$/ }[k];
    if (k === 'estate') await page.locator('[data-estate851="tournee"]').click(); else { const L = page.locator('.cpm-pan150 button').filter({ hasText: re }); if (await L.count()) await L.first().click(); else await page.locator('[data-pres3087]').first().click(); }
    if (!conta) conta = true; }
  const manca = Object.keys(ATTESO).filter(k => !fatti[k]); if (manca.length) no('percorso', `passi non visti: ${manca}`);
  /* i volti di presidente e nuovo acquisto e le foto di scena erano gia' del gioco: qui si contano solo immagini nuove per i disegni */
  const nuovi = [...new Set(file)].filter(u => /\.(svg|png|jpe?g)(\?|$)/.test(u)); if (nuovi.length) no('file', nuovi.slice(0, 4).join(' '));
  console.log(`${c.n}: ${Object.keys(fatti).length} passi, richieste durante l'apertura ${file.length}`); await page.close();
}
await b.close(); srv.close();
if (visti < 10) male.push(`copertura: ${visti} passi`);
for (const m of male) console.log(' ✗ ' + m); console.log(`${ROSSO ? '[rosso] ' : ''}immagini-3088: ${male.length ? 'ROSSO' : 'VERDE'} · ${visti} passi guardati`); process.exit(male.length ? 1 : 0);
