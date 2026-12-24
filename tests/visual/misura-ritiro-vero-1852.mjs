/* [giro 1852] SONDA: il ritiro di una carriera VERA. SAVE = snapshot del giocatore scritto da misura-racconti-1480 (STOP=s:w, file .save.json)
   all'ultima settimana della stagione d'addio; qui si apre lo stesso doRetire del tasto (apriFine302('carriera')) e si scrivono i testi
   delle pagine della cerimonia, da leggere contro i fatti del salvataggio (stampati in testa). Sonda di collaudo, non guardiano. */
import fs from 'fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const P = JSON.parse(fs.readFileSync(process.env.SAVE, 'utf8')); const OUT = process.env.OUT || '/tmp/ritiro1852';
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript((P) => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, P);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(800);
const fatti = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { nome: p.name, eta: p.age, stagioni: (p.history || []).length + 1, club: p.club && p.club.n,
  gol: p.totalGoals, ass: p.totalAssists, pres: p.totalMatches, caps: p.nationalCaps, golNaz: p.nationalGoals, trofei: (p.trophies || []).map(t => `${t.season}:${t.type}:${t.name || t.club || ''}`),
  storia: (p.history || []).map(h => `${h.season} ${h.club} ${h.goals}g ${h.matches}p ${h.league}`), premi: JSON.stringify(p.playerAwards || {}).slice(0, 400), stagione: [p.season, p.goals, p.matches], cap: p.isCaptain, addio: (p.diary || []).filter(d => d.type === 'addio').map(d => d.headline + ' · ' + d.body) }; });
let txt = '#### FATTI\n' + JSON.stringify(fatti, null, 1) + '\n';
await page.evaluate(() => window.__CPM_CAREER.apriFine302('carriera')); await sleep(1800);
for (let i = 0; i < 6; i++) {
  txt += `\n#### PAGINA ${i + 1}\n` + await page.evaluate(() => (document.body.innerText || '').replace(/\n{2,}/g, '\n'));
  await page.screenshot({ path: `${OUT}-p${i + 1}.jpg`, type: 'jpeg', quality: 50, fullPage: true });
  const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /^(Continua|Rivivi la carriera)/.test((x.textContent || '').trim())); if (b) b.click(); return !!b; });
  if (!ok) { const n = await page.evaluate(() => { let n = 0; for (const b of [...document.querySelectorAll('button,[role=button]')]) { if (/›\s*$/.test((b.textContent || '').trim()) && b.getAttribute('aria-expanded') !== 'true') { b.click(); n++; } } return n; }); await sleep(1200);
    txt += `\n#### PAGINA ${i + 1} APERTA (${n} sezioni)\n` + await page.evaluate(() => (document.body.innerText || '').replace(/\n{2,}/g, '\n')); await page.screenshot({ path: `${OUT}-aperta.jpg`, type: 'jpeg', quality: 50, fullPage: true }); }
  if (!ok) break; await sleep(1200);
}
txt += '\n#### ERRORI ' + errs.join(' | ');
fs.writeFileSync(OUT + '.txt', txt); console.log('scritto ' + OUT + '.txt'); await br.close(); srv.close();
