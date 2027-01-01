#!/usr/bin/env node
/* [giro 1857 · PO-2084] GUARDIANO «chi sbaglia il tiro atterra, non cade a scatto» — `npm run atterra-1857`.
   MISURATO (37 tiri fuori): quando il gesto di delusione parte col calcio ancora in saltello, il corpo calava di 0,24-0,30 u in un fotogramma
   da 33 ms e la punta del piede finiva sotto l'erba. Qui: tre conclusioni sbagliate (GLB acceso, orologio finto a passi di 33 ms), ossa dello
   scheletro DISEGNATO (la maglia visibile col piu' alto numero di vertici) da 0,3 s prima del calcio a 1,3 s dopo.
   VERDE: in ogni scena il bacino non cala mai piu' di 0,11 u in un passo e la punta non scende sotto -0,03 u.
   ROSSO (__CPM_NO_G1857): in almeno due scene il bacino cala di oltre 0,2 u in un passo.
   [giro 3508] Oggi il calcio finisce quasi sempre prima della delusione e il caso non capita piu' da solo (rosso su 9 scene: calo massimo 0,07 u;
   prova «non giudicata» perche' la delusione arrivava oltre 1,3 s): il gancio solo banco __CPM_MISS1857, uguale nei due bracci, la fa partire
   a un quarto del volo, col calcio ancora in saltello. Una scena non giudicata si rifa' una volta sola, poi e' rossa.
   «Non giudicato» (contatto non visto, meno di 40 passi, errore) = rosso.
   Uso: CPM_CHROME=… node atterra-1857.mjs · CPM_SOLO=verde|rosso · CPM_SCENE=gi:azione,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = (process.env.CPM_SCENE || '0:1,69:2,103:0').split(',');
const srv = await startServer(), port = srv.address().port;
async function scena(c, rosso) {
  const [gi, az] = c.split(':').map(Number), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { if (r) window.__CPM_NO_G1857 = 1; window.__CPM_MISS1857 = 0.25; window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(a => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'wide'; window.__CPM_RESOLVE(a); }, az);
    const R = []; let dopo = 0;
    for (let i = 0; i < 200 && dopo < 40; i++) { await page.clock.runFor(33);
      const r = await page.evaluate(() => { const h = window.__CPM_AV1029().find(q => q && q.proc && q.proc._isHero); if (!h) return null; const M = [];
        h.root.traverse(o => { if (!o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return; M.push(o); });
        M.sort((a, b) => b.geometry.attributes.position.count - a.geometry.attributes.position.count); if (!M[0]) return null;
        const y = re => { const b = M[0].skeleton.bones.find(b => re.test(b.name)); return b ? b.matrixWorld.elements[13] : null; };
        return { c: window.__CPM_CONT121.length, pe: y(/pelvis|hips/i), pu: Math.min(y(/^ball_l$/i), y(/^ball_r$/i)), g: h._gName || null }; });
      if (r) { R.push(r); if (r.c) dopo++; } }
    const i0 = R.findIndex(r => r.c); if (i0 < 0 || dopo < 40) throw new Error('contatto non visto o passi ' + dopo + ' · letti ' + R.length + ' · gesti ' + [...new Set(R.map(r => r.g))].join('>') + ' · fase ' + await page.evaluate(() => window.__CPM_PHASE()));
    const S = R.slice(Math.max(0, i0 - 10)); o.calo = 0; o.punta = 9;
    S.forEach((r, j) => { o.punta = Math.min(o.punta, r.pu); if (j && S[j - 1].pe - r.pe > o.calo) { o.calo = S[j - 1].pe - r.pe; o.g = S[j - 1].g + '→' + r.g; } });
    o.delusione = S.some(r => r.g === 'miss');
  } catch (e) { o.err = String(e.message).slice(0, 120); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const L = await Promise.all(SCENE.map(async c => { const o = await scena(c, br === 'rosso'); if (!o.err) return o; console.log(`  ${br} scena ${c} rifatta: ${o.err}`); return scena(c, br === 'rosso'); }));
  for (const o of L) console.log(`  ${br} scena ${o.c}: ` + (o.err ? 'NON GIUDICATA ' + o.err : `calo massimo ${o.calo.toFixed(3)} u (${o.g}) · punta piu' bassa ${o.punta.toFixed(3)}`));
  const giud = L.every(o => !o.err && o.delusione); const buoni = L.filter(o => !o.err && o.calo <= 0.11 && o.punta >= -0.03).length, scatti = L.filter(o => !o.err && o.calo > 0.2).length;
  const v = giud && (br === 'verde' ? buoni === L.length : scatti >= 2); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ${br === 'verde' ? `${buoni} scene su ${L.length} senza scatto e col piede sul prato` : `scatto in ${scatti} scene su ${L.length} (attese almeno 2)`}`);
}
srv.close(); console.log(fin.join('\n')); console.log(ok ? '✅ atterra-1857 VERDE' : '❌ atterra-1857 ROSSO'); process.exit(ok ? 0 : 1);
