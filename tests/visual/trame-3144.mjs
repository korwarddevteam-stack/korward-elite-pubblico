#!/usr/bin/env node
/* [giro 3144 · PO-3371] GUARDIANO delle tele grandi fuori dalla scheda grafica (_sfratta3144, src/12).
   Percorso: carriera → «Gioca la partita» → ingresso saltato → highlights forzati a ciclo (corpi 3D ACCESI, notte, telefono 412x915).
   Il limite d'ozio si accorcia a IDLE ms (__CPM_IDLE3144, solo cpmtest) perche' una finestra di banco non dura 20 s per trama; la verifica
   pixel (__CPM_VER3144) disegna ogni trama in un bersaglio 512x512 prima di toglierla e dopo che e' tornata sulla scheda; alla fine
   __CPM_VER3144F forza la seconda lettura anche sulle trame non ancora tornate.
   VERDE: almeno MIN_T trame tolte e almeno MIN_MB MB tolti · almeno MIN_T trame confrontate · 0 diverse · 0 nere · mai piu' di MAXF
          ricaricate nello stesso fotogramma · nessun errore di pagina.
   ROSSO (CPM_ROSSO3144=1 → __CPM_NO_G3144, il gioco di prima): il guardiano DEVE uscire rosso (nessuna trama tolta).
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node trame-3144.mjs   (CPM_FIN=40000 · CPM_IDLE=8000) — soglie: non si abbassano. */
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FIN = +(process.env.CPM_FIN || 40000), IDLE = +(process.env.CPM_IDLE || 8000), ROSSO = process.env.CPM_ROSSO3144 === '1';
const MIN_T = 10, MIN_MB = 15, MAXF = 3;
const fase = (p) => p.evaluate(() => { try { return window.__CPM_PHASE ? window.__CPM_PHASE() : null; } catch (e) { return null; } }).catch(() => null);
async function finoA(p) {
  const t0 = Date.now();
  while (Date.now() - t0 < 300000) { const f = await fase(p); if (f === 'playing' || (f && /^hl_/.test(f))) return true;
    if (f === 'walkout') { await p.evaluate(() => { const b = document.querySelector('[data-cpm="salta-ingresso-v2"]'); if (b && !window.__s547) { window.__s547 = 1; b.click(); } }); await sleep(500); continue; }
    await p.evaluate(() => { try { const C = window.__CPM_CAREER; if (C && C.dismiss) C.dismiss(); } catch (e) {} const B = [...document.querySelectorAll('button')].filter(x => x.offsetParent && /^(Vedi le formazioni|Gioca la partita|Ingresso in campo|Continua|Avanti|Vai in campo|In campo|Entra in campo|Chiudi|OK|Ok|Siamo pronti)/i.test((x.textContent || '').trim()) && !/Salta/i.test(x.textContent || '')); if (B[0]) B[0].click(); });
    await sleep(600); }
  return false;
}
const GI = [3, 21, 44, 62, 87, 105, 128, 150];
async function scene(p, ms, ogni = 5000) { const t0 = Date.now(); let k = 0;
  while (Date.now() - t0 < ms) { await p.evaluate((gi) => { try { window.__CPM_FORCE_SIT(gi, false); } catch (e) {} }, GI[k++ % GI.length]).catch(() => {});
    const t1 = Date.now(); while (Date.now() - t1 < ogni && Date.now() - t0 < ms) await sleep(1000); } }
const init = { __CPM_PRESENT: 1, __CPM_T196ON: 1, __CPM_TOD: 'night', __CPM_IDLE3144: IDLE, __CPM_VER3144: 1, ...(ROSSO ? { __CPM_NO_G3144: 1 } : {}) };
const A = await apriCarriera166({ vp: { width: 412, height: 915 }, mobile: true, init, glb: true, nome: 'Trame Tremila' }); const p = A.page;
const errori = []; p.on('pageerror', (e) => errori.push(String(e).slice(0, 160)));
let W = null, err = null;
try {
  await apriPrompt166(p);
  await p.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="partita23"] button')].find(x => /^Gioca la partita/.test((x.textContent || '').trim())); if (b) b.click(); });
  if (!(await finoA(p))) throw new Error('partita non raggiunta');
  await scene(p, FIN);
  await p.evaluate(() => { window.__CPM_VER3144F = 1; }); await scene(p, 4000, 4000);
  W = await p.evaluate(() => window.__CPM_V3144 || null);
} catch (e) { err = String(e && e.message || e); }
await A.b.close().catch(() => {}); try { A.srv.close(); } catch (e) {}
const ko = [];
if (err) ko.push('non giudicato: ' + err);
else if (!W) ko.push('testimone __CPM_V3144 assente: nessuna trama mai registrata');
else {
  if (W.tolti < MIN_T) ko.push(`trame tolte ${W.tolti} < ${MIN_T}`);
  if (W.mb < MIN_MB) ko.push(`MB tolti ${W.mb.toFixed(1)} < ${MIN_MB}`);
  if ((W.uguali | 0) + (W.diversi | 0) < MIN_T) ko.push(`trame confrontate ${(W.uguali | 0) + (W.diversi | 0)} < ${MIN_T}`);
  if (W.diversi) ko.push(`trame diverse dopo il ritorno: ${W.diversi}`);
  if (W.neri) ko.push(`trame nere dopo il ritorno: ${W.neri}`);
  if ((W.maxF | 0) > MAXF) ko.push(`ricaricate nello stesso fotogramma: ${W.maxF} > ${MAXF}`);
}
if (errori.length) ko.push('errori di pagina: ' + errori.slice(0, 3).join(' | '));
console.log(JSON.stringify({ braccio: ROSSO ? 'rosso' : 'verde', idle: IDLE, fin: FIN, W: W && { tolti: W.tolti, mb: +(W.mb || 0).toFixed(1), ricaricati: W.ricaricati, uguali: W.uguali | 0, diversi: W.diversi | 0, neri: W.neri | 0, maxF: W.maxF | 0 } }));
if (ROSSO) { if (ko.length && !err) { console.log('✅ trame-3144 ROSSO come atteso: ' + ko.join(' · ')); process.exit(0); } console.log('❌ trame-3144 braccio rosso NON rosso' + (err ? ' (non giudicato: ' + err + ')' : '')); process.exit(1); }
if (ko.length) { console.log('❌ trame-3144: ' + ko.join(' · ')); process.exit(1); }
console.log('✅ trame-3144 verde'); process.exit(0);
