#!/usr/bin/env node
/* GUARDIANO — LA FINESTRA DEL GESTO VIENE DALLA TABELLA UNICA (7.512.0, restyling R2).
   Dall'audit: tre tabelle divergenti (_T vita · _T2 approccio · _wT56 clip); actType moriva a u>=1 su
   `_T` rimasta a 0,75 per la testa mentre le altre erano a 1,15 — colpo di testa TRONCATO al 65%
   («chiuso in 7.467», non lo era). E la normalizzazione 7.196 delle durate d'arco copriva solo 5
   famiglie su 9: un passaggio corto e uno lungo volavano nello stesso tempo fisso.

   DUE MISURE, ENTRAMBE ALLA SORGENTE (lezione di questa release: le sonde dagli EFFETTI — salto, arti —
   non discriminavano il rosso dal verde; la vita del gesto si legge dove il numero muore, testimone
   __CPM_VITA512):
     (A) vita del gesto header ~1,15s (rosso __CPM_NO467: ~0,75);
     (B) la durata del passaggio scala con la distanza: ogni passaggio sta fra 0,55 e 1,9 volte distanza/17 (tetti 0,24 e 1,55 s, tolleranza 3%).
         [giro 3567] prima era «max/min >= 3»: il ricevente cambia da corsa a corsa e il rapporto con lui. Rosso __CPM_NO512: almeno un passaggio fuori fascia (6 corse su 6: da 1 a 3).
   Il ramo clip-portiere su _diveDur (stesso 7.512) non e' giudicabile headless (gli attori CH38 non
   producono tuffi in headless, nota 7.465): regressione coperta da `npm run gk-dive-sync`, verdetto
   finale al taccuino PO (codici 111/112). */
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';

const ROSSO = !!process.env.CPM_ROSSO;
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } });
await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_VITA512 = []; window.__CPM_PRE513 = []; window.__CPM_RESP514 = []; if (r) { window.__CPM_NO467 = 1; window.__CPM_NO512 = 1; window.__CPM_NO513 = 1; window.__CPM_NO514 = 1; } }, ROSSO);/* niente __CPM_REC: accende lo scrittore per-frame che sovrascrive __CPM_ARC */
await openMatch(page, port);
await sleep(600);

/* [giro 3567] LE ATTESE SONO SECONDI DI SCENA: sul runner lento 9 s veri sono meno di un secondo di gioco e il colpo di testa non si chiudeva mai («sonda cieca»).
   Si aspetta l'evento, fino a `s` secondi di scena (rete di 150 s veri). Con una scena che non arma niente si passa oltre, come prima. */
const attendi = (pronto, s) => page.evaluate(([src, s]) => new Promise(ok => { const p = eval(src), t0 = window.__CPM_SCENET || 0, w0 = performance.now(); const L = () => { if (p() || (window.__CPM_SCENET || 0) - t0 > s || performance.now() - w0 > 150000) return ok(!!p()); setTimeout(L, 50); }; L(); }), [String(pronto), s]);
async function scena(gi, testa) {
  await forceSituation(page, gi, { settle: 400, choose: true });
  await page.evaluate(() => { window.__CPM_ARC = null; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  /* [giro 791] il PRIMO arco armato dopo la scelta: dopo 2,6 s `__CPM_ARC` e' gia' quello del post-arco / della scena dopo (0,39 s in verde e 0,40 in rosso: non era il passaggio) */
  await attendi(() => { const a = window.__CPM_ARC; if (a && a.on && a.t && !window.__P791) window.__P791 = { t: a.t, dur: a.dur }; return !!window.__P791; }, 4);
  if (process.env.CPM_DBG) console.log(gi, await page.evaluate(() => JSON.stringify([window.__P791, (window.__CPM_ACTS() || [])[0], window.__CPM_PHASE(), window.__CPM_SCENET])));
  const primo = await page.evaluate(() => { const p = window.__P791 || null; window.__P791 = null; return p; });
  /* [7.999.38] attesa a sondaggio (lezione 7.460): dalla 7.999.33 lo stacco di testa e' legato all'arrivo del cross e il gesto
     muore piu' tardi — con 2,6 s fissi gi44 e gi86 non chiudevano mai il colpo di testa (sonda cieca). Minimo 2,6 s come prima. */
  await attendi(testa ? () => (window.__CPM_VITA512 || []).some(v => v.g === 'header') : () => (window.__CPM_VITA512 || []).length > 0, testa ? 8 : 3);
  return await page.evaluate(() => {
    const v = window.__CPM_VITA512 || []; window.__CPM_VITA512 = [];
    return { vite: v, arc: null };
  }).then(r => { r.arc = primo; return r; });
}

const vite = [];
for (const gi of [44, 6, 86]) { const r = await scena(gi, true); for (const v of r.vite) if (v.g === 'header') vite.push(v.v); }
const passDur = [];/* [giro 3567] scene che oggi sono davvero passaggi (censimento delle 42: triangoli e combinazioni sono diventati tiri): tre corte e quattro lunghe */
/* [giro 791, PO-1015] LA SONDA ERA IL DIFETTO, NON IL GIOCO. Misurato (scansione delle 191 scene, 3 corse): il gioco scala — da 0,24 s (clamp, bersaglio a 5-7 u) a 1,55 s (clamp, oltre ~26 u). Ma il BERSAGLIO del passaggio cambia da corsa a corsa (ricevente scelto a caso): lo stesso gi121 e' durato 0,24 · 0,27 · 0,32 · 0,39 · 0,73 · 0,93; e gi111, che la sonda usava come «corto», sta a ~9 u (0,41-0,62). Due scene e un `min < 0,40` giudicavano il sorteggio. Ora 6 scene corte + 2 lunghe e si giudica l'ESCURSIONE sul PRIMO arco armato (a 2,6 s `__CPM_ARC` e' gia' un altro). Misurato: le corte stanno a 6-9 u e durano 0,39-0,42 sia in verde che in rosso (0,38-0,40) — NON discriminano, quindi non si giudicano; discriminano le lunghe: verde 1,21-1,55 (clamp), rosso __CPM_NO512 0,86-0,98 (durata autorata). Verde: max >= 1,20 e max/min >= 3; rosso: max <= 1,10. */
for (const gi of [24, 25, 111, 38, 162, 28, 29, 47]) { const r = await scena(gi); if (r.arc && (r.arc.t === 'pass' || r.arc.t === 'build')) passDur.push(r.arc.dur); }
await scena(42);/* [7.513.0] un cross per la misura del caricamento */
/* [giro 3567] distanza e durata di ogni passaggio, dal testimone del giro 795 */
const passi = (await page.evaluate(() => (window.__CPM_PASS795 || []).map(p => [Math.hypot(p.tx - ((p.px || 50) - 50), p.tz - ((p.py || 50) - 50) * 0.68), p.dur])));
const pre = await page.evaluate(() => window.__CPM_PRE513 || []);
/* [7.514.0 R2/3] quarta misura: la RESPINTA della parata. Si forza un tiro parato (gi12, fail) e si
   aspetta l'atterraggio (il rallentatore porta il contatto a ~4-5s reali: l'attesa e' a sondaggio, mai
   fissa — lezione 7.460). Verde: vx<0, la respinta RIENTRA in campo (derivata dal volo); rosso
   __CPM_NO514: vx=0 — il deflect vecchio non aveva una componente X. */
await forceSituation(page, 12, { settle: 400, choose: true });
await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); });
await attendi(() => (window.__CPM_RESP514 || []).length > 0, 10);
const resp = await page.evaluate(() => window.__CPM_RESP514 || []);
await b.close(); srv.close();
/* [7.513.0 R2/2] terza misura: il CARICAMENTO per famiglia (testimone alla concessione). Verde: cross>=0,30
   e pass>=0,25; rosso __CPM_NO513: cross e pass tornano a 0 (lista storica), freekick resta 0,24 in
   entrambi i bracci (comportamento storico conservato = controllo di non-regressione dentro il rosso). */
