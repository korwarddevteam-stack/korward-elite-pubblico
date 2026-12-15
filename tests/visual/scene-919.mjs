#!/usr/bin/env node
/* [PO-1119 · giro 997] GUARDIANO: la foto di squadra del ritiro non mette in posa un compagno infortunato.
   P  puro: per 60 club con tre infortunati a mano, disponibili919 (= la lista che usa la foto) non li contiene.
   S  ritiro vero (412x915): i compagni infortunati nel salvataggio NON compaiono fra i corpi della scena (uomini[].o.nome); senza infortunati compaiono (sonda non cieca).
   ST statico: src/18 _nomi489 passa da disponibili919.
   ROSSO (CPM_PROVA_ROSSO=1): __CPM_NO_G919 -> la foto torna alla rosa intera: devono cadere P e S. */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, SAVE489 } from './misura-489.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO; const KO = { P: [], S: [], ST: [] };
const s18 = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
if (!/disponibili919\(ros,player\)/.test(s18)) KO.ST.push('_nomi489 non passa da disponibili919');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const VP = { viewport: { width: 412, height: 915 } };
const rosso = ROSSO ? { __CPM_NO_G919: true } : {};
/* P + elenco della rosa (pagina di servizio) */
let A = await apriRitiro(b, port, { __CPM_GLB: false, ...rosso }, VP);
await sleep(1500);
const P = await A.page.evaluate(() => { const ko = []; let n = 0; const D = window.__CPM_DISP918;
  for (const c of CLUBS.filter(c => c && c.id && c.lg).slice(0, 60)) { const ros = generateTeamRoster(c, 6); const base = ros.slice(1, 12).map(q => q.name); const f = [base[0], base[3], base[6]];
    const st = { v: 1, club: String(c.id), s: 6, g: {} }; ros.forEach(q => { st.g[q.name] = { c: 100, r: 1, i: null }; }); f.forEach(nm => { st.g[nm].i = { tipo: 'stiramento', sett: 4, tot: 4, s: 6, w: 3 }; });
    const out = D.foto(ros, { club: c, season: 6, statoRosa911: st }).map(q => q.name); n++; if (f.some(nm => out.includes(nm))) ko.push(c.id + ': ' + f.filter(nm => out.includes(nm)).join(',')); }
  return { ko: ko.slice(0, 6), nko: ko.length, n }; });
console.log(`  P: ${P.n} club · errori ${P.nko}`); KO.P.push(...P.ko);
const ros = await A.page.evaluate((cl) => generateTeamRoster(cl, 6).map(q => q.name), SAVE489.player.club); await A.ctx.close();
/* S */
const names = async (save) => { const R = await apriRitiro(b, port, { __CPM_GLB: true, ...rosso }, VP, save); await attendiPronta(R.page);
  const n = await R.page.evaluate(() => { const D = window.__CPM_R481_DBG; return D ? D.uomini.map(u => u.o && u.o.nome).filter(Boolean) : []; }); await R.ctx.close(); return n; };
const libera = await names(SAVE489); const comp = ros.slice(1, 12).filter(x => libera.includes(x));
const ferit = comp.slice(0, 2);
const st = { v: 1, club: String(SAVE489.player.club.id), s: 6, g: {} }; ros.forEach(x => { st.g[x] = { c: 100, r: 1, i: null }; }); ferit.forEach(x => { st.g[x].i = { tipo: 'stiramento', sett: 4, tot: 4, s: 6, w: 1 }; });
const dopo = await names({ ...SAVE489, player: { ...SAVE489.player, statoRosa911: st } });
console.log(`  S: in posa senza infortuni ${libera.length} (compagni ${comp.length}) · infortunati ${ferit.join(', ')} · in posa dopo ${dopo.length}`);
if (comp.length < 4 || ferit.length < 2) KO.S.push('foto senza compagni (sonda cieca)'); const dentro = ferit.filter(x => dopo.includes(x)); if (dentro.length) KO.S.push('in posa infortunati: ' + dentro.join(', '));
if (dopo.length < libera.length - 0) KO.S.push('foto con meno corpi: ' + dopo.length + ' contro ' + libera.length);
await b.close(); srv.close();
for (const [k, v] of Object.entries(KO)) if (v.length) console.log(`  ✗ ${k} ${v.length} — ` + v.slice(0, 6).join(' | '));
let ok;
if (ROSSO) { ok = KO.P.length > 0 && KO.S.some(x => /in posa infortunati/.test(x)); console.log(ok ? 'ROSSO ATTESO OK: senza la regola cadono P e S' : 'ROSSO NON RIUSCITO'); }
else { ok = Object.values(KO).every(v => !v.length); console.log(ok ? 'scene-919 VERDE: la foto di squadra non mette in posa infortunati' : 'scene-919 ROSSO'); }
process.exit(ok ? 0 : 1);
