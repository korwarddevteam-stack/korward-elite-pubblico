/* [giro 1480 · coerenza dei racconti su piu' stagioni] Base: misura-ripetizioni-1397 (testo visibile dopo ogni passo e dopo le finestre,
   il giocatore clicca il primo pulsante). In piu': TRASF=<stagione> trasferimento alla settimana 5 verso un club di un'altra nazione
   (NAZ_DEST, sigla di lega), fatti a ogni passo (posizione in classifica, gol di stagione e totali, infortunio, eta', club, trofei) e a fine
   stagione il diario intero, i post, la storia e i premi. Env: CLUB, OVR, TRUST, MOR0, STAG, OUT, TRASF, LEGA_DEST, NOME.
   Nessuna modifica al gioco. */
/* [giro 1397 · ripetizioni dei testi] Come la sonda del morale 1396, in piu' il testo visibile (body.innerText) dopo il passo e dopo la chiusura dei pop-up: righe b (pop-up) e h (home). Stesso OUT (JSONL). Prima: [giro 1396 · misura del morale, coordinatore 23/12] Sonda: una stagione vera coi gestori veri (__CPM_CAREER.step), il morale
   prima e dopo ogni passo, il tipo di passo (settimana vissuta / gara simulata / avanzamento / apertura), la prima riga di diario
   nuova e l'ultima gara. Env: CLUB (JSON), OVR, TRUST, MOR0 (morale iniziale), STAG, OUT (JSONL). Nessuna scelta: i pop-up si chiudono. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const ETA0 = process.env.ETA || ''; /* [giro 1514] eta' iniziale (carriere da veterano) */
const OVR = +(process.env.OVR || 70), TRUST = +(process.env.TRUST || 60), MOR0 = +(process.env.MOR0 || 72), STAG = +(process.env.STAG || 1);
const CLUB = process.env.CLUB || JSON.stringify({ id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' });
const OUT = process.env.OUT || '/tmp/r1480.jsonl'; const TRASF = +(process.env.TRASF || 0); const LEGA_DEST = process.env.LEGA_DEST || 'Liga Ibérica'; const NOME = process.env.NOME || 'Racconto Vero';
const srv = await startServer(process.env.MROOT || undefined);/* MROOT: pagina con le scritture del morale annotate (__MLOG) */ const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { window.__CPM_POP224 = 1; });
if (process.env.SCELTA === 'mista') await page.addInitScript(() => { window.__SCELTA2099 = 1; });/* [giro 2099] SCELTA=mista: nelle finestre e nelle scelte della Home un pulsante a rotazione invece del primo (la prima risposta e' spesso quella che alza fiducia e morale) */
if (process.env.NAZ) await page.addInitScript(N => { window.__NAZ1786 = N; }, process.env.NAZ);/* [giro 1786] NAZ: nazione dell'eroe */
if (process.env.FLAG) await page.addInitScript(F => { for (const k of F.split(',')) window[k] = 1; }, process.env.FLAG);/* [giro 1519] interruttori di prova (es. FLAG=__CPM_NO_G1519) *//* le card della home che chiedono una presa d'atto diventano finestre, come in gioco */
await page.addInitScript(([REC, REV, CAP]) => { if (CAP !== '') window.__RECCAP = +CAP; if (REC !== '') window.__REC = +REC; if (REV !== '') window.__REV = +REV; }, [process.env.REC || '', process.env.REV || '', process.env.RECCAP || '']);/* taratura simulata (solo con MROOT) */
await page.addInitScript(([CLUB, OVR, TRUST, MOR0, NOME, ETA0, WAGE0]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = OVR);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: NOME, nation: (window.__NAZ1786 || 'Italia'), avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: +(ETA0 || 21), ovr: OVR, position: 'Attaccante', tutorialDone: true, popularity: 30,
    club: JSON.parse(CLUB), stats: st, form: 70, morale: MOR0, coachTrust: TRUST, fatigue: 10, contract: { duration: 4, wage: +(WAGE0 || 20000), expiresAtSeason: 5 } } })); }, [CLUB, OVR, TRUST, MOR0, NOME, ETA0, process.env.WAGE0 || '']);/* [giro 1517] WAGE0: ingaggio iniziale */
