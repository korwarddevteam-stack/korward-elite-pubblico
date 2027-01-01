#!/usr/bin/env node
/* [giro 1859 · PO-2086] GUARDIANO «chi tira non esce di lato» — `npm run quadro-1859`.
   MISURATO (gi55 «Mezza rovesciata» fuori, telefono 384x758, camera del fotogramma DISEGNATO, testimone __CPM_G241W): dopo il calcio l'eroe
   finiva a -1,22 del semiquadro e restava fuori 32-36 fotogrammi, mentre ricadeva; la regia da sola lo teneva a -0,6.
   Qui la stessa scena (GLB acceso, orologio finto a passi di 33 ms), dal calcio a 2,6 s dopo, fuori e in gol.
   VERDE: su ogni scena l'eroe e' fuori dal quadro in non piu' di 2 fotogrammi. ROSSO (__CPM_NO_G1859): sul tiro fuori in almeno 10.
   [giro 2371] La scena di allora oggi tiene l'eroe in quadro anche senza la correzione (misurato: 0 fotogrammi fuori, anche spegnendo i giri dal
   1300 al 2400): nei due bracci la prova gira la camera di 1,2 semiquadri durante il tiro (__CPM_OST1859) e la correzione deve riportarlo dentro.
   «Non giudicato» (contatto non visto, passi mancanti, meno di 60 campioni, errore) = rosso.
   Uso: CPM_CHROME=… node quadro-1859.mjs · CPM_SOLO=verde|rosso · CPM_SCENE=gi:azione:wide|goal,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = (process.env.CPM_SCENE || '55:1:wide,55:1:goal').split(',');
const srv = await startServer(), port = srv.address().port;
/* [giro 3132 PO-3359] a volte l'orologio finto si ferma prima che la scelta parta e il calcio non arriva mai (contatto non visto, 0 passi): la scena
   si rifa', al piu' 3 volte e solo se non giudicata; un esito misurato non si ripete. */
async function scena(c, rosso) { let o; for (let i = 0; i < 3; i++) { o = await scena0(c, rosso); if (!o.err) break; console.log(`  (${rosso ? 'rosso' : 'verde'} ${c}: ${o.err}, rifaccio)`); } return o; }
async function scena0(c, rosso) {
  const [gi, az] = c.split(':').map(Number), gol = c.endsWith('goal'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { window.__CPM_REC241 = 1; window.__CPM_OST1859 = 1.2; if (r) window.__CPM_NO_G1859 = 1; window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([a, g]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = g ? 'success' : 'fail'; if (!g) window.__CPM_FORCE_KIND = 'wide'; window.__CPM_RESOLVE(a); }, [az, gol]);
    const R = []; let dopo = 0;
    for (let i = 0; i < 240 && dopo < 80; i++) { await page.clock.runFor(33);
      const r = await page.evaluate(() => { const h = window.__CPM_AV1029().find(q => q && q.proc && q.proc._isHero); if (!h) return null; const M = [];
        h.root.traverse(o => { if (!o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return; M.push(o); });
        M.sort((a, b) => b.geometry.attributes.position.count - a.geometry.attributes.position.count); if (!M[0]) return null;
        const y = re => { const b = M[0].skeleton.bones.find(b => re.test(b.name)); return b ? b.matrixWorld.elements[13] : null; };
        return { c: window.__CPM_CONT121.length, pe: y(/pelvis|hips/i), g: h._gName || null }; });
      if (r) { R.push(r); if (r.c) dopo++; } }
    const i0 = R.findIndex(r => r.c); if (i0 < 0 || dopo < 80) throw new Error('contatto non visto o passi ' + dopo);
    const W = await page.evaluate(() => (window.__CPM_G241W || []).filter(w => w.ph === 'hl_result'));
    if (W.length < 60) throw new Error('campioni della camera ' + W.length);
    o.n = W.length; o.fuori = W.filter(w => !(w.fi && w.ti)).length; o.ex = Math.max(...W.map(w => w.ex));
  } catch (e) { o.err = String(e.message).slice(0, 120); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const L = await Promise.all(SCENE.map(c => scena(c, br === 'rosso')));
  for (const o of L) console.log(`  ${br} scena ${o.c}: ` + (o.err ? 'NON GIUDICATA ' + o.err : `fuori dal quadro ${o.fuori} fotogrammi su ${o.n} · punto piu' lontano dal centro ${o.ex.toFixed(2)}`));
  const giud = L.every(o => !o.err), buoni = L.filter(o => !o.err && o.fuori <= 2).length, W = L.find(o => o.c.endsWith('wide'));
  const v = giud && (br === 'verde' ? buoni === L.length : !!W && W.fuori >= 10); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ${br === 'verde' ? `${buoni} scene su ${L.length} con chi tira sempre nel quadro` : `chi tira fuori dal quadro per ${W && W.fuori} fotogrammi (attesi almeno 10)`}`);
}
srv.close(); console.log(fin.join('\n')); console.log(ok ? '✅ quadro-1859 VERDE' : '❌ quadro-1859 ROSSO'); process.exit(ok ? 0 : 1);
