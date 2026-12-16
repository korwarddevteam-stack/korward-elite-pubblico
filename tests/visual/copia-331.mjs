#!/usr/bin/env node
/* [7.999.331 · richiesta di Antonio 15/12] GUARDIANO DEL TASTO «SALVA UNA COPIA» DELLA HOME.
 *   1) il tasto c'e' in Home (412x915) con una carriera salvata e NON c'e' senza carriere;
 *   2) il clic scarica korward-copia-*.json nel formato del backup d'emergenza con lo slot leggibile (nome e stagione);
 *   3) il file si reimporta con «Importa» su una pagina NUOVA (altra origine = stessa cosa del nuovo indirizzo): la carriera torna.
 * Prova del rosso: CPM_ROSSO=1 arma __CPM_NO_G331 → il tasto non si disegna → il guardiano DEVE uscire 1.
 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contaSalvataggi543, attendiSalvataggio543, attendiEvento543 } from './lib/attese-543.mjs';
import fs from 'node:fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const guasti = []; const esiti = [];
const ok = (cond, msg) => { esiti.push((cond ? '✓ ' : '✗ ') + msg); if (!cond) guasti.push(msg); };
const SAVE = { phase: 'career', player: {
  campDone: true, presidentModalSeason: 4, jerseyNumSeason: 4, drawSeen: 4, mercatoSeen: 4, presentSeason: 4,
  tutorialDone: true, weekLived: true, seasonPledge: { season: 4, tone: 'equilibrato' },
  name: 'Riserva Test', nation: 'Italia', avatarId: 0, age: 22, position: 'ATT', foot: 'R', season: 4, week: 6,
  proStatus: 'pro', ovr: 78,
  club: { id: 'mad', n: 'CF Madrid', a: 'CFM', p: 88, c: '#ffffff', c2: '#111111', nat: '🇪🇸', lg: 'Liga Ibérica' },
  stats: { 'velocità': 80, tecnica: 80, fisico: 80, 'mentalità': 80, tiro: 80, passaggio: 80, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 70, fatigue: 10, popularity: 50, value: 20, bankBalance: 1000, goals: 5, assists: 2, matches: 10,
  contract: { duration: 3, wage: 30000, expiresAtSeason: 8 } } };


async function apri(seme) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block', acceptDownloads: true });
  const page = await ctx.newPage();
  await installCdnRoutes(page);
  page.on('pageerror', e => guasti.push('pageerror: ' + String(e.message).slice(0, 120)));
  await page.addInitScript(cfg => {
    window.__CPM_GLB = false;
    if (cfg.rosso) window.__CPM_NO_G331 = 1;
    if (cfg.seme && !sessionStorage.getItem('seme331')) { sessionStorage.setItem('seme331', '1'); localStorage.setItem('cpm-v3', JSON.stringify(cfg.sv)); }
  }, { sv: SAVE, rosso: ROSSO, seme });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 40000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 40000 });
  await sleep(1500);
  return { ctx, page };
}
let file = null;
{ /* 1) + 2) con una carriera */
  const { ctx, page } = await apri(true);
  const tasto = page.locator('[data-cpm="copia-331-tasto"]');
  const c = await tasto.count();
  ok(c === 1, 'con una carriera salvata il tasto «Salva una copia» e\' in Home');
  if (c) {
    const bb = await tasto.boundingBox();
    ok(bb && bb.x >= 0 && bb.x + bb.width <= 412 && bb.height >= 40, `il tasto sta dentro lo schermo a 412 px e si tocca (altezza ${bb && Math.round(bb.height)})`);
    await tasto.scrollIntoViewIfNeeded();
    fs.mkdirSync('out/copia-331', { recursive: true });
    await page.screenshot({ path: 'out/copia-331/home-412.png' });
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 10000 }), tasto.click()]);
    ok(/^korward-copia-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()), 'il file si chiama korward-copia-AAAA-MM-GG.json: ' + dl.suggestedFilename());
    file = '/tmp/copia331.json'; await dl.saveAs(file);
    const d = JSON.parse(fs.readFileSync(file, 'utf8'));
    ok(d._korwardBackup === 1 && d.slots && d.slots['cpm-v3'], 'formato del backup d\'emergenza con lo slot 1');
    let sd = null; try { sd = JSON.parse(d.slots['cpm-v3']); } catch (e) {}
    ok(sd && sd.player && sd.player.name === 'Riserva Test' && sd.player.season === 4, 'lo slot dentro il file e\' leggibile: ' + (sd && sd.player && sd.player.name));
    await sleep(300);
    const t = await page.locator('[data-cpm="copia-331-testo"]').innerText();
    ok(/Copia salvata: 1 carriera/.test(t), 'il giocatore legge l\'esito: ' + t.slice(0, 60));
  }
  await ctx.close();
}
{ /* senza carriere: niente tasto */
  const { ctx, page } = await apri(false);
  ok((await page.locator('[data-cpm="copia-331-tasto"]').count()) === 0, 'senza carriere salvate il tasto non c\'e\'');
  await ctx.close();
}
if (file && fs.existsSync(file)) { /* 3) reimportazione su pagina nuova */
  const { ctx, page } = await apri(false);
  await page.locator('input[type=file][accept=".json"]').setInputFiles(file);
  await attendiEvento543(page, () => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.name === 'Riserva Test'; } catch (e) { return false; } }, { motivo: 'copia-331: carriera importata nello slot 1' });
  const dopo = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.name; } catch (e) { return null; } });
  ok(dopo === 'Riserva Test', 'con «Importa» su una pagina nuova la carriera torna nello slot 1: ' + dopo);
  await ctx.close();
}
await b.close(); srv.close();
console.log(esiti.join('\n'));
if (guasti.length) { console.log(`\n❌ copia-331: ${guasti.length} guasti${ROSSO ? ' (ATTESI: prova del rosso)' : ''}`); process.exit(1); }
console.log('\n✅ copia-331 PASS');