/* [giro 1514e] SAVE_FILE: tutto il localStorage di una carriera vera (es. quella del figlio, da misura-figlio-1514) al posto della carriera sintetica */
if (process.env.SAVE_FILE) await page.addInitScript(ls => { if (sessionStorage.getItem('sf1514')) return; for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, v);
  try { const s = JSON.parse(localStorage.getItem('cpm-v3')); s.player.tutorialDone = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (e) {} sessionStorage.setItem('sf1514', '1'); }, JSON.parse(fs.readFileSync(process.env.SAVE_FILE, 'utf8')));
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
const out = fs.createWriteStream(OUT); let stag = 0;
let infDone = false;
const snap = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const m = (p.matchHistory || []).slice(-1)[0] || null;
  const st = (typeof ordinaClassifica259 === 'function' ? ordinaClassifica259(p.standings || [], (a, b) => (b.pts || 0) - (a.pts || 0)) : (p.standings || []));
  const fatti = { pos: st.findIndex(t => t && t.id === (p.club && p.club.id)) + 1, n: st.length, pts: (st.find(t => t && t.id === (p.club && p.club.id)) || {}).pts, gol: p.goals, ass: p.assists, pres: p.matches, golTot: p.totalGoals, ctr: p.contract ? [p.contract.wage, p.contract.expiresAtSeason] : null,/* [giro 2003] il contratto a ogni passo */
    inj: p.injured ? (p.injuryType || 'si') + ' ' + (p.injuryWeeks || 0) : null, eta: p.age, club: p.club && p.club.n, lega: p.club && p.club.lg, naz: p.nation, /* [giro 1666] la Nazionale */ caps: p.nationalCaps, em: p.euroMondiale && { t: p.euroMondiale.type, ph: p.euroMondiale.phase, qi: p.euroMondiale.qualMatchIdx, qp: p.euroMondiale.qualPts, gi: p.euroMondiale.groupMatchIdx, gp: p.euroMondiale.groupPts, ko: p.euroMondiale.koPhase, el: p.euroMondiale.eliminated, ch: p.euroMondiale.champion, done: p.euroMondiale.done, act: p.euroMondiale.active }, nc: p.nationsCupQueue && { i: p.nationsCupQueue.matchIdx, pts: p.nationsCupQueue.pts, done: p.nationsCupQueue.done, n: (p.nationsCupQueue.opponents || []).length }, trof: (p.trophies || p.honours || []).length,
    eco: { fit: p.fitnessCoachRel, vice: p.assistantCoachRel, ovr: p.ovr, pr: p.club && p.club.p, wage: p.contract && p.contract.wage, scad: p.contract && p.contract.expiresAtSeason, val: p.value, bank: p.bankBalance, patr: (typeof patrimonioNetto24 === 'function' ? patrimonioNetto24(p) : null), sp: (p.sponsors || []).reduce((a, x) => a + ((x && x.weekly) || 0), 0), nsp: (p.sponsors || []).length, staff: (typeof staffCostTot24 === 'function' ? staffCostTot24(p) : null), beni: (p.beni24 || []).length, agente: !!p.hasAgent, svinc: !!p.contractExpired } };/* [giro 1517] economia */
  return { fatti, s: p.season, w: p.week, mor: p.morale, form: p.form, trust: p.coachTrust, role: p.squadRole, log0: (p.log || [])[0] || '', nmh: (p.matchHistory || []).length,
    m: m && { won: m.won, drew: m.drew, g: m.goals, r: m.rating, sq: !!m.squalificato, inj: !!m.injured }, scr: window.__CPM_CAREER.screen() }; });
