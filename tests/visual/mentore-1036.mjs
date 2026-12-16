#!/usr/bin/env node
/* [giro 1036 · PO-1232 «Il mentore giovane e panchinaro??»] GUARDIANO mentore-1036.
   Nello spogliatoio (Club) i ruoli si scelgono dalla ROSA: il Mentore e' un titolare (slot 1-10) col maggior numero di anni nel club
   (anniClub871: la rosa non porta l'eta' del singolo), il Capitano un altro titolare, il Rivale interno uno della panchina (non U21,
   non portiere). Gioco vero (?cpmtest=1), funzioni vere: generateTeammates su CLUBS x 8 stagioni + syncTeammateNames su un salvataggio
   vecchio (mentore = U21 in panchina) che deve ricevere un titolare. Rosso __CPM_NO_G1036 (o CPM_PROVA_ROSSO=1): sorteggio di prima, il
   controllo DEVE fallire. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node mentore-1036.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const rosso = process.env.CPM_PROVA_ROSSO === '1' || process.env.__CPM_NO_G1036 === '1';
async function misura(rossoFlag) {
  const srv = await startServer(); const port = srv.address().port;
  const br = await launchBrowser();
  try {
    const page = await br.newPage({ viewport: { width: 412, height: 915 } });
    await installCdnRoutes(page);
    const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
    await page.addInitScript(f => { window.__CPM_GLB = false; if (f) window.__CPM_NO_G1036 = 1; }, rossoFlag);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => typeof generateTeammates === 'function' && typeof generateTeamRoster === 'function', null, { timeout: 60000 });
    await sleep(500);
    const r = await page.evaluate(() => {
      const out = { n: 0, mentoreFuoriTitolari: 0, mentoreNonPiuAnziano: 0, mentoreU21: 0, capFuori: 0, rivaleU21Gk: 0, doppi: 0, vecchio: null };
      const clubs = (typeof CLUBS !== 'undefined' ? CLUBS : []).filter(c => c && c.id).slice(0, 60);
      for (const club of clubs) for (let s = 1; s <= 8; s++) {
        const pl = { club, season: s, isCaptain: false };
        const ros = generateTeamRoster(club, s); const tm = generateTeammates(pl);
        const idx = n => ros.findIndex(x => x && x.name === n);
        const nomi = tm.map(t => t.name); if (new Set(nomi).size !== nomi.length) out.doppi++;
        for (const t of tm) {
          const i = idx(t.name); out.n++;
          if (t.archetype === 'mentore') {
            if (i < 1 || i > 10) out.mentoreFuoriTitolari++;
            if (i === ros.length - 1 || /under/i.test((ros[i] || {}).role || '')) out.mentoreU21++;
            let mx = 0; for (let k = 1; k <= 10; k++) if (!/portiere/i.test(ros[k].role)) mx = Math.max(mx, anniClub871(club, s, k));
            if (i >= 1 && anniClub871(club, s, i) < mx) out.mentoreNonPiuAnziano++;
          }
          if (t.archetype === 'capitano' && (i < 1 || i > 10)) out.capFuori++;
          if (t.archetype === 'conflittuale' && (i < 11 || /under|portiere/i.test((ros[i] || {}).role || ''))) out.rivaleU21Gk++;
        }
      }
      /* salvataggio vecchio: mentore = lo slot U21 della rosa */
      const club = clubs[0], ros = generateTeamRoster(club, 3);
      const u21 = ros[ros.length - 1].name;
      const pv = { club, season: 3, proStatus: 'pro', teammates: [{ name: u21, archetype: 'mentore', bond: 60 }, { name: ros[5].name, archetype: 'amico', bond: 40 }] };
      const sy = syncTeammateNames(pv); const m = sy.find(t => t.archetype === 'mentore');
      const im = ros.findIndex(x => x.name === m.name);
      out.vecchio = { prima: u21, dopo: m.name, slot: im, bond: m.bond };
      return out;
    });
    r.errori = errors.length;
    return r;
  } finally { await br.close(); srv.close(); }
}
const r = await misura(rosso);
const v = r.vecchio;
const ok = r.n > 300 && r.mentoreFuoriTitolari === 0 && r.mentoreU21 === 0 && r.mentoreNonPiuAnziano === 0 && r.capFuori === 0 && r.rivaleU21Gk === 0 && r.doppi === 0
  && v && v.slot >= 1 && v.slot <= 10 && v.bond === 60 && r.errori === 0;
console.log(`mentore-1036 ${rosso ? '[ROSSO]' : '[verde]'}: compagni=${r.n} mentore-non-titolare=${r.mentoreFuoriTitolari} mentore-U21=${r.mentoreU21} mentore-non-il-piu-anziano=${r.mentoreNonPiuAnziano} capitano-non-titolare=${r.capFuori} rivale-U21/portiere/titolare=${r.rivaleU21Gk} doppioni=${r.doppi} errori=${r.errori}`);
console.log(`  salvataggio vecchio: mentore ${v && v.prima} (U21) -> ${v && v.dopo} (slot ${v && v.slot}, legame ${v && v.bond}) => ${ok ? 'OK' : 'NO'}`);
process.exit(rosso ? (ok ? 1 : 0) : (ok ? 0 : 1));
