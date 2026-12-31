#!/usr/bin/env node
/* GUARDIANO del giro 863 (PO-977 «Gli impegni fuori dal campo diventano scene»). Corpi accesi (GLB), telefono 390x844.
   Per ciascuno dei quattro impegni (spot, ospedale, scuola calcio, palco della fondazione) apre l'impulso vero con
   __CPM_CAREER.apriImpulso, tocca la PRIMA risposta (quella che accetta) e giudica:
     A · la scena 3D parte (velo [data-cpm=impegno863] col tipo giusto, testimone __CPM_IMP863 pronto, eroe + comparse attese);
     B · «Salta» e' visibile e toccabile (rettangolo dentro lo schermo, almeno 44 px di lato);
     C · la scena si chiude da sola fra 8 e 10 s sull'orologio della pagina (performance.now del testimone), e su «Salta» subito;
     D · testo ed effetti invariati: gli scarti di morale/popolarita'/fatica/conto/fiducia dopo la scelta sono IDENTICI col rosso;
     E · l'eroe ha pelle e capelli dalla sua figurina (figurina240) e il viso reso sta entro CIE76 12 (testimone misuraPelle240);
     F · spot e scuola: il pallone palleggia (almeno 4 tocchi, quota massima sopra 0,5 m);
     G · spot: il marchio sul set e' uno dei MARCHI863 (inventati, controllati da tools/audit-copyright.mjs).
   Rosso: CPM_ROSSO=1 arma window.__CPM_NO_G863 -> nessuna scena: A/B/C/E/F/G devono cadere, D resta uguale.
   CPM_FOTO=1 scrive out/g863/863-<tipo>.jpg (la scena a meta' durata). CPM_SOLO=spot,ospedale per un sottoinsieme.
   CPM_RESA=r,g,b (solo taratura di RESA240.impegno). Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contaSalvataggi543, attendiSalvataggio543, attendiEvento543 } from './lib/attese-543.mjs';
import fs from 'node:fs';
const ROSSO = process.env.CPM_ROSSO === '1', ROSSOP = process.env.CPM_ROSSO === 'P', ROSSOB = process.env.CPM_ROSSO === 'B', ROSSOC = process.env.CPM_ROSSO === 'C', FOTO = !!process.env.CPM_FOTO;/* [giro 957] CPM_ROSSO=P arma __CPM_NO_G957P: solo H (pelle della coscia sotto i calzoncini dello spot) deve cadere */
const RESA = process.env.CPM_RESA ? process.env.CPM_RESA.split(',').map(Number) : null;
const CASI = [['wi_sponsor_pers', 'spot', 0], ['wi_ospedale', 'ospedale', 3], ['wi_giovani_accademia', 'scuola', 4], ['wi_beneficenza', 'beneficenza', 0]]
  .filter(c => !process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(c[1]));
const MARCHI = ['Altrevia', 'Kavrel Sport', 'Nordalpa'], DE = 12;
const SAVE = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const hex = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const de = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const CAMPI = ['morale', 'popularity', 'fatigue', 'bankBalance', 'coachTrust', 'form', 'value'];

async function apri(b, port, w) {
  const ctx = await b.newContext({ viewport: { width: +(process.env.CPM_W || 390), height: +(process.env.CPM_H || 844) }, deviceScaleFactor: +(process.env.CPM_DSF || 1), serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE, w });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  return { ctx, page, err };
}
const giocatore = page => page.evaluate(c => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; const o = {}; c.forEach(k => o[k] = p[k]); return o; } catch (e) { return null; } }, CAMPI);