for (let i = 0; i < 140 * STAG && stag < STAG; i++) {
  if (TRASF && stag + 1 === TRASF && (await page.evaluate(() => window.__CPM_CAREER.snapshot().week)) === +(process.env.TRASF_W || 5) /* [giro 1825] TRASF_W */ && !globalThis.__fatto1480) { globalThis.__fatto1480 = 1;
    const tr = await page.evaluate((LT) => { const [LEGA, TIPO] = LT.split('|'); const C = window.__CPM_CAREER; const p = C.snapshot(); const c = CLUBS.filter(x => x.lg === LEGA).sort((a, b) => b.p - a.p)[2]; if (!c) return null;
      const o = generateTransferOffer(p) || {}; Object.assign(o, { club: c, type: 'trasferimento definitivo', minutaggio: 70, moralBonus: 5, growthBonus: 5, prestigeRatio: 1, wage: 30000, duration: 3 });
      /* [giro 1923] TIPO = prestito | prestito con opzione | prestito con obbligo: il prestito accettato davvero (rientro o riscatto) */
      if (TIPO) { Object.assign(o, { type: TIPO, duration: 1 }); if (TIPO !== 'prestito') Object.assign(o, { buyClause: 2500000, minMatches: TIPO === 'prestito con obbligo' ? 10 : null }); }
      C.setOffer(o); return c.n + ' (' + c.lg + ')'; }, [LEGA_DEST, process.env.TIPO || ''].join('|'));
    await sleep(1200); if (tr) { /* [giro 1966] il tasto ACCETTA della scheda: l'aggancio acceptOffer legge l'offerta del render in cui si e'
      registrato e a stagione in corso (sett. 20-22) la trovava vuota, cosi' il trasferimento di gennaio non partiva mai (misurato: club
      invariato in 2 carriere su 2, nessuna memoria ex_club). Se il tasto non c'e', l'aggancio come prima. */
      const via = await page.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) { b.click(); return 'tasto'; } window.__CPM_CAREER.acceptOffer && window.__CPM_CAREER.acceptOffer(); return 'aggancio'; });
      await sleep(1500); const dopo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return p.club && p.club.n; }); out.write(JSON.stringify({ k: 'trasf-firma', via, club: dopo }) + '\n'); }
    out.write(JSON.stringify({ k: 'trasf', s: stag + 1, verso: tr }) + '\n'); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
  /* [giro 1481] INFORT="s:w:settimane": infortunio grave provocato a quella settimana (racconti durante e dopo l'infortunio lungo) */
  if (process.env.INFORT && !infDone) { const [is, iw, iN] = process.env.INFORT.split(':').map(Number); const cur = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return [p.season || 1, p.week || 1]; });
    if (cur[0] === is && cur[1] >= iw) { infDone = true; await page.evaluate((n) => window.__CPM_CAREER.patch({ injured: true, injuryWeeks: n, originalInjuryWeeks: n, injuryType: 'distorsione', injurySeverity: 'grave', returnPenaltyWeeks: 0, justRecovered: false }), iN);
      out.write(JSON.stringify({ k: 'infort', s: is, w: cur[1], n: iN }) + '\n'); await sleep(300); } }
  const a = await snap();
  if (i === 0 && process.env.PATCH) { await page.evaluate((o) => window.__CPM_CAREER.patch(o), JSON.parse(process.env.PATCH)); await sleep(600); }/* [giro 1514] stato iniziale (es. Mondiale gia' qualificato) */
  const r = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(220);
  /* [giro 1514] dai 34 anni l'apertura chiede «e' l'ultima stagione?» e il banco (resolveOpening) non la chiude: la risponde il giocatore.
     ADDIO = eta' a cui annuncia il ritiro (prima: «Non ancora»). */
  if (r === 'opening-resolved') await page.evaluate((ea) => { const p = window.__CPM_CAREER.snapshot(); const sn = p.season || 1;
    if ((p.proStatus || 'u18') !== 'pro' || (p.age || 17) < 34 || p.retireAnnounced || (p.retireAskedSeason || 0) >= sn || p.retired) return;
    window.__CPM_CAREER.patch((p.age || 0) >= ea ? { retireAnnounced: sn, retireAskedSeason: sn } : { retireAskedSeason: sn }); }, +(process.env.ADDIO || 36));
  const b = await snap();
  /* [giro 1514e] fine Primavera: il giocatore firma l'offerta selezionata (la consigliata, Invio), come chi gioca */
  if (b && b.scr === 'proTransition') { await page.keyboard.press('Enter'); await sleep(1500); }
  /* [giro 1601] dopo la firma resta la pagina «Primo contratto professionistico»: senza il suo tasto la prima stagione da pro
     scorre sotto quella pagina e non si legge niente (squadRole fermo a «primavera», nessuna presentazione) */
  /* [giro 1601] la presentazione al club nuovo il gioco la fa prima della prima partita (anche con «Simula», simula522 src/18); il banco
     simula senza passare di li', e la presentazione restava in sospeso per tutta la stagione. Qui la si chiude come dopo la sala stampa. */
  await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const cid = p.club && p.club.id;
    if ((p.proStatus || 'u18') === 'pro' && cid && p.presentedClub !== cid && window.__CPM_CAREER.screen() === 'dashboard') window.__CPM_CAREER.patch({ presentedClub: cid }); });
  try { const ini = page.getByRole('button', { name: /inizia la tua storia/i }).first(); if (await ini.isVisible({ timeout: 300 })) { await ini.click(); await sleep(1500); } } catch (e) {}
  const tb = await page.evaluate(() => document.body.innerText.split('\n').map(x => x.trim()).filter(x => x.length >= 25));
  /* Il giocatore risponde: finche' c'e' una finestra aperta clicca il suo primo pulsante (non «Chiudi»), come farebbe chi gioca.
     Senza questo le card che si chiudono solo col loro pulsante (spogliatoio, esonero, saghe) tornano ogni settimana: falsa ripetizione. */
  const clic = [];
  /* [giro 1603] la festa del titolo (titleCeleb, a tutto schermo, senza role=dialog) la chiude chi gioca con «Festeggia»: lasciata aperta
     teneva in fila il procuratore e la settimana per due stagioni intere */
  try { const fe = await page.evaluate(() => { const b = document.querySelector('[data-cpm="festeggia251"]'); if (!b) return null; b.click(); return 'festa'; }); if (fe) { clic.push(fe); await sleep(400); } } catch (e) {}
  for (let g = 0; g < 10; g++) {
    const t = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop(); if (!dl) return null;
      const bt = [...dl.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !/^(chiudi|×|✕)$/i.test((b.getAttribute('aria-label') || b.innerText || '').trim()));
      /* [giro 1601] una finestra che ha solo «Chiudi» (il confronto col procuratore, dopo la risposta) la chiude chi gioca: lasciata aperta
         copriva tutte le settimane seguenti e la prima stagione da pro passava senza un solo evento della settimana */
      if (!bt.length) { const cx = [...dl.querySelectorAll('button')].find(b => vis(b) && !b.disabled && /^(chiudi|×|✕)$/i.test((b.getAttribute('aria-label') || b.innerText || '').trim()));
        if (cx) { cx.click(); return 'chiudi'; } return null; }
      const b = window.__SCELTA2099 ? bt[(window.__SC2099 = (window.__SC2099 || 0) + 7) % bt.length] : bt[0]; const tx = (b.innerText || '').trim().slice(0, 60); b.click(); return tx || '?'; });
    if (!t) break; clic.push(t); await sleep(250);
  }
  /* [giro 1480] il giocatore risponde anche alle scelte «Da decidere» della Home (scelte199: shooting, capitoli d'eta', saghe…): senza,
     restano in sospeso e ricompaiono ogni settimana (falsa ripetizione, come le finestre del giro 1397) */
  for (let g = 0; g < 10; g++) {
    const t = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const sc = document.querySelector('section[data-cpm="scelte199"]'); if (!sc) return null;
      const chiusi = [...sc.querySelectorAll('button[aria-expanded="false"]')].filter(vis);
      if (chiusi.length) { chiusi.forEach(h => { try { h.click(); } catch (_e) {} }); return '(apro)'; }
      const bt = [...sc.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !b.hasAttribute('aria-expanded') && !/^(scegli|chiudi)/i.test((b.innerText || '').trim()) && !/^dec1253/.test(b.getAttribute('data-cpm') || ''));
      if (!bt.length) return null; const b = window.__SCELTA2099 ? bt[(window.__SC2099 = (window.__SC2099 || 0) + 7) % bt.length] : bt[0]; const tx = (b.innerText || '').trim().slice(0, 60); b.click(); return tx || '?'; });
    if (!t) break; if (t !== '(apro)') clic.push('scelta: ' + t); await sleep(250);
  }
  /* [giro 1514] l'intervista (finestra con «Scegli il tono della risposta») la risponde il giocatore: senza, resta aperta per settimane (falsa ripetizione) */
  for (let g = 0; g < 7; g++) { const t = await page.evaluate(() => { if (!/Scegli il tono della risposta|Domani in edicola/i.test(document.body.innerText)) return null;
      const bt = [...document.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !b.disabled; });
      const a = bt.find(b => /^«/.test((b.innerText || '').trim())) || bt.find(b => /\n«/.test(b.innerText || '')) /* [giro 1602] la risposta ora ha il tono sopra («🤝 DIPLOMATICO» a capo «…»): senza, l'intervista restava aperta e la fila (procuratore, settimana) aspettava per tutta la stagione */ || bt.find(b => /^(continua|chiudi|fatto|ok|torna)/i.test((b.innerText || '').trim()));
      if (!a) return null; const tx = (a.innerText || '').trim().slice(0, 60); a.click(); return tx; });
    if (!t) { if (g >= 1 && g < 5) { await sleep(500); continue; } break; } clic.push('intervista: ' + t); await sleep(400); }/* [giro 1602] fra risposta e «Domani in edicola» c'e' la transizione: un'attesa, non un'uscita */
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(60);
  const c = await snap();
  const th = await page.evaluate(() => document.body.innerText.split('\n').map(x => x.trim()).filter(x => x.length >= 25));
  /* [giro 2427] PROFILO=1: ogni passo anche il testo del Profilo (seguaci, post) e della pagina Club (notizie), poi di nuovo la Home */
  /* [giro 2489] NOTIZIE=1: ogni passo le notizie della settimana del riquadro Notizie (generateLeagueNews, chiuso a fisarmonica: non e' nel testo a schermo) */
  let nw = null; if (process.env.NOTIZIE) { try { nw = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return (typeof generateLeagueNews === 'function' && (p.proStatus || 'u18') === 'pro') ? generateLeagueNews(p).map(n => (n.e || '') + ' ' + n.txt) : []; }); } catch (e) {} }
  let tp = null; if (process.env.PROFILO) { tp = {}; for (const tab of ['profile', 'club']) { try { await page.evaluate((t) => window.__CPM_CAREER.goTab(t), tab); await sleep(500); tp[tab] = await page.evaluate(() => document.body.innerText.split('\n').map(x => x.trim()).filter(x => x.length >= 25)); } catch (e) {} } try { await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(300); } catch (e) {} }
  const ml = await page.evaluate(() => { const x = (window.__MLOG || []).slice(); if (window.__MLOG) window.__MLOG.length = 0; return x; });
  const lg = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const t = x => typeof x === 'string' ? x : (x && (x.t || x.txt || x.text || x.title)) || JSON.stringify(x); return { log: (p.log || []).slice(0, 15).map(t), diary: (p.diary || []).slice(-8).map(t), inbox: (p.inbox || p.messages || []).slice(-8).map(t) }; });
  /* [giro 1602] cosa tiene ferma la settimana: la fila delle finestre (testimone del giro 1130) e il confronto col procuratore */
  const fila = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const f = window.__CPM_FILA1130 || {};
    return { aperte: Object.keys(f).filter(k => f[k] === true).concat(f.ivCtx ? ["iv:" + f.ivCtx] : [], f.salta163 ? ["salta:" + f.salta163] : []), ci: p.agentCheckin || null, agente: !!p.hasAgent, wl: !!p.weekLived, scr: window.__CPM_CAREER.screen() }; });
  const toast = await page.evaluate(() => { const t = window.__CPM_TOAST1667 || []; window.__CPM_TOAST1667 = []; return t; }).catch(() => []);/* [giro 1667] avvisi andati a schermo, con la settimana in cui sono nati */
  out.write(JSON.stringify({ r, a, b, c, ml, tb, th, clic, lg, fila, toast, tp, nw }) + '\n');
  /* [giro 1602] STOP="s:w": alla settimana chiesta foto e fine (per guardare la finestra che blocca) */
  if (process.env.STOP && c && `${c.fatti ? '' : ''}` === '' && await page.evaluate((st) => { const p = window.__CPM_CAREER.snapshot(); return `${p.season || 1}:${p.week || 1}` === st; }, process.env.STOP)) {
    await page.screenshot({ path: (process.env.OUT || '/tmp/x') + '.png' }); fs.writeFileSync((process.env.OUT || '/tmp/x') + '.save.json', JSON.stringify(await page.evaluate(() => window.__CPM_CAREER.snapshot()))); fs.writeFileSync((process.env.OUT || '/tmp/x') + '.txt', await page.evaluate(() => JSON.stringify({ iv: !!document.querySelector('[data-cpm="intervista231"]'), blk: window.__CPM_IVBLK231, fila: window.__CPM_FILA1130 }) + '\n' + document.body.innerText)); break; }
  if (r === 'seasonEnd') { const F = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const t = x => typeof x === 'string' ? x : (x && (x.t || x.txt || x.text || x.title || x.msg)) || JSON.stringify(x);
      return { diary: (p.diary || []).map(t), social: JSON.stringify(p.social || p.posts || null).slice(0, 8000), news: JSON.stringify(p.news || p.newsFeed || p.worldMemory || null).slice(0, 6000), history: (p.history || []).slice(-3), awards: p.awards || p.seasonAwards || null, schermo: document.body.innerText.slice(0, 5000) }; });
    out.write(JSON.stringify({ k: 'fine', s: stag + 1, F }) + '\n');
    stag++; if (stag >= STAG) break; await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(1200); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
  if (String(r).startsWith('error')) { console.log('ERR', r); break; }
}
if (process.env.SAVE_END) fs.writeFileSync(process.env.SAVE_END, JSON.stringify(await page.evaluate(() => window.__CPM_CAREER.snapshot())));/* [giro 1916] SAVE_END: la carriera a fine corsa */
if (process.env.TOUT) { const T = await page.evaluate(() => window.__T1426S || null); fs.writeFileSync(process.env.TOUT, JSON.stringify(T)); }/* [giro 1426] testi composti registrati (pagina di lib/testi-1426.mjs) */
out.end(); console.log('errori', errors.length ? errors.join('|') : 0); await browser.close(); srv.close();