const preCross = pre.filter(x => x.t === 'cross').map(x => x.pre);
const prePass = pre.filter(x => x.t === 'pass').map(x => x.pre);
console.log(`caricamenti: cross ${preCross.join('/') || '—'} · pass ${prePass.join('/') || '—'}`);
console.log(`respinta parata: ${resp.map(r => 'vx' + r.vx + '/vz' + r.vz).join(' · ') || '—'}`);

const minPass = passDur.length ? Math.min(...passDur) : null, maxPass = passDur.length ? Math.max(...passDur) : null;
const fuori = passi.filter(([d, t]) => { const lo = Math.min(1.55, Math.max(0.24, d / 17 * 0.55)), hi = Math.min(1.55, Math.max(0.24, d / 17 * 1.9)); return t < lo * 0.97 || t > hi * 1.03; });
const varie = passi.some(p => p[0] < 17.5) && passi.some(p => p[0] > 22);/* servono passaggi corti e lunghi, o non si giudica */
console.log('passaggi (distanza u · durata s): ' + passi.map(p => p[0].toFixed(1) + '·' + p[1].toFixed(2)).join('  '));
console.log(`vite header: ${vite.map(v => v.toFixed(2)).join(' · ') || '—'}`);
console.log(`durate pass: ${passDur.map(v => v.toFixed(2)).join(' · ') || '—'} (min ${minPass} · max ${maxPass})`);
if (vite.length < 2 || passDur.length < 6 || passi.length < 6 || !varie) { console.log('❌ SONDA CIECA: misure insufficienti'); process.exit(2); }

if (ROSSO) {
  const okA = vite.every(v => v <= 0.85), okB = fuori.length >= 1;/* nel verde ne basta uno per il rosso */
  const okC = preCross.concat(prePass).every(v => v === 0);
  const okD = resp.length >= 1 && resp.every(r => r.vx === 0);
  if (!okD) { console.log(`❌ PROVA DEL ROSSO (respinta): attesa vx=0, misurato ${JSON.stringify(resp)}`); process.exit(2); }
  if (okA && okB && okC) { console.log('✅ prova del rosso riuscita: testa troncata, passaggi a velocita sbagliata, caricamento negato'); process.exit(0); }
  console.log(`❌ PROVA DEL ROSSO FALLITA: vita ${vite.map(v => v.toFixed(2))} / minPass ${minPass} / pre ${preCross}/${prePass}`); process.exit(2);
}
let ko = false;
if (!vite.every(v => v >= 1.05 && v <= 1.35)) { console.log('❌ la vita del gesto header non e\' ~1,15s'); ko = true; }
if (fuori.length) { console.log(`❌ la durata del passaggio non scala con la distanza: ${fuori.map(p => p[0].toFixed(1) + ' u in ' + p[1].toFixed(2) + ' s').join(' · ')}`); ko = true; }
if (!(preCross.length && preCross.every(v => v >= 0.30))) { console.log('❌ il cross non carica prima del contatto'); ko = true; }
if (!(prePass.length && prePass.every(v => v >= 0.25))) { console.log('❌ il passaggio non carica prima del contatto'); ko = true; }
if (!(resp.length >= 1 && resp.every(r => r.vx < 0))) { console.log('❌ la respinta della parata non rientra in campo (vx>=0 o nessuna misura)'); ko = true; }
console.log(ko ? '' : '✅ finestra unica viva: testa intera, passaggi a velocita' + String.fromCharCode(39) + ' di famiglia');
process.exit(ko ? 2 : 0);