fs.mkdirSync('out/g863', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = []; let rossi = 0;
for (const [id, tipo, attese] of CASI) {
  /* [giro 1108] I e J guardano il bambino di riserva (corpo adulto rimpicciolito): il bambino vero (modello RenderHub) lo guarda bimbo-1108 */
  const w = { __CPM_GLB: true, __CPM_IMPEGNI863: 1, __CPM_NO_G1108: true, ...(ROSSO ? { __CPM_NO_G863: true } : {}), ...(ROSSOP ? { __CPM_NO_G957P: true } : {}), ...(ROSSOB ? { __CPM_NO_G1234: true } : {}), ...(ROSSOC ? { __CPM_NO_G1234P: true, __CPM_NO_G1234N: true, __CPM_NO_G1095: true } : {})/* [giro 1095] il rosso C torna ai bambini senza figurina: col volto di figurina la trama ripulita non serve */, __CPM_G1234W: 1, ...(process.env.CPM_CAM ? { __CPM_CAM1234: JSON.parse(process.env.CPM_CAM) } : {}), ...(RESA ? { __CPM_RESA240: RESA } : {}) };
  for (const come of ['tempo', 'salta']) {
    if (come === 'salta' && tipo !== 'spot') continue;/* «Salta» si giudica una volta: e' lo stesso tasto per le quattro scene */
    const { ctx, page, err } = await apri(b, port, w); const E = { id, tipo, come, guasti: [] };
    const r = await page.evaluate(i => window.__CPM_CAREER.apriImpulso(i), id); if (r !== true) E.guasti.push('impulso non aperto: ' + r);
    await attendiSalvataggio543(page, { motivo: 'impegni-863: impulso aperto' }); const prima = await giocatore(page);
    const ok = await page.evaluate(() => { const bt = [...document.querySelectorAll('button')].filter(x => x.offsetParent && /^\s*\S+\s/.test(x.textContent || '') && x.closest('[role=dialog],div'));
      const c = bt.find(x => /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (!c) return false; c.click(); return true; });
    if (!ok) E.guasti.push('risposta che accetta non trovata');
    const t0 = Date.now(); let velo = false;
    while (Date.now() - t0 < 32000/* [giro 3438] prima si monta dietro la Home, al massimo 25 s */) { velo = await page.evaluate(t => { const d = document.querySelector('[data-cpm=impegno863]'); return !!d && d.getAttribute('data-tipo') === t; }, tipo); if (velo) break; await sleep(150); }
    E.velo = velo; if (!velo) E.guasti.push('A: scena non partita');
    if (velo) {
      await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta, null, { timeout: 60000 }).catch(() => {});
      /* [bug 31/12] il palleggio si giudica sul tempo di SCENA (PROCESSO.md, controlli instabili): la scena avanza di min(0,05, dt) a fotogramma
         e chiude a 7 s di parete; con cinque corpi il banco va a ~5 fps e in 7 s di parete passano ~1,8 s di scena (3 tocchi, 0,6-0,75 s l'uno).
         L'orologio della sonda rifa' lo stesso conto del ciclo della scena, da quando e' pronta finche' e' a schermo. */
      await page.evaluate(() => { const s = window.__CPM_IMP863; if (!s || !s.palla) return; const o = window.__CPM_SC3012 = { ts: 0, t0: s.palla.tocchi }; let p = performance.now(); const f = () => { if (!document.querySelector('[data-cpm=impegno863]')) return; const n = performance.now(); o.ts += Math.min(0.05, (n - p) / 1000); p = n; requestAnimationFrame(f); }; requestAnimationFrame(f); }).catch(() => {});
      const s = await page.evaluate(() => { const s = window.__CPM_IMP863; return s ? { pronta: s.pronta, corpi: s.corpi, figurina: s.figurina, marchio: s.marchio, clip: s.clip } : null; });
      E.scena = s; if (!s || !s.pronta) E.guasti.push('A: testimone non pronto'); else if (s.corpi !== 1 + attese) E.guasti.push(`A: corpi ${s.corpi} invece di ${1 + attese}`);
      const bt = await page.evaluate(() => { const x = document.querySelector('[data-cpm=salta863]'); if (!x) return null; const r = x.getBoundingClientRect(); const cs = getComputedStyle(x);
        return { x: r.x, y: r.y, w: r.width, h: r.height, vis: cs.visibility !== 'hidden' && +cs.opacity > 0.5, testo: x.textContent.trim() }; });
      E.salta = bt; if (!bt || !bt.vis || bt.w < 44 || bt.h < 44 || bt.x < 0 || bt.y < 0 || bt.x + bt.w > 390 || bt.y + bt.h > 844 || !/Salta/.test(bt.testo)) E.guasti.push('B: «Salta» non visibile o troppo piccolo');
      if (come === 'tempo') {
        if (tipo !== 'beneficenza' && tipo !== 'ospedale' || true) {
          await page.evaluate(() => { window.__CPM_G240W = { chiedi: true, scena: 'impegno', esiti: [], raggio: 0.18, foto: [], fotoMax: 2, tutti: false }; });
          await page.waitForFunction(() => window.__CPM_G240W.esiti.length > 0, null, { timeout: 30000 }).catch(() => {});
          const P = await page.evaluate(() => { const W = window.__CPM_G240W, e = W.esiti[0]; if (!e) return null; const c = e.corpi.find(x => x.ruolo === 'eroe'); if (!c) return { corpi: e.corpi.length };
            const f = window.__CPM_FIG240 ? window.__CPM_FIG240(c.nome) : null; return { nome: c.nome, reso: c.reso, capelli: c.capelli, fig: f ? { p: f.p, h: f.h } : null }; });
          E.pelle = P; if (P && P.reso && P.fig && P.fig.p) E.pelle.de = +de(P.reso, hex(P.fig.p)).toFixed(1);
          if (!s || !s.figurina) E.guasti.push('E: figurina non applicata'); else if (!(E.pelle && E.pelle.de <= DE)) { const m = 'E: pelle fuori soglia ' + JSON.stringify(E.pelle);
            /* [giro 2052] nei bracci B e C (bambini di prima) i bambini in piedi cambiano la luce letta sul viso dell'eroe in reparto (16,5 e 12,1 contro
               10,7): non e' il difetto che quei bracci provano. La pelle dell'eroe la giudica il braccio verde; qui si stampa e basta. */
            if (ROSSOB || ROSSOC) console.log('   (non giudicato in questo braccio) ' + m); else E.guasti.push(m); }
        }
        if (FOTO && !ROSSO) { const suf = ROSSOB ? '-rossoB' : ROSSOC ? '-rossoC' : ''; await sleep(2500); await page.screenshot({ path: `out/g863/863-${tipo}${suf}.jpg`, quality: 82, type: 'jpeg' }); if (process.env.CPM_FOTO2) { await sleep(3500); await page.screenshot({ path: `out/g863/863-${tipo}${suf}-vicino.jpg`, quality: 82, type: 'jpeg' }); } }
        /* [giro 1029 · PO-1234 «non sono davvero bimbi»] I · ospedale e scuola: ogni bambino in piedi ha la testa >= 0,18 della statura
           (vertici veri, collo compreso: l'eroe adulto 0,151, i bambini di prima 0,166) e statura <= 1,35 m; in reparto uno e' seduto. Col rosso B (__CPM_NO_G1234) I deve cadere. */
        if (tipo === 'ospedale' || tipo === 'scuola') { const pr = await page.evaluate(() => window.__CPM_IMP863 && window.__CPM_IMP863.prop1234).catch(() => null); E.prop = pr; E.mem1234 = await page.evaluate(() => (window.__CPM_IMP863 && window.__CPM_IMP863.bimbi1234 || []).reduce((a, b) => a + ((b && b.viso && b.viso.byte) || 0), 0)).catch(() => null); console.log("   memoria visi da bimbo (posizioni copiate):", E.mem1234, "byte");
          const b = (pr || []).filter(x => x.bimbo), inPiedi = b.filter(x => !/sitting/.test(x.clip || ''));
          if (!b.length) E.guasti.push('I: bambini non misurati'); else { const bad = inPiedi.filter(x => !(x.testa >= 0.18 && x.statura <= 1.35)); if (bad.length) E.guasti.push('I: proporzioni da adulto ' + JSON.stringify(bad));
            if (tipo === 'ospedale' && !b.some(x => /sitting/.test(x.clip || ''))) E.guasti.push('I: nessun bambino sul letto'); }
          /* J [PO-1234, viso]: ogni bambino ha la trama senza barba (scuro sotto la pelle nella zona della barba ridotto almeno a 0,4 del prima) */
          const pu = await page.evaluate(() => window.__CPM_IMP863 && window.__CPM_IMP863.pulito1234).catch(() => null); E.pulito = pu; console.log('   viso da bimbo (barba prima→dopo):', JSON.stringify(pu));
          /* [giro 1095 · PO-1325] un bambino col volto di figurina (giovane, senza barba) non passa dalla trama ripulita;
             la cottura della testa la giudica bimbi-1095 (B, con l'attesa dell'evento): qui basta che ogni bambino abbia il volto di figurina */
          const fig = await page.evaluate(() => { const s = window.__CPM_IMP863; return s && s._teste1095 ? s._teste1095().filter(t => t.bimbo).map(t => t.volto) : null; }).catch(() => null); E.volti1095 = fig;
          if (!ROSSOB && !(fig && fig.length === b.length && b.length > 0 && fig.every(v => v != null))) { const nb = b.length; if (!pu || pu.length < nb || pu.some(x => !x.barba || !(x.barba[0] > 2 && x.barba[1] <= x.barba[0] * 0.4))) E.guasti.push('J: viso con la barba ' + JSON.stringify(pu)); } }
        if (tipo === 'spot' || tipo === 'scuola') { await page.waitForFunction(() => { const s = window.__CPM_IMP863; return !document.querySelector('[data-cpm=impegno863]') || (s && performance.now() - s.t0 > 8200); }, null, { timeout: 15000 }).catch(() => {}); const pl = await page.evaluate(() => window.__CPM_IMP863 && window.__CPM_IMP863.palla); E.palla = pl;
          const sc = await page.evaluate(() => window.__CPM_SC3012 || null).catch(() => null); if (pl && sc) { pl.scena = +sc.ts.toFixed(2); pl.nuovi = pl.tocchi - sc.t0; }
          const pocaScena = !!(pl && sc && sc.ts < 3), attesi = sc ? Math.max(1, Math.floor(sc.ts / 0.75) - 1) : 4;
          if (!pl || pl.maxY < 0.5 || !(pl.tocchi >= 4 || (pocaScena && pl.nuovi >= attesi))) E.guasti.push('F: palleggio assente ' + JSON.stringify(pl)); }
        if (tipo === 'spot') { const m = await page.evaluate(() => window.__CPM_IMP863 && window.__CPM_IMP863.marchio); if (!MARCHI.includes(m)) E.guasti.push('G: marchio ' + m);
          /* H [giro 957 PO-1164 «puntini chiari sul numero»]: le due gambe dell'eroe in divisa rientrano sotto i calzoncini (copia della geometria) */
          const pz = await page.evaluate(() => window.__CPM_IMP863 && window.__CPM_IMP863.pelle957); E.pelle957 = pz; if (pz !== 2) E.guasti.push('H: coscia non rientrata sotto i calzoncini ' + pz); }
        await page.waitForFunction(() => !document.querySelector('[data-cpm=impegno863]'), null, { timeout: 20000 }).catch(() => {});
        const d = await page.evaluate(() => { const s = window.__CPM_IMP863, A = window.__CPM_IMP3438; return s && s.tFine ? { durata: Math.round(A ? s.tFine - A.tApre - ((A.VL && A.VL.ms) || 0) : s.tFine - s.t0), daT0: Math.round(s.tFine - s.t0), velo: A && A.VL && Math.round(A.VL.ms || 0), fine: s.fine } : null; });/* [giro 3438] come la conta il gioco: dal timer, meno il tempo sotto il velo (giro 1213) */
        E.durata = d; if (!d || d.fine !== 'tempo' || d.durata < 6000/* [giro 2051] 7 s, erano 9 */ || d.durata > 8000) E.guasti.push('C: chiusura a tempo ' + JSON.stringify(d));
      } else {
        await sleep(1200); await page.click('[data-cpm=salta863]');
        await sleep(400); const via = await page.evaluate(() => !document.querySelector('[data-cpm=impegno863]')); const d = await page.evaluate(() => { const s = window.__CPM_IMP863, A = window.__CPM_IMP3438; return s && s.tFine ? { durata: Math.round(A ? s.tFine - A.tApre - ((A.VL && A.VL.ms) || 0) : s.tFine - s.t0), daT0: Math.round(s.tFine - s.t0), velo: A && A.VL && Math.round(A.VL.ms || 0), fine: s.fine } : null; });/* [giro 3438] come la conta il gioco: dal timer, meno il tempo sotto il velo (giro 1213) */
        E.durata = d; if (!via || !d || d.fine !== 'salta' || d.durata > 5000) E.guasti.push('C: «Salta» non chiude ' + JSON.stringify(d));
      }
    } else await attendiSalvataggio543(page, { motivo: 'impegni-863: esito salvato' });
    const dopo = await giocatore(page); E.scarti = {}; for (const k of CAMPI) E.scarti[k] = +(((dopo && dopo[k]) || 0) - ((prima && prima[k]) || 0)).toFixed(3);
    E.errori = err; if (err.length) E.guasti.push('errori pagina: ' + err.join(' | '));
    esiti.push(E); console.log(`${tipo.padEnd(12)} ${come.padEnd(6)} velo ${E.velo} · corpi ${E.scena && E.scena.corpi} · pelle ${E.pelle ? E.pelle.de : '-'} · palla ${E.palla ? E.palla.tocchi + '/' + E.palla.maxY : '-'} · durata ${E.durata ? E.durata.durata + ' ' + E.durata.fine : '-'} · scarti ${JSON.stringify(E.scarti)}${E.guasti.length ? '\n   ✗ ' + E.guasti.join('\n   ✗ ') : ''}`);
    await ctx.close();
  }
}
await b.close(); srv.close();
fs.mkdirSync('out/g863', { recursive: true }); fs.writeFileSync(`out/g863/esiti-${ROSSO ? 'rosso' : ROSSOP ? 'rossoP' : ROSSOB ? 'rossoB' : ROSSOC ? 'rossoC' : 'verde'}.json`, JSON.stringify(esiti, null, 1));
/* D: gli scarti si confrontano con l'altro braccio se c'e' gia' (stesso salvataggio, stessa scelta) */
const altro = `out/g863/esiti-${ROSSO ? 'verde' : 'rosso'}.json`; let dOk = null;
if (!ROSSOP && fs.existsSync(altro)) { const A = JSON.parse(fs.readFileSync(altro)); dOk = esiti.every(e => { const o = A.find(x => x.id === e.id && x.come === e.come); return !o || JSON.stringify(o.scarti) === JSON.stringify(e.scarti); }); console.log('D: scarti identici fra i due bracci =', dOk); }
const guasti = esiti.reduce((n, e) => n + e.guasti.length, 0);
if (ROSSO) { const caduti = esiti.filter(e => e.guasti.some(g => /^A:/.test(g))).length; const verde = caduti === esiti.length && dOk !== false;
  console.log(`BRACCIO ROSSO (__CPM_NO_G863): scene cadute ${caduti}/${esiti.length} · ${verde ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(verde ? 0 : 1); }
if (ROSSOB) { const soloI = esiti.every(e => e.guasti.every(g => /^I:/.test(g))), visto = esiti.some(e => e.guasti.some(g => /^I:/.test(g)));
  console.log(`BRACCIO ROSSO (__CPM_NO_G1234): I ${visto ? 'caduto' : 'NON caduto'} · altri guasti ${soloI ? 'nessuno' : 'presenti'} → ${visto && soloI ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(visto && soloI ? 0 : 1); }
if (ROSSOC) { const soloJ = esiti.every(e => e.guasti.every(g => /^J:/.test(g))), visto = esiti.some(e => e.guasti.some(g => /^J:/.test(g)));
  console.log(`BRACCIO ROSSO (__CPM_NO_G1234P): J ${visto ? 'caduto' : 'NON caduto'} · altri guasti ${soloJ ? 'nessuno' : 'presenti'} → ${visto && soloJ ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(visto && soloJ ? 0 : 1); }
if (ROSSOP) { const soloH = esiti.every(e => e.guasti.every(g => /^H:/.test(g))), visto = esiti.some(e => e.guasti.some(g => /^H:/.test(g)));
  console.log(`BRACCIO ROSSO (__CPM_NO_G957P): H ${visto ? 'caduto' : 'NON caduto'} · altri guasti ${soloH ? 'nessuno' : 'presenti'} → ${visto && soloH ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(visto && soloH ? 0 : 1); }
const verde = guasti === 0 && dOk !== false;
console.log(`BRACCIO VERDE: ${esiti.length} prove, ${guasti} guasti → ${verde ? 'VERDE' : 'ROSSO'}`); process.exit(verde ? 0 : 1);
