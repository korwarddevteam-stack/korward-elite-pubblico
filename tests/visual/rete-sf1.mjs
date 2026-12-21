#!/usr/bin/env node
/* [scene fuori partita · pezzo SF1, Antonio 21/12 «Mi raccomando alla credibilita' del gioco e soprattutto degli highlights e scene 3D»]
   GUARDIANO: LA RETE DEL CENTRO SPORTIVO NELLA SCENA DEL MISTER A BORDO CAMPO (BordoCampoStage876).
   La scena si monta nel suo riquadro vero (412 x 46% di 915 = 421 px, come in BordoCampo876), corpi accesi.
   VERDE: maglia della rete <= 0,2 m (una recinzione vera), almeno 30 pali e il corrimano (testimone __CPM_RETESF1), nessun errore di pagina.
   (Una misura sulla foto e' stata provata e tolta: la fascia della rete e' piena di chiome e panchina, non separa i due bracci.)
   ROSSO (window.__CPM_NO_GSF1 = la rete di prima, maglie da 2 m a X) deve fallire.
   Foto: out/rete-sf1/{verde,rosso}.png (412 px). CPM_SOLO=verde|rosso per un braccio solo. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/rete-sf1/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'provasf1', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const MAGLIA_MAX = 0.2, PALI_MIN = 30;
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message || e).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_GSF1 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(c => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'bancosf1';
    el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:421px;overflow:hidden;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(BordoCampoStage876, { club: c, coachName: 'Rinaldi' })); }, CLUB);
  await page.waitForFunction(() => window.__CPM_BC876W && window.__CPM_BC876W.pronta, null, { timeout: 90000 }).catch(() => {});
  await page.waitForFunction(() => window.__CPM_BC876W && window.__CPM_BC876W.fine, null, { timeout: 120000 }).catch(() => {});
  await sleep(600);
  const foto = new URL(`${rosso ? 'rosso' : 'verde'}.png`, OUT).pathname;
  await page.screenshot({ path: foto, clip: { x: 0, y: 0, width: 412, height: 421 } });
  const T = await page.evaluate(() => window.__CPM_RETESF1 || null);
  await ctx.close(); return { T, errori, foto: foto.split('/').pop() };
}
const SOLO = process.env.CPM_SOLO || '';
const v = SOLO === 'rosso' ? null : await braccio(false), r = SOLO === 'verde' ? null : await braccio(true); await b.close(); srv.close();
const giudica = x => { const m = []; if (!x.T) m.push('testimone assente'); else { if (!(x.T.maglia <= MAGLIA_MAX)) m.push(`maglia ${x.T.maglia} m > ${MAGLIA_MAX}`); if (!(x.T.pali >= PALI_MIN)) m.push(`pali ${x.T.pali} < ${PALI_MIN}`); if (!x.T.corrimano) m.push('niente corrimano'); }
  if (x.errori.length) m.push('errori di pagina: ' + x.errori[0]); return m; };
let ok = true;
if (v) { const m = giudica(v); console.log('verde', JSON.stringify(v), m.length ? 'ROSSO: ' + m.join('; ') : 'VERDE'); if (m.length) ok = false; }
if (r) { const m = giudica(r); console.log('rosso', JSON.stringify(r), m.length ? 'ROSSO (atteso): ' + m.join('; ') : 'VERDE (NON atteso)'); if (!m.length) ok = false; }
console.log(ok ? 'ESITO: VERDE' : 'ESITO: ROSSO'); process.exit(ok ? 0 : 1);
