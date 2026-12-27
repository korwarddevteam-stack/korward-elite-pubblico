#!/usr/bin/env node
/* [giro 716 — PO-854, decisione PO 07/12 13:13 «Si', aspetta sempre la ripresa»] GUARDIANO «DOPO "CONTINUA" LA SCENA SUCCESSIVA
   ASPETTA SEMPRE CHE IL GIOCO RIPRENDA». Rosso __CPM_NO_G716 (src/15: con una scena pronta al primo battito dopo una scena chiusa, la
   scena aspetta il battito in cui il motore riprende; l'occasione del battito prima si lascia cadere, salvo il rigore).
   Misura: la partita vera parte (minuto >= 3), si forza una scena di indice basso (gi2: lascia libero il posto della scena successiva,
   misura del giro 653), la si risolve e sul tocco di «Continua» si arma il gancio __CPM_APRI653 (giro 653): al primo battito la scena
   successiva trova un fatto, come quando l'occasione del battito prima e' rimasta valida (in partita vera 1 scena su 11, sonda misura-653).
   Per ogni giro: testimone __CPM_R716 (scena pronta prima della ripresa, rinviata o no), testimone __CPM_RIP202 (la ripresa del motore
   dopo la scena) e la fase in cui la ripresa arriva.
     VERDE: almeno 3 scene pronte prima della ripresa: tutte rinviate, e per tutte la ripresa arriva in gioco (nessun hl_intro prima).
     ROSSO: almeno 3 scene pronte: nessuna rinviata, e la scena successiva si apre prima della ripresa.
     Meno del minimo: NON GIUDICATO = rosso.
   Uso: node ripresa-716.mjs · CPM_SOLO=verde|rosso · CPM_GIRI=6 (si ferma appena ha 3 casi) */
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';
const MINP = process.env.CPM_INTERVALLO ? 36 : 3; /* [giro 1045] CPM_INTERVALLO=1: si parte al 44' per provocare le scene a cavallo dell'intervallo */
const SOLO = process.env.CPM_SOLO || '', GIRI = +(process.env.CPM_GIRI || 6), MIN = process.env.CPM_INTERVALLO ? 1 : 3; /* [giro 1045] in ripresa-1045 basta un caso: quello a cavallo dell'intervallo */
async function braccio(b, port, flags, nome) {
  const ctx = await b.newContext({ viewport: { width: 800, height: 450 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  await page.addInitScript((fl) => { window.__CPM_GLB = false; window.__CPM_REC = true; window.__CPM_SCMS681 = 1500; /* [giro 3031] la scheda del mister ferma il cronometro finche' non si sceglie (35 s): qui nessuno sceglie, e la partita restava al 36' per tutti i giri */ (fl || '').split(',').filter(Boolean).forEach(f => { window[f] = 1; }); }, flags);
  await openMatch(page, port, { name: nome, skipLoadAll: true });
  if (MINP > 3) { /* [giro 1045] fino al minuto di partenza la partita si gioca da sola (autoplay come match-full): senza, ferma in hl_* (misurato su Actions: clock a 3-9' dopo 26 minuti) */
    await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 1045, policy: 'seeded', tickMs: 300 }));
    const t0 = Date.now();
    while (Date.now() - t0 < 1500000) { await sleep(500);
      const s = await page.evaluate(() => ({ ph: window.__CPM_PHASE && window.__CPM_PHASE(), ck: ((window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0) | 0) }));
      if (s.ph === 'playing' && s.ck >= MINP) break; if (s.ph === 'ended' || s.ph === 'ceremony') break; }
    await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(1500);
  } else
  await page.waitForFunction((m) => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing' && ((window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0) | 0) >= m, MINP, { timeout: 1200000 }).catch(() => {});
  console.log(`[${nome}] partenza al minuto ${await page.evaluate(() => (window.__CPM_CLOCK ? window.__CPM_CLOCK() : -1))}`);
  const casi = []; let saltati = 0;
  for (let g = 0; g < GIRI && (MINP > 3 || casi.length < MIN); g++) {
    await page.evaluate(() => { window.__CPM_FROZEN = false; window.__CPM_APRI653 = 0; });
    await forceSituation(page, 2, { settle: 900, choose: true }); await sleep(1200);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(0); }); await sleep(3500);
    const r0 = await page.evaluate(() => { window.__CPM_R716 = []; window.__CPM_FORCED_MODE = false; window.__CPM_APRI653 = 1;
      const b = document.querySelector('[data-cpm="continua-hl-v2"]') || document.querySelector('[data-cpm="esito"]'); if (b) b.click(); return (window.__CPM_RIP202 || []).length; });
    const fasi = []; let rip = null, apre = null; const t0 = Date.now();
    while (Date.now() - t0 < 20000) { await sleep(100);
      const s = await page.evaluate(() => ({ ph: window.__CPM_PHASE && window.__CPM_PHASE(), r: (window.__CPM_RIP202 || []).length, m: (window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0) | 0, st: (() => { const L = window.__CPM_EV, A = typeof L === 'function' ? L() : L; return Array.isArray(A) && A.some(e => e && e.causa === 'secondo-tempo'); })() }));
      if (fasi[fasi.length - 1] !== s.ph) fasi.push(s.ph);
      if (rip == null && s.r > r0) rip = { ph: s.ph, m: s.m };
      if (apre == null && /^hl_(intro|move|choose)$/.test(s.ph)) apre = { m: s.m, rip: !!rip, st: s.st }; /* prima di «Continua» la fase e' hl_result: ogni altra fase hl_ e' la scena nuova */
      if (rip && (apre != null || Date.now() - t0 > 6000)) break; if (apre != null && Date.now() - t0 > 8000) break; }
    const R = await page.evaluate(() => window.__CPM_R716 || []);
    const p = R.find(x => !x.ang) || null;
    console.log(`[${nome}]   giro ${g + 1} · fasi ${fasi.join('>')} · scena pronta ${p ? (p.rinv ? 'rinviata' : 'NON rinviata') + ' (' + p.min + "')" : 'no'} · ripresa ${rip ? 'scritta (fase ' + rip.ph + ')' : 'non scritta'} · scena nuova ${apre != null ? 'aperta ' + (apre.rip ? 'dopo la ripresa' : 'PRIMA della ripresa') : 'no'}`);
    /* [giro 1045, PO-1247] UNA SCENA PRONTA A CAVALLO DELL'INTERVALLO (44'-46') E' SCARTATA PULITA: COMPORTAMENTO VOLUTO, NON UNA SCENA PERSA.
       Al 45' il motore riparte col calcio d'inizio del secondo tempo (registro: turn «secondo-tempo»), non con la ripresa che __CPM_RIP202
       scrive dopo una scena: il duplice fischio (7.828/7.842) chiude gia' l'occasione aperta e il cancello non ne arma dal 42' al 46', quindi
       un fatto del primo tempo non puo' aprire una scena sopra l'intervallo (sarebbe «l'occasione prosegue sopra il fischio»). Misurato in
       partite vere (corpi accesi): nessuna scena promessa sparisce, le scene al 44' e al 46' si aprono; il caso c'e' solo quando la sonda ne
       forza una. Il guardiano lo GIUDICA (non lo salta piu'): scena rinviata, mai aperta prima del calcio d'inizio (minuto di apertura >= 46).
       Rosso __CPM_NO_G1045: torna il salto di prima (giro 1040), le scene a cavallo non si contano e si ricade nel «non giudicato». */
    const noG1045 = await page.evaluate(() => !!window.__CPM_NO_G1045);
    if (p && p.min >= 44 && p.min <= 46) {
      if (noG1045) saltati++;
      if (noG1045) console.log(`[${nome}]   ⚪ giro ${g + 1}: scena pronta al ${p.min}' a cavallo dell'intervallo, non giudicata (__CPM_NO_G1045)`);
      else { const pulita = !!p.rinv && (apre == null || apre.m >= 46 || apre.rip); /* [giro 3031] misurato il 27/12 (2 volte su 3): dopo la ripresa scritta al 44' il motore crea un cross suo e la scena si apre al 45', ancora nel primo tempo. E' un'azione regolare, non la scena scartata che torna: conta che la ripresa ci sia stata */
        console.log(`[${nome}]   ${pulita ? '✓' : '✗'} giro ${g + 1}: scena pronta al ${p.min}' a cavallo dell'intervallo, ${p.rinv ? 'scartata' : 'NON scartata'}${apre ? ", scena nuova al " + apre.m + "'" + (apre.st ? ' (secondo tempo gia\' iniziato)' : ' (primo tempo)') : ', nessuna scena nuova'}`);
        casi.push({ rinv: pulita, apreSenzaRip: !pulita, intervallo: true }); } }
    else if (p) casi.push({ rinv: !!p.rinv, apreSenzaRip: apre != null && !apre.rip });
    await page.evaluate(() => { window.__CPM_APRI653 = 0; });
    if (/^hl_/.test(await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()))) { await page.evaluate(() => { window.__CPM_FORCED_MODE = true; }); }
  }
  await ctx.close(); return { casi, errori, saltati };
}
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let esito = 0; const righe = [];
for (const nome of ['verde', 'rosso', 'rosso1045']) { if (SOLO && SOLO !== nome) continue; if (nome === 'rosso1045' && !process.env.CPM_INTERVALLO) continue; /* [giro 1165, PO-1391] il braccio del 1045 ha senso solo partendo al 44' (ripresa-1045): in ripresa-716 non puo' mai provocare una scena a cavallo dell'intervallo e usciva sempre «non giudicato» (rosso del treno) */ const rosso = nome === 'rosso'; const r1045 = nome === 'rosso1045'; const motivi = [];
  const { casi, errori, saltati } = await braccio(b, port, rosso ? '__CPM_NO_G716' : (nome === 'rosso1045' ? '__CPM_NO_G1045' : ''), 'Rip716' + nome);
  console.log(`[${nome}] scene pronte prima della ripresa: ${casi.length} · rinviate ${casi.filter(c => c.rinv).length} · aperte prima della ripresa ${casi.filter(c => c.apreSenzaRip).length}`);
  if (errori.length) motivi.push('errori di pagina: ' + errori[0]);
  if (r1045) { if (casi.some(c => c.intervallo)) motivi.push('col rosso 1045 le scene a cavallo si giudicano lo stesso: l\'interruttore non spegne'); else if (!saltati) motivi.push('non giudicato: nessuna scena a cavallo dell\'intervallo provocata'); }
  else if (casi.length < MIN) motivi.push(`non giudicato: ${casi.length} scene pronte prima della ripresa (servono ${MIN})`);
  else if (!rosso) { const no = casi.filter(c => !c.rinv || c.apreSenzaRip); if (no.length) motivi.push(`${no.length} su ${casi.length} aperte prima della ripresa`); }
  else { if (casi.some(c => c.rinv) || !casi.some(c => c.apreSenzaRip)) motivi.push('col rosso la scena aspetta: l\'interruttore non spegne'); }
  righe.push(motivi.length ? `✗ braccio ${nome}: ${motivi.join(' · ')}` : `✓ braccio ${nome}: ${r1045 ? 'senza il giudizio 1045 le scene a cavallo restano non giudicate' : rosso ? 'senza la riparazione la scena nuova parte prima della ripresa' : 'la scena successiva aspetta sempre la ripresa del gioco'}`);
  if (motivi.length) esito = 1; }
console.log('\n' + righe.join('\n')); console.log(esito ? '\n❌ ripresa-716 ROSSO' : '\n✅ ripresa-716 VERDE (verde + rosso)');
await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); srv.close(); setTimeout(() => process.exit(esito), 200);
