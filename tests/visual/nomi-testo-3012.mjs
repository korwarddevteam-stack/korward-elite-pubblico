#!/usr/bin/env node
/* [bug 31/12, testo-grande-400 rosso sulla 833] GUARDIANO: IL NOME DI SQUADRA SEGUE IL CARATTERE INGRANDITO SENZA «resize».
   NomeSquadraRighe1304 (src/11) sceglie il gradino del nome (intero → abbreviato → sigla) quando si monta o la finestra cambia; il carattere
   del telefono a 130/200% cambia il corpo senza resize e il nome restava tagliato a fine partita («Selezione Granata» 54 px oltre a 200%).
   Il nome si monta in una colonna di 130 px, poi il carattere passa 100 → 200 → 100 → 200% (text-size-adjust, come testo-grande-400).
   VERDE: a 200% nessuna parola esce dal riquadro (scrollWidth <= clientWidth) e a 100% torna il nome intero. ROSSO (CPM_ROSSO=1,
   __CPM_NO_GNOMI3012): a 200% il nome resta tagliato. Uso: npm run nomi-testo-3012 */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(), b = await launchBrowser(); const ko = [];
try {
  const pg = await b.newPage({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }); await installCdnRoutes(pg);
  if (ROSSO) await pg.addInitScript(() => { window.__CPM_NO_GNOMI3012 = 1; });
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction(() => { try { return typeof eval('NomeSquadraRighe1304') === 'function' && !!window.__CPM_NOMI182; } catch (e) { return false; } }, null, { timeout: 90000 });
  for (const [i, pc] of [100, 200, 100, 200].entries()) {
    const r = await pg.evaluate(async (pc) => { let st = document.getElementById('s3012'); if (!st) { st = document.createElement('style'); st.id = 's3012'; document.head.appendChild(st); } st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`;
      let d = document.getElementById('t3012'); if (!d) { d = document.createElement('div'); d.id = 't3012'; d.style.cssText = 'position:fixed;top:0;left:0;width:130px;z-index:99999;background:#fff'; document.body.appendChild(d);
        ReactDOM.createRoot(d).render(React.createElement(eval('NomeSquadraRighe1304'), { team: { n: 'Selezione Granata', a: 'GRA' }, fb: 'x', righe: 2, style: { fontSize: 18, fontWeight: 900, lineHeight: 1.15, textTransform: 'uppercase', letterSpacing: .5 } })); }
      await new Promise(r => setTimeout(r, 800)); const el = d.firstChild, lh = parseFloat(getComputedStyle(el).lineHeight);
      return { pc, txt: el.textContent, fs: getComputedStyle(el).fontSize, oltre: el.scrollWidth - el.clientWidth, righe: Math.round(el.scrollHeight / lh) }; }, pc);
    console.log(`  ${i + 1}. ${pc}% · «${r.txt}» · corpo ${r.fs} · oltre ${r.oltre} px · righe ${r.righe}`);
    if (pc === 200 && (r.oltre > 0 || r.righe > 2)) ko.push(`${pc}% (passo ${i + 1}): «${r.txt}» tagliato di ${r.oltre} px`);
    if (pc === 100 && r.txt !== 'Selezione Granata') ko.push(`100% (passo ${i + 1}): il nome intero non torna («${r.txt}»)`);
  }
} catch (e) { ko.push('errore ' + String(e.message).slice(0, 120)); }
await b.close(); srv.close();
const ok = ROSSO ? ko.some(k => /tagliato/.test(k)) : ko.length === 0;
console.log(`${ok ? '✅' : '❌'} nomi-testo-3012 ${ROSSO ? 'ROSSO' : 'VERDE'}: ${ko.length ? ko.join(' · ') : 'nome sempre dentro il riquadro'}${ROSSO && ok ? ' — il guardiano vede il difetto' : ''}`);
process.exit(ok ? 0 : 1);
