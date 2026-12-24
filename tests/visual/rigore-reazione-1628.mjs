#!/usr/bin/env node
/* [giri 1628-1629, PO-1855/1856 — rossi __CPM_NO_G1628 e __CPM_NO_G1629] GUARDIANO «DOPO IL TIRO IL PALLONE CADE, IL PORTIERE SI TUFFA
   SENZA SALTARE, CHI CALCIA REAGISCE», sui rigori e sulle punizioni dei compagni (stesso ramo della serie finale).
   Corpi accesi, telefono 384x758, orologio della pagina a passi di 50 ms: ogni misura e' in secondi della scena, non di parete.
   VERDE, per ogni scena:
     - 1,1 s dopo l'arrivo il pallone sta a terra (centro <= 0,40 u; col rosso restava appeso a 0,50, e a 1,80 sui tiri alti);
     - la radice del portiere non si alza da terra durante il volo (<= 0,05 u; col rosso 0,5-0,6 u, in piedi);
     - sulla parata, al contatto, una mano del portiere e' a meno di 0,75 u dal pallone;
     - dopo il tiro chi calcia suona braccia al cielo (gol) o mani alla testa (errore).
   ROSSO (i due interruttori insieme): in ogni scena almeno due delle misure giudicate falliscono e la reazione non c'e' mai.
   Uso: node rigore-reazione-1628.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, installCdnRoutes, openMatch, matchPhase, sleep } from './lib/harness.mjs';

const SOLO = process.env.CPM_SOLO || '';
const CASI = [['rigore', 'saved'], ['rigore', 'goal'], ['rigore', 'wide'], ['punizione', 'saved', 78, 44, 52], ['punizione', 'goal', 79, 56, 47]];
const srv = await startServer(); const port = srv.address().port;

async function braccio(rosso) {
  const b = await launchBrowser(); const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg);
  const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await pg.clock.install();
  await pg.addInitScript(r => { window.__CPM_GLB = true; if (r) { window.__CPM_NO_G1628 = 1; window.__CPM_NO_G1629 = 1; } }, rosso);
  await openMatch(pg, port, { name: 'Rig1628' });
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && (await matchPhase(pg)) !== 'playing') await sleep(400);
  await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {}); await sleep(2500);
  const out = [];
  for (const c of CASI) {
    for (let k = 0; k < 8; k++) { try { await pg.clock.pauseAt(new Date(await pg.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await pg.evaluate(q => { window.__CPM_G1628 = []; window.__CPM_PUN926 = []; return q[0] === 'rigore' ? window.__CPM_VIS204_FORCE(q[1]) : window.__CPM_VIS926_FORCE(q[1], q[2], q[3], q[4]); }, c);
    const S = []; let visto = false;
    for (let i = 0; i < 130; i++) {
      await pg.clock.runFor(50);
      const x = await pg.evaluate(pun => {
        const W = (pun ? window.__CPM_PUN926 : window.__CPM_G1628) || [], w = W[W.length - 1]; const v = !!document.querySelector('[data-cpm="visione204"]');
        if (!w) return { v, w: null };
        const p = pun ? { u: w.u, arr: 1.1 + w.fd, b: w.ball } : { u: w.u, arr: 0.85 + 0.5/* [giro 1685] anche sulla parata il pallone arriva a fine volo, alle mani (prima a 0,45) */, b: [w.x, w.y, w.z] };
        let gk = null; const gesti = [];
        for (const a of window.__CPM_AV1029()) { if (!a || !a.proc) continue; if (a._gName === 'cielo577' || a._gName === 'testa577') gesti.push(a._gName);
          if (!a._isGk || a.proc.position.x < 40) continue; const m = [];
          (a.visualRoot || a.root).traverse(n => { if (n.isBone && /^(hand_l|hand_r)$/.test(n.name)) { const e = n.matrixWorld.elements; m.push([e[12], e[13], e[14]]); } });
          gk = { y: a.proc.position.y, d: Math.min(...m.map(q => Math.hypot(q[0] - p.b[0], q[1] - p.b[1], q[2] - p.b[2]))) }; }
        return { v, w: p, gk, gesti };
      }, c[0] === 'punizione');
      if (x.v) visto = true; if (visto && !x.v) break; if (x.w && x.v) S.push(x);
    }
    out.push({ c, S }); await pg.clock.resume(); await sleep(1500);
  }
  await b.close(); return { errs, out };
}

function giudica(r, rosso) {
  let ok = !r.errs.length; if (r.errs.length) console.log('❌ errori in pagina: ' + r.errs.join(' | '));
  for (const { c, S } of r.out) {
    const nome = `${rosso ? 'rosso' : 'verde'} · ${c[0]} ${c[1]}`; const dopo = S.filter(s => s.w.u >= s.w.arr + 1.1), volo = S.filter(s => s.gk && s.w.u > 0.85 && s.w.u < s.w.arr + 0.2), cont = S.filter(s => s.gk && Math.abs(s.w.u - s.w.arr) <= 0.08);
    if (dopo.length < 3 || volo.length < 5 || !cont.length) { console.log(`❌ ${nome}: NON GIUDICATO (campioni dopo ${dopo.length}, volo ${volo.length}, contatto ${cont.length})`); ok = false; continue; }
    const y = Math.max(...dopo.slice(0, 3).map(s => s.w.b[1])), salto = Math.max(...volo.map(s => s.gk.y)), d = Math.min(...cont.map(s => s.gk.d)); const att = c[1] === 'goal' ? 'cielo577' : 'testa577'; const reaz = S.some(s => s.gesti.includes(att));
    const ko = []; if (y > 0.40) ko.push(`pallone appeso a ${y.toFixed(2)}`); if (salto > 0.05) ko.push(`portiere alzato di ${salto.toFixed(2)}`); if (c[1] === 'saved' && !(d < 0.75)) ko.push(`mani a ${d.toFixed(2)} dal pallone`); if (!reaz) ko.push('nessuna reazione');
    const pass = rosso ? (ko.length >= 2 && !reaz) : !ko.length; ok = ok && pass;
    console.log(`${pass ? '✅' : '❌'} ${nome}: pallone ${y.toFixed(2)} dopo 1,1 s · portiere +${salto.toFixed(2)} · mani-pallone ${d.toFixed(2)} · reazione ${reaz ? 'si' : 'no'}${ko.length ? ' · ' + ko.join('; ') : ''}`);
  }
  return ok;
}
const [v, r] = await Promise.all([SOLO === 'rosso' ? null : braccio(false), SOLO === 'verde' ? null : braccio(true)]);
srv.close(); const a = v ? giudica(v, false) : true, b = r ? giudica(r, true) : true;
console.log(a && b ? '✅ rigore-reazione-1628: VERDE' : `❌ rigore-reazione-1628: ROSSO (verde ${a}, prova del rosso ${b})`); process.exit(a && b ? 0 : 1);
