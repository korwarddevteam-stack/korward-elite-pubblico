#!/usr/bin/env node
/* GUARDIANO scatto-1591 — giro 1591, PO-1818 (Antonio 23/12 19:57 «mi raccomando alle scene 3D, al movimento del braccio e relativa
   posizione umana, in molte scene sembrano contorcersi»). Quando un gesto ne segue un altro sullo stesso corpo (tiro e subito il
   disappunto) il nuovo nasceva a peso pieno e il mixer fondeva le due clip a meta' nello stesso fotogramma: le braccia scattavano di
   82-114 gradi in un fotogramma contro 10-20 in quelli vicini. Ora il nuovo entra in rampa mentre il vecchio sfuma (src/12, _gIn1591,
   rosso __CPM_NO_G1591).
   Misura nella pagina, ossa dello scheletro VISIBILE dell'eroe (il primo osso trovato da traverse() e' di uno scheletro nascosto e
   fermo): a ogni fotogramma la rotazione piu' grande di omero e avambraccio (sinistro e destro) rispetto al corpo. A ogni cambio di
   clip del gesto con un gesto gia' in corso: «picco» = rotazione nel fotogramma del cambio / la piu' grande fra quella del fotogramma
   prima e quella del fotogramma dopo (almeno 5 gradi). Uno scatto e' un picco isolato, una dissolvenza no.
   Partita vera (salvataggio S12, ruolo attaccante, pilota che tira, tramonto, corpi accesi), seme CPM_SEMI (default 123), primi
   CPM_MAXHL highlight (default 2).
   Poi, nei 0,45 s di scena dopo il cambio, la velocita' piu' alta di quelle ossa in gradi al secondo di SCENA (non per fotogramma:
   al banco un fotogramma dura 0,05 s, sul telefono 0,017). Dopo il ritocco chiesto dal coordinatore la dissolvenza dura 0,28 s con
   partenza e arrivo morbidi: misurato verde 916 gradi/s (41-46 gradi ogni 0,05 s), rosso 2281 (114 in un fotogramma), corsa
   normale vicina ~450-500.
   VERDE: almeno un cambio giudicato, picco massimo <= 2,5 e velocita' <= 1300. ROSSO (__CPM_NO_G1591): picco oltre il limite del verde (prima >= 4: dal 25/12 il calcio che precede e' piu' veloce e il rapporto fa 3,0-3,6, lo scatto resta di 106-118 gradi) e velocita' >= 1800. Senza cambi = non giudicato
   = rosso. Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node scatto-1591.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1)
   [giro 1694 · PO-1921] RIPARATO: il seme 123 non da' piu' il tiro seguito dal disappunto nei primi highlight e il braccio rosso finiva
   a picco 3,91 (sotto 4): il guardiano usciva rosso sul treno. Ora al banco, una pagina per braccio: le scene CPM_SCENE (gi:azione:esito,
   default gi0 «Tiro angolato» fallito, gi8 «Tiro di potenza» fallito, di nuovo gi0) danno il cambio kick → miss sull'eroe; stessa misura
   di prima. Misurato: verde picco 0,57 e 1113 gradi/s, rosso 4,83 e 2706. Durata ~2 minuti.
   [giro 3085 · PO-3312] RIPARATO: fra il calcio e il disappunto il nome del gesto ora resta vuoto per un fotogramma mentre il vecchio e' ancora in
   corsa (peso 0,77): la sonda pretendeva il nome nel fotogramma prima e non vedeva nessun cambio. Ora conta il peso del vecchio nel fotogramma prima. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = [0], SCENE = (process.env.CPM_SCENE || '0:0:fail,8:0:fail,0:0:fail').split(',').map(x => x.split(':').map((v, i) => i < 2 ? +v : v));
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd; pl.position = 'Attaccante';
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'dusk';
    if (r) window.__CPM_NO_G1591 = window.__CPM_NO_G2314 = window.__CPM_NO_G2316 = window.__CPM_NO_G2271B = window.__CPM_NO_G2272 = 1; /* i giri 2316 e 2271 tolgono da soli una parte dello stesso scatto: nel rosso si spengono */
    const W = window.__CPM_G1591 = { n: 0, cambi: [] }; let prev = null, act = null, gn = null, pend = null, lastJ = 0, pesoP = 0;
    const giro = () => { requestAnimationFrame(giro); try { const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return;
      const a = AV.find(x => x && x.proc && x.proc._isHero); if (!a || !a.root) return; const r = a.root;
      const B = r.userData._b1591 || (r.userData._b1591 = (() => { const o = {}; let sk = null; r.traverseVisible(x => { if (!sk && x.isSkinnedMesh && x.skeleton) sk = x.skeleton; }); if (sk) sk.bones.forEach(x => { if (/^(upperarm|lowerarm)_[lr]$/.test(x.name)) o[x.name] = x; }); return o; })());
      const nomi = ['upperarm_l', 'lowerarm_l', 'upperarm_r', 'lowerarm_r']; if (!nomi.every(k => B[k])) return; r.updateMatrixWorld(true);
      const qR = r.getWorldQuaternion(new THREE.Quaternion()).normalize().invert(), cur = nomi.map(k => qR.clone().multiply(B[k].getWorldQuaternion(new THREE.Quaternion()).normalize()));
      let j = 0; if (prev) for (let i = 0; i < 4; i++) j = Math.max(j, cur[i].angleTo(prev[i]) * 57.2958); prev = cur; W.n++;
      const T = +window.__CPM_SCENET || 0, dT = T - (W.t0 || T); W.t0 = T;
      if (pend) { if (pend.dopo == null) { pend.dopo = +j.toFixed(1); pend.picco = +(pend.j / Math.max(5, pend.prima, pend.dopo)).toFixed(2); }
        if (dT > 0.005) { pend.vel = Math.max(pend.vel || 0, Math.round(j / dT)); pend.seq.push(Math.round(j)); }
        if (T - pend.T >= 0.45) { W.cambi.push(pend); pend = null; } }
      const nAct = a._gAct || null; if (nAct !== act) { if (act && gn && a._gName && pesoP > 0.5) { if (pend) W.cambi.push(pend); pend = { da: gn, a: a._gName, j: +j.toFixed(1), prima: +lastJ.toFixed(1), T, seq: [Math.round(j)], vel: dT > 0.005 ? Math.round(j / dT) : 0 }; }; act = nAct; }
      if (a._gName) gn = a._gName; else if ((a._gw || 0) < 0.05) gn = null; pesoP = a._gw || 0; lastJ = j; } catch (e) { W.err = String(e && e.message || e); } };
    requestAnimationFrame(giro); }, [sv, rosso]);
  await openMatch(page, srv.address().port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0); let hl = 0, W = {};
  for (const [gi, ak, es] of SCENE) { hl++;
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await scena()) - s0 < 1.6) await sleep(80); }
    await page.mouse.click(206, 560).catch(() => {});
    await page.evaluate(e => { window.__CPM_FORCE_OUTCOME = e; }, es);
    await page.evaluate(k => window.__CPM_RESOLVE(k), ak).catch(() => {});
    { const c0 = await scena(), t0 = Date.now(); while ((await scena()) - c0 < 4.5 && Date.now() - t0 < 120000) await sleep(150); } }
  W = await page.evaluate(() => window.__CPM_G1591 || {}).catch(() => ({}));
  await ctx.close().catch(() => {});
  return { sd, hl, W, errori };
}
function braccio(rosso) { return (async () => { const cambi = []; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  cambi.push(...(r.W.cambi || [])); if (r.W.err) console.log('errore sonda', r.W.err); }
  const nome = rosso ? 'ROSSO' : 'VERDE', mx = cambi.reduce((m, c) => Math.max(m, c.picco), 0);
  console.log(`${nome}: highlight ${hl} · errori ${err} · cambi di gesto ${cambi.length} ${JSON.stringify(cambi)}`);
  const vel = cambi.reduce((m, c) => Math.max(m, c.vel || 0), 0); console.log(`${nome}: velocita' massima delle braccia nei 0,45 s dopo il cambio ${vel} gradi/s di scena`);
  const ok = rosso ? (mx > 2.5 && vel >= 1800) : (cambi.length >= 1 && mx <= 2.5 && vel <= 1300);
  console.log(`${nome}: picco massimo ${mx} → ${ok ? 'come atteso' : (!cambi.length ? 'NON GIUDICATO: nessun cambio di gesto' : (rosso ? 'il rosso non si vede' : 'scatto fra due gesti'))}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ scatto-1591 VERDE (verde col verde, rosso col rosso)' : '❌ scatto-1591 ROSSO');
process.exit(ok ? 0 : 1);
