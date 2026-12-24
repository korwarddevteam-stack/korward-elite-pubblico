#!/usr/bin/env node
/* [giro 1925 / PO-2152, Antonio 24/12 «migliora la grafica degli sponsor, in particolare sulla maglia»] GUARDIANO: I MARCHI VERI SUL PETTO.
   (A) ogni marchio di CLUB_SPONSOR_POOL nella tela delle scritte ha il simbolo nel terzo canale, la scritta nei primi due, sta nell'86% di mezzo della fascia (+ il bordo)
       ed e' diverso da tutti gli altri (impronta della riga);
   (B) il colore del simbolo stacca dalla maglia (o dal riquadro) per ogni marchio sulle maglie di tutti i club, altrimenti e' il colore della scritta;
   (C) la fascia dello sponsor resta sotto lo stemma (1838) e piu' grande di prima;
   (D) [giro 1926 / PO-2153] lo stesso logo, coi colori veri, per scheda Club e sala stampa. Rossi FL=__CPM_NO_G1925 (scritta Arial su due canali), FL=__CPM_NO_G1926 (nome scritto fuori dalla maglia);
   (E) [giro 1927 / PO-2154] il simbolo del marchio sui cartelloni a bordo campo, rosso FL=__CPM_NO_G1927.
   (F) [giro 1928 / PO-2155] il logo sul decalco della maglia nella serata di presentazione, rosso FL=__CPM_NO_G1928.
   (G) [giro 1929 / PO-2156] il simbolo nelle offerte di sponsor e scarpini, e ogni nome inventato ha simbolo e colore, rosso FL=__CPM_NO_G1929.
   (H) [giro 1970 / PO-2197] niente nomi che ricordano marchi veri; i salvataggi prendono i nomi nuovi con cifre e durata intatte, rosso FL=__CPM_NO_G1970. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1925') || FLAG.includes('__CPM_NO_G1926') || FLAG.includes('__CPM_NO_G1927') || FLAG.includes('__CPM_NO_G1928') || FLAG.includes('__CPM_NO_G1929') || FLAG.includes('__CPM_NO_G1970'), male = [], cieco = [];
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 400, height: 300 } });
await installCdnRoutes(page); await page.addInitScript(f => { for (const k of f) window[k] = 1; }, FLAG);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof _scritte1742 === 'function' && typeof CLUB_SPONSOR_POOL !== 'undefined' && typeof CLUBS !== 'undefined', null, { timeout: 120000 }).catch(() => cieco.push('pagina'));
const r = cieco.length ? null : await page.evaluate(() => {
  const R = [], imp = new Set(); for (const n of CLUB_SPONSOR_POOL) { const t = _scritte1742(null, '', n), M = t.mipmaps[0], C = M.data.length / 65536; let s = 0, f = 0, x0 = 256, x1 = -1, h = 0;
    for (let y = 64; y < 128; y++) for (let x = 0; x < 256; x++) { const i = C * (y * 256 + x); if (C > 2 && M.data[i + 2] > 128) s++; if (M.data[i + 1] > 128) f++; if (M.data[i] > 40) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); } h = (h * 31 + (M.data[i] >> 6) + 4 * (M.data[i + 1] >> 6) + 16 * (C > 2 ? M.data[i + 2] >> 6 : 0)) >>> 0; }
    imp.add(h); R.push({ n, C, s, f, x0, x1 }); t.dispose(); }
  const d = (a, b) => { const q = h => { const s = String(h).replace('#', ''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) || 0); }, A = q(a), B = q(b); return Math.sqrt(0.30 * (A[0] - B[0]) ** 2 + 0.59 * (A[1] - B[1]) ** 2 + 0.11 * (A[2] - B[2]) ** 2); };
  let prove = 0; const cattivi = []; if (typeof accento1925 === 'function') for (const q of CLUBS) for (const [hex, c2] of [[q.c, q.c2], [q.c2, q.c]]) { if (!/^#/.test(String(hex))) continue; for (const n of CLUB_SPONSOR_POOL) { const M = marchio1925(n), fondo = '#ffffff', bordo = '#070910', a = accento1925(n, hex, c2, 'solid', fondo, bordo); prove++;
      const sotto = M.box ? fondo : hex; if (a !== fondo && a !== bordo && d(a, sotto) < 70) cattivi.push(n + ' su ' + hex); } }
  /* (D) giro 1926: il logo fuori dalla maglia (scheda Club, sala stampa) e' lo stesso, coi colori veri */
  const D = []; if (typeof _g1926 === 'function' && _g1926() && typeof disegnaMarchio1926 === 'function') for (const n of CLUB_SPONSOR_POOL) { const c = document.createElement('canvas'); c.width = 400; c.height = 120; const g = c.getContext('2d'); g.fillStyle = '#1a1e27'; g.fillRect(0, 0, 400, 120); disegnaMarchio1926(g, n, 200, 60, 380, true, '#1a1e27');
    const a = g.getImageData(0, 0, 400, 120).data, M = marchio1925(n), A = accento1925(n, '#1a1e27', null, 'solid', '#f1f5f9', '#f1f5f9'), q = [1, 3, 5].map(i => parseInt(A.slice(i, i + 2), 16)); let k = 0, t = 0; for (let i = 0; i < a.length; i += 4) { if (Math.abs(a[i] - q[0]) + Math.abs(a[i + 1] - q[1]) + Math.abs(a[i + 2] - q[2]) < 30) k++; if (a[i] + a[i + 1] + a[i + 2] > 600) t++; } D.push({ n, k, t, box: !!M.box }); }
  /* (E) giro 1927: il simbolo sui cartelloni (occupa spazio e disegna qualcosa) */
  const E = []; for (const n of ['VOLTARA', 'SIRENA', 'BANCA MERIDIA']) { const c = document.createElement('canvas'); c.width = 120; c.height = 120; const g = c.getContext('2d'); g.fillStyle = '#0b1c2e'; g.fillRect(0, 0, 120, 120); const w = typeof simboloCartellone1927 === 'function' ? simboloCartellone1927(g, n, 10, 60, 100, '#0b1c2e', '#ffd24a') : 0; const a = g.getImageData(0, 0, 120, 120).data; let k = 0; for (let i = 0; i < a.length; i += 4) if (a[i] + a[i + 1] + a[i + 2] > 200) k++; E.push({ n, w, k }); }
  /* (F) giro 1928: il decalco della serata di presentazione porta lo stesso logo (simbolo nel colore del marchio) */
  const Fd = []; if (typeof kitCG489 === 'function') { const K = kitCG489(new Map()); if (K && K._decalTex1588) for (const [n, sh] of [['VOLTARA', '#8a1c2b'], ['SIRENA', '#1d4ed8'], ['FALCOMOTO', '#f2f2f2']]) { const t = K._decalTex1588(n, sh), im = t && t.image; if (!im) continue;
    const a = im.getContext('2d').getImageData(0, 0, im.width, im.height).data, ch = sh === '#f2f2f2', A = accento1925(n, sh, null, 'solid', ch ? '#111827' : '#ffffff', ch ? '#ffffff' : '#070910'), q = [1, 3, 5].map(i => parseInt(A.slice(i, i + 2), 16)); let k = 0; for (let i = 0; i < a.length; i += 4) if (a[i + 3] > 200 && Math.abs(a[i] - q[0]) + Math.abs(a[i + 1] - q[1]) + Math.abs(a[i + 2] - q[2]) < 30) k++; Fd.push({ n, k }); } }
  /* (G) giro 1929: il simbolo come icona nelle offerte di sponsor (marchi personali dai nomi lunghi) e ogni nome con simbolo e colore */
  const G = []; for (const n of ['Aurea Sportswear', 'Vela Group', 'Banca Vallaurea', 'Ventara Energia', 'Vortex Boots', 'Falco Nove']) G.push({ n, u: typeof simboloSponsor1929 === 'function' ? simboloSponsor1929(n) : null });
  let senza = 0; for (let i = 0; i < 400; i++) { const M = marchio1925('Marchio prova ' + i); if (!M.sim || !M.acc) senza++; }
  /* (H) giro 1970: nessun nome che ricorda un marchio vero, e i contratti gia' firmati prendono il nome nuovo con cifre e durata intatte */
  const VECCHI = Object.keys(typeof MARCHI_RINOMINATI1970 !== 'undefined' ? MARCHI_RINOMINATI1970 : {}); const tutti = [...CLUB_SPONSOR_POOL, ..._SPON_TIERS.flatMap(t => t.brands)];
  const restano = VECCHI.filter(n => tutti.includes(n)); let H = null;
  try { const p0 = { name: 'Prova', proStatus: 'pro', season: 3, sponsors: [{ tier: 'tecnico', brand: 'Kappa Ridge', weekly: 1234, season: 2, formula1016: 'gol' }, { tier: 'globale', brand: 'Nexon Worldwide', weekly: 8000, season: 3 }], clubSponsor: { name: 'QUADRIFOGLIO', annual: 4200000, since: 2, until: 5, clubId: 'x' }, clubSponsorOffers: { clubId: 'x', offers: [{ name: 'PIXEL+', annual: 1 }, { name: 'SIRENA', annual: 2 }] } };
    const m = migratePlayer(p0).player, m2 = migratePlayer(m); H = { s0: m.sponsors[0], s1: m.sponsors[1].brand, cs: m.clubSponsor, of: (m.clubSponsorOffers.offers || []).map(x => x.name), idem: !m2.changed || JSON.stringify(m2.player.sponsors) === JSON.stringify(m.sponsors) }; } catch (e) { H = { err: String(e) }; }
  return { VECCHI, restano, H, G, senza, Fd, E, D, R, diversi: imp.size, prove, cattivi: cattivi.slice(0, 6), nc: cattivi.length, F: typeof _FASCIA1925 !== 'undefined' ? _FASCIA1925 : null, Q: typeof _QUI1838 !== 'undefined' ? _QUI1838 : null }; });
