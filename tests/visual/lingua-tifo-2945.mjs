#!/usr/bin/env node
/* [giro 2945 · PO-3172 «Occhio che alcune coreografie durante la partita sono sempre in italiano»] GUARDIANO: OGNI TIFOSERIA SCRIVE NELLA SUA LINGUA.
   A) regola, senza partita: per tutti i club e tutte le nazionali, in casa e in trasferta, motto del bandierone, striscioni, telo e nome sono
      nella lingua del Paese; la curva ospite non dice mai «casa nostra»; ogni scritta sta nei 26 caratteri; le frasi delle scene esistono in ogni lingua;
   B) partite vere al banco (club e nazionali scelte con __CPM_SQ2945F): si leggono le scritte costruite davvero nello stadio e nessuna e' italiana.
   C) nomi (giro 2946): la parola della curva e' la citta' o il soprannome per intero, mai la regione che due club dividono; sciarpa mai con l'abbreviazione puntata.
   D) leggibile (giro 2947): sigla e motto del bandierone staccano almeno 3,3 a 1 dalla tela per ogni club.
   CPM_ROSSO=1 gira con __CPM_NO_G2945, __CPM_NO_G2946, __CPM_NO_G2947 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], srv = await startServer(), b = await launchBrowser(), errs = [];
const PAESI = { '🇮🇹': 'it', '🏴': 'en', '🇪🇸': 'es', '🇩🇪': 'de', '🇫🇷': 'fr', '🇵🇹': 'pt', '🇳🇱': 'nl', '🇧🇪': 'nl', '🇹🇷': 'tr' };
const GARE = [['bay', 'gal', 'derby'], ['club', 'psg', 'big'], ['Croazia', 'Polonia', 'nazionale'], ['Francia', 'Marocco', 'finale'], ['Germania', 'Spagna', 'finale'], ['juve', 'liv', 'derby']];
async function gara([casa, osp, tipo], conRegola) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await p.addInitScript(o => { if (o.r) window.__CPM_NO_G2945 = window.__CPM_NO_G2946 = window.__CPM_NO_G2947 = 1; window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_TIPO206 = o.tipo;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.7, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 21000, seed: 7, meteo23: '' };
    const t = setInterval(() => { try { const q = o.sq.map(i => CLUBS.find(c => c.id === i) || Object.entries(NAT_CLUB_DATA).map(([n, d]) => ({ ...d, n })).find(d => d.n === i)); if (q[0] && q[1]) { window.__CPM_SQ2945F = q; clearInterval(t); } } catch (e) {} }, 30); }, { r: ROSSO, tipo, sq: [casa, osp] });
  await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Lingua2945' });
  if (conRegola) {
    const A = await p.evaluate(PAESI => { const G = [], v = f => { try { return f(); } catch (e) { return 'ERR ' + e.message; } }; let n = 0;
      const IT = new Set([...MOTTI1736, 'ULTRAS', 'FEDELI', 'ORGOGLIO', 'CUORE', 'LA NOSTRA CASA']);
      for (const c of CLUBS) { const l = PAESI[Object.keys(PAESI).find(k => String(c.nat).startsWith(k))]; if (!l) { G.push(`${c.n}: bandiera ${c.nat} senza lingua attesa`); continue; }
        if (linguaTifo2945(c.nat) !== l) G.push(`${c.n}: lingua ${linguaTifo2945(c.nat)}, attesa ${l}`);
        for (let k = 0; k < 12; k++) for (const casa of [true, false]) { n++; const m = v(() => motto2945(c.nat, c.n, k, casa)), L = TIFO2945[l].m; if (!L.includes(m)) G.push(`${c.n} ${casa ? 'casa' : 'ospiti'}: «${m}» non e' in ${l}`); if (!casa && m === L[0]) G.push(`${c.n} ospiti: «${m}» e' una frase di casa`); } }
      const pub = new Set();
      for (const c of CLUBS) { const k = contrasto2947(c.c, scritta2947(c.c, c.c2)); if (!(k >= 3.3)) G.push(`${c.n}: motto illeggibile sul bandierone, contrasto ${k.toFixed(1)}`); }
      const tk = {}; for (const c of CLUBS) { const t = ultrasToken458(c.n), q = nomeCurva2946(c.n, 16); (tk[t] = tk[t] || []).push(c.n); if (!q || /\./.test(q) || q.length > 16) G.push(`${c.n}: sulla sciarpa «${q}»`); if (!t || t.length < 3) G.push(`${c.n}: parola «${t}»`); }
      for (const [t, l] of Object.entries(tk)) if (l.length > 1 && !l.every(x => x.replace(/^(FC|CF|AC|AT|SC) /, '').toUpperCase().startsWith(t))) G.push(`«${t}» in curva per club di citta' diverse: ${l.join(', ')}`);
      for (const [n, a] of [['FC San Sebastián', 'SAN SEBASTIÁN'], ['FC Rennes Bretagna', 'RENNES'], ['FC Brest Bretagna', 'BREST'], ['FC Paris Île-de-France', 'PARIS'], ['FC Monte Carlo', 'MONTE CARLO']]) if (ultrasToken458(n) !== a) G.push(`${n}: in curva «${ultrasToken458(n)}», atteso «${a}»`);
      for (const [nm, d] of Object.entries(NAT_CLUB_DATA)) { const z = nazTifo2945(nm); if (!z) { G.push(`${nm}: nazionale senza nome nella sua lingua`); continue; } const nat = linguaTifo2945(d.nat); if (nat !== z[1] && nm !== 'Belgio') G.push(`${nm}: bandiera ${nat}, tabella ${z[1]}`);
        const S = []; for (let s = 0; s < 6; s++) S.push(strisciaNaz2945(nm, 7, s)); for (let k = 0; k < 8; k++) S.push(motto2945(d.nat, nm, k, true), motto2945(d.nat, nm, k, false)); n += S.length;
        for (const t of S) { if (!t || t.length > 26 || /[{}]/.test(t)) G.push(`${nm}: scritta «${t}»`); if (nm !== 'Italia' && IT.has(t)) G.push(`${nm}: «${t}» in italiano`); if (z[0] !== nm.toUpperCase() && String(t).includes(nm.toUpperCase())) G.push(`${nm}: nome italiano in «${t}»`); }
        if (new Set(S.slice(0, 4)).size < 4) G.push(`${nm}: striscioni di tribuna ripetuti`); pub.add(z[1]); }
      const K = Object.keys(TIFO2945.it); for (const [l, o] of Object.entries(TIFO2945)) { for (const k of K) { if (!o[k] || String(o[k]).length < 2) G.push(`frase ${k} manca in ${l}`); else if ((String(TIFO2945.it[k]).match(/\{X\}/g) || []).length !== (String(o[k]).match(/\{X\}/g) || []).length) G.push(`frase ${k} in ${l}: segnaposto diverso`); } if (o.m.some(t => t.length > 26)) G.push(`motto troppo lungo in ${l}`); }
      const cz = Object.entries(PAESI).map(([f, l]) => [l, frase2945('forza', f, 'X'), frase2945('voi', f)]); for (const q of cz) if (q[0] !== 'it' && (/FORZA/.test(q[1]) || /NOI/.test(q[2]))) G.push(`scene ${q[0]}: «${q[1]}» «${q[2]}»`);
      if (chantPoolFor('home', false, null, 'Liga Belga') === CROWD_CHANTS.home) G.push('cori del campionato belga in italiano'); if (nomeTifo2945('Germania') !== 'DEUTSCHLAND') G.push('nei cori la nazionale ha il nome italiano');
      return { n, lingue: [...pub].sort().join(' '), club: CLUBS.length, naz: Object.keys(NAT_CLUB_DATA).length, G }; }, PAESI);
    console.log('regola', A.n, 'scritte ·', A.club, 'club ·', A.naz, 'nazionali ·', A.lingue); guai.push(...A.G.slice(0, 8)); if (A.G.length > 8) guai.push(`... e altre ${A.G.length - 8}`); if (A.n < 6000) guai.push('regola non giudicata');
  }
  await p.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await p.waitForFunction(() => window.__CPM_TIFO && window.__CPM_TIFO2945 && window.__CPM_SCRITTE458, null, { timeout: 90000 }); await sleep(800);
  const B = await p.evaluate(sq => { const T = window.__CPM_TIFO2945.map(q => q.slice()), S = [...new Set(window.__CPM_SCRITTE458)], IT = new Set([...MOTTI1736, 'FEDELI', 'ORGOGLIO', 'CUORE', 'LA NOSTRA CASA']), out = [];
    const q = window.__CPM_SQ2945F, ita = c => /🇮🇹/.test(c.nat); for (const [k, t] of T) { const c = /Ospiti/.test(k) ? q[1] : q[0]; if (!ita(c) && IT.has(t)) out.push(`${k}: «${t}»`); if (NAT_CLUB_DATA[c.n] && nazTifo2945(c.n)?.[0] !== c.n.toUpperCase() && t.toUpperCase().split(/[| ]/).includes(c.n.toUpperCase())) out.push(`${k}: nome italiano «${t}»`); if (k === 'copriOspiti' && Object.values(TIFO2945).some(o => o.m[0] === t)) out.push(`ospiti: «${t}»`); }
    const pi = q.filter(c => !ita(c)).map(c => ULTRAS_POOLS458.it.map(t => t.replace(/^[PFMNC]\|/, '').replace(/\{T\}/g, ultrasToken458(c.n)).replace(/\{Y\}/g, String(clubFoundedYear(c.id))).replace(/\{C\}/g, ultrasToken458(c.n)[0]))).flat(); const es = new Set(['SEMPRE ' + ultrasToken458(q[0].n), 'SEMPRE ' + ultrasToken458(q[1].n)]);
    if (!q.some(ita)) for (const t of S) if (pi.includes(t) && !es.has(t)) out.push(`striscione «${t}»`); return { T, S, out }; }, [casa, osp]);
  console.log(casa, '-', osp, '·', B.T.map(q => q.join('=')).join(' · '), '·', B.S.join(' / ')); if (/Croazia|Francia|Germania/.test(casa) && B.S.some(t => /STADIO NAZIONALE|CROAZIA|FRANCIA|GERMANIA/.test(t))) guai.push(`${casa}: insegna dello stadio in italiano`); if (/Francia|Germania/.test(casa) && B.T.some(q => /^coreo/.test(q[0]) && /\d{4}/.test(q[1]))) guai.push(`${casa}: anno di fondazione su una nazionale`); if (B.T.length < 3) guai.push(`${casa}-${osp}: scritte non trovate`); for (const x of B.out) guai.push(`${casa}-${osp} ${x}`);
  await ctx.close();
}
try { for (let i = 0; i < GARE.length; i += 3) await Promise.all(GARE.slice(i, i + 3).map((g, j) => gara(g, i + j === 0))); } catch (e) { guai.push('non giudicato: ' + String(e.message).slice(0, 200)); }
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | '));
await b.close(); srv.close(); if (guai.length) { console.log((ROSSO ? 'braccio rosso ' : '') + 'ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
