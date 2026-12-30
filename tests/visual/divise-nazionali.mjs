/* GUARDIANO: le Nazionali vestono i loro colori. Tutte le coppie casa/ospite di NAT_CLUB_DATA: l'ospite porta la sua prima, seconda o terza
   maglia, le due maglie si distinguono, il 3D non la cambia di nuovo, nessun motivo sorteggiato (solo l'Argentina a strisce, con la prima).
   Gli stemmi e le maglie dei club non cambiano. Rosso: CPM_ROSSO=1 (__CPM_NO_G3939) deve far uscire i colori estranei. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(), b = await launchBrowser(), p = await b.newPage(); await installCdnRoutes(p);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await p.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 });
const misura = rosso => p.evaluate(rosso => { window.__CPM_NO_G3939 = rosso ? 1 : 0; const N = Object.entries(NAT_CLUB_DATA).map(([n, d]) => ({ ...d, n })), g = [], f = { Home: 0, Away: 0, Third: 0 }; let coppie = 0;
  for (const t of N) { if (!NAZ_DIVISE[t.id]) g.push(t.n + ': manca la riga in NAZ_DIVISE'); const m = kitPatternFor(t); if (m && t.id !== 'ar-nt') g.push(t.n + ': motivo ' + m); }
  for (const h of N) for (const a of N) if (h !== a) { coppie++; const k = selectMatchKits(h, a), suoi = [a.c, ...(NAZ_DIVISE[a.id] || [])]; f[k.awayKitName] = (f[k.awayKitName] || 0) + 1; const w = h.n + '-' + a.n + ' ' + k.awayShirt;
    if (!suoi.includes(k.awayShirt)) g.push(w + ': colore non suo'); else if (kitsClash(k.homeShirt, k.awayShirt)) g.push(w + ': si confondono'); else if (resolveKitConflict(k.homeShirt, k.awayShirt) !== k.awayShirt) g.push(w + ': il 3D la cambia');
    if (k.awayShirt !== a.c && kitPatternFor(a, false, k.awayShirt)) g.push(w + ': motivo sulla riserva'); }
  const club = CLUBS.map(c => [kitPatternFor(c), kitPatternFor(c, true), JSON.stringify(clubKits(c))].join()).join('|') + N.map(c => kitPatternFor(c, true)).join();
  const fra = selectMatchKits({ ...NAT_CLUB_DATA.Italia, n: 'Italia' }, { ...NAT_CLUB_DATA.Francia, n: 'Francia' }); window.__CPM_NO_G3939 = 0; return { coppie, f, n: g.length, g: g.slice(0, 40), club, fra, mfra: kitPatternFor(NAT_CLUB_DATA.Francia) }; }, rosso);
const v = await misura(false), r = await misura(true); await b.close(); srv.close();
const no = []; if (v.coppie < 900) no.push('coppie guardate ' + v.coppie); if (v.n) no.push(v.n + ' difetti: ' + v.g.join(' · ')); if (v.club !== r.club) no.push('sono cambiati club o stemmi'); if (r.n < 50) no.push('il rosso non vede il difetto (' + r.n + ')');
console.log('coppie', v.coppie, JSON.stringify(v.f), 'Italia-Francia', v.fra.awayShirt, '| rosso: difetti', r.n, 'Italia-Francia', r.fra.awayShirt);
const ok = process.env.CPM_ROSSO === '1' ? r.n === 0 : !no.length; console.log(ok ? '✅ VERDE divise-nazionali' : '❌ ROSSO divise-nazionali ' + (process.env.CPM_ROSSO === '1' ? r.g.slice(0, 5).join(' · ') : no.join(' | '))); process.exit(ok ? 0 : 1);