if (r) {
  for (const x of r.R) { console.log(`A · ${x.n}: canali ${x.C}, simbolo ${x.s} punti, scritta ${x.f}, da ${x.x0} a ${x.x1}`);
    if (x.C < 3 || x.s < 120) male.push(`${x.n}: niente simbolo a colori`); if (x.f < 150) male.push(`${x.n}: scritta assente`); if (x.x0 < 14 || x.x1 > 241) male.push(`${x.n}: esce dalla fascia`); }
  console.log(`A · impronte diverse ${r.diversi} su ${r.R.length}`); if (r.diversi < r.R.length) male.push('due marchi uguali');
  console.log(`B · ${r.prove} prove colore, ${r.nc} senza stacco ${r.cattivi.join(', ')}`); if (r.prove < 100) cieco.push('prove colore'); else if (r.nc) male.push('simbolo che non stacca dalla maglia');
  if (!r.D.length) male.push('il logo non c\'e\' fuori dalla maglia (giro 1926)'); for (const x of r.D) { if (!x.box && x.k < 300) male.push(`${x.n}: simbolo senza colore fuori dalla maglia`); if (x.t < 400) male.push(`${x.n}: logo vuoto fuori dalla maglia`); }
  console.log('D · loghi fuori dalla maglia: ' + r.D.map(x => `${x.n} ${x.k}/${x.t}`).join(' · '));
  console.log('E · cartelloni: ' + r.E.map(x => `${x.n} ${x.w}/${x.k}`).join(' · ')); for (const x of r.E) if (!x.w || x.k < 800) male.push(`${x.n}: niente simbolo sul cartellone (giro 1927)`);
  { const H = r.H || {}; console.log(`H · rinominati ${r.VECCHI.length}, ancora in uso ${r.restano.join(',') || 'nessuno'} · contratto ${JSON.stringify(H.s0)} · globale ${H.s1} · maglia ${JSON.stringify(H.cs)} · offerte ${H.of}${H.err ? ' · ' + H.err : ''}`);
    if (r.VECCHI.length < 9) cieco.push('tabella dei nomi rinominati'); if (r.restano.length) male.push('nomi che ricordano marchi veri ancora in uso: ' + r.restano.join(', '));
    if (H.err || !H.s0 || H.s0.brand !== 'Crinale Sport' || H.s0.weekly !== 1234 || H.s0.season !== 2 || H.s0.formula1016 !== 'gol' || H.s1 !== 'Orizzalba Worldwide' || !H.cs || H.cs.name !== 'ROSAVENTO' || H.cs.annual !== 4200000 || H.cs.until !== 5 || String(H.of) !== 'VIVISCHERMO,SIRENA' || !H.idem) male.push('il salvataggio non prende i nomi nuovi o perde cifre e durata (giro 1970)'); }
  console.log('G · icone ' + r.G.map(x => `${x.n} ${x.u ? 'si' : 'no'}`).join(' · ') + ` · nomi senza simbolo ${r.senza}/400`); for (const x of r.G) if (!x.u) male.push(`${x.n}: niente simbolo nell'offerta (giro 1929)`); if (new Set(r.G.map(x => x.u)).size < 4) male.push('icone delle offerte tutte uguali'); if (r.senza) male.push(`${r.senza} nomi senza simbolo o colore`);
  console.log('F · decalco della serata: ' + r.Fd.map(x => `${x.n} ${x.k}`).join(' · ')); if (r.Fd.length < 3) cieco.push('decalco della serata'); for (const x of r.Fd) if (x.k < 300) male.push(`${x.n}: logo vecchio sulla maglia della serata (giro 1928)`);
  console.log('C · fascia', JSON.stringify(r.F), 'stemma', JSON.stringify(r.Q)); if (!r.F) male.push('fascia di prima (20 x 5 cm)'); else { if (r.F.y + r.F.h > (r.Q ? r.Q.y - r.Q.h / 2 : 1.292)) male.push('lo sponsor tocca lo stemma'); if (r.F.x * r.F.h <= 0.2 * 0.05) male.push('fascia non piu\' grande'); }
}
await b.close(); srv.close();
console.log(`[sponsor-1925] braccio ${ROSSO ? 'ROSSO' : 'verde'}`);
if (cieco.length) { console.log('NON GIUDICATO = rosso: ' + cieco.join(' · ')); process.exit(1); }
if (male.length) { console.log('ROSSO: ' + male.join(' · ')); process.exit(1); }
console.log('VERDE');
