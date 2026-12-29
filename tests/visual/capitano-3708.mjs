#!/usr/bin/env node
/* [giro 3708 · PO-3935, Antonio 29/12 «la postura del numero 8 e' sbagliata, sembra triste»] Guardiano: nello spogliatoio prima della
   partita (variante «capitano», Nazionale) il capitano in piedi, PRIMA del suo discorso, tiene la testa all'altezza degli occhi
   (testimone __CPM_G854.sguardo891.pre3708, gradi sotto l'orizzonte), e al discorso guarda ancora tre compagni. Rosso __CPM_NO_G3708:
   la testa di idle, 29-35 gradi in giu'. Corpi accesi. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage(); await installCdnRoutes(page);
  try {
    await page.addInitScript(no => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_SCENA_pre = 'capitano'; if (no) window.__CPM_NO_G3708 = 1; }, rosso);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => typeof window.__CPM_APRI854 === 'function', null, { timeout: 90000 });
    await page.evaluate(() => { const c = NAT_CLUB_DATA.Italia; const R = generateTeamRoster(c, 3, true).slice(0, 10).map((x, i) => ({ name: x.name, num: i === 7 ? 8 : i + 1 }));
      window.__CPM_APRI854({ club: c, avatarId: 2, heroNum: 10, heroName: 'Antonio Collaudini', compagni: R, mister: { name: 'Mister Valli', style: 'Pressing' }, tipo: 'nazionale', cap854: R[7].name }); });
    await page.waitForFunction(() => window.__CPM_G854 && window.__CPM_G854.pronta, null, { timeout: 150000 });
    /* prima del discorso: il capitano non lo misura il testimone 891 nel rosso, quindi si legge la testa dal corpo */
    let pre = null, disc = null;
    for (let i = 0; i < 60; i++) {
      const g = await page.evaluate(() => { const G = window.__CPM_G854; const W = G.sguardo891 || {}; return { s: G.tScena || 0, cap: !!G.capOra, pre: W.pre3708 || null, giu0: W.giu0, giu: W.giu, g: (W.guardati || []).length, fine: !!G.fine }; });
      if (!g.cap && g.s > 2 && g.s < 6) pre = g; if (g.cap) disc = g; if (g.fine || (disc && !g.cap)) break; await sleep(500);
    }
    const p = pre && pre.pre ? pre.pre[1] : null;
    const ok = p != null && p <= 12 && !!disc && disc.g >= 3;
    return { ok, testo: `prima del discorso ${p == null ? 'testa non rialzata (idle)' : p.toFixed(1) + '°'} · discorso giu ${disc ? disc.giu : '-'}° compagni ${disc ? disc.g : 0}` };
  } catch (e) { return { ok: false, testo: e.message.slice(0, 200) }; } finally { await ctx.close(); }
}
const v = await braccio(false), r = await braccio(true);
await browser.close(); srv.close();
console.log(`verde ${v.ok ? 'VERDE' : 'ROSSO'} ${v.testo}`);
console.log(`rosso ${r.ok ? 'VERDE' : 'ROSSO'} ${r.testo}`);
const bene = v.ok && !r.ok;
console.log(bene ? '✓ capitano-3708' : '✗ capitano-3708'); process.exit(bene ? 0 : 1);
