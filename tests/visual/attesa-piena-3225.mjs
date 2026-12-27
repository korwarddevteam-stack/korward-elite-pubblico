#!/usr/bin/env node
/* [giro 3225 · PO-3452] L'ATTESA DI UNA SCENA 3D RIEMPIE IL SUO RIQUADRO. Difetto visto dal robot giocatore sulla 7.999.771 (384x758): all'apertura della riunione tecnica
   lo stadio dell'attesa era una scheda larga meta' schermo in mezzo al nero, coi testi del mister gia' sotto.
   COME MISURA: con la grafica che vede chi gioca (__CPM_G2794, sul banco e' spenta) si monta la riunione vera e si fotografa la sua attesa; poi la stessa attesa in riquadri alti
   230, 340, 510, 640 e 758 px, e la schermata coi modelli in arrivo (barra) a 340 e 510. Conta i punti del colore di fondo della pagina (scarto <= 4): «vuoto» = quota sull'intero riquadro, «bordo» = quota nelle due fasce laterali di 24 px.
     VERDE  vuoto <= 12% e bordo <= 25% ovunque (le tribune scure ne hanno qualcuno di loro; coi modelli in arrivo il velo in basso e' piu' fitto, sotto i testi: 40% e 45%, misurato 29 e 33 contro 62 e 100);  ROSSO (__CPM_NO_G3225) la riunione e almeno altri tre riquadri bocciano.
   Uso: node attesa-piena-3225.mjs · foto in out/attesa-piena-3225/ (~20 s) */
import fs from 'node:fs'; import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/attesa-piena-3225/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser(), ALTI = [230, 340, 510, 640, 758];
function misura(buf, fondo) { const p = PNG.sync.read(buf), w = p.width, F = 24; let n = 0, nb = 0; for (let y = 0; y < p.height; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (Math.abs(p.data[i] - fondo[0]) <= 4 && Math.abs(p.data[i + 1] - fondo[1]) <= 4 && Math.abs(p.data[i + 2] - fondo[2]) <= 4) { n++; if (x < F || x >= w - F) nb++; } } return { vuoto: Math.round(1000 * n / (w * p.height)) / 10, bordo: Math.round(1000 * nb / (2 * F * p.height)) / 10 }; }
async function braccio(rosso) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await x.newPage(), err = []; await installCdnRoutes(x); p.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await p.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_TETTO1050: 90000 }, r ? { __CPM_NO_G3225: 1 } : {}); }, rosso);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => typeof _schermo2756 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const fondo = await p.evaluate(() => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = TINTE.bg; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); });
  const R = [], scatta = async (nome, clip) => { const f = await p.screenshot({ clip }); fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${nome}.png`, f); R.push({ nome, h: Math.round(clip.height), ...misura(f, fondo) }); };
  /* la riunione vera: la sua attesa c'e' da quando nasce la tela */
  await p.evaluate(s => { const pl = s.player || s, md = pl.calendar.find(m => !m.played) || pl.calendar[0], opp = getLeagueClubs(pl).find(c => c.id === md.opponentId) || getLeagueClubs(pl)[0]; DI2797.player = pl; const ld = document.getElementById('ld'); if (ld) ld.style.setProperty('display', 'none', 'important');/* la schermata d'avvio sfuma ancora: velava la foto */ document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'riu'; document.body.appendChild(el); window.__R3225 = ReactDOM.createRoot(el); window.__R3225.render(React.createElement(Riunione2789, { player: pl, dati: () => dati2789(pl, md, opp, { tipo: 'big', etichetta: 'Big match' }, null), onFine() {} })); }, save);
  const q = await p.waitForFunction(() => { const d = document.querySelector('[data-cpm="riunione2789"] [data-att2756]'); if (!d) return null; const r = d.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; }, null, { timeout: 60000, polling: 50 }).then(h => h.jsonValue(), () => null);
  if (q) await scatta('riunione', q); await p.evaluate(() => { window.__R3225.unmount(); });
  for (const h of ALTI) { await p.evaluate(h => { document.querySelectorAll('.r3225').forEach(e => e.remove()); const e = document.createElement('div'), c = document.createElement('canvas'); e.className = 'r3225'; e.style.cssText = `position:fixed;left:0;top:0;width:384px;height:${h}px;z-index:99999`; c.style.cssText = 'width:100%;height:100%;display:block'; e.appendChild(c); document.body.appendChild(e); _schermo2756(c); }, h); await sleep(300); await scatta('alto-' + h, { x: 0, y: 0, width: 384, height: h }); }
  /* la schermata che precede: i modelli non sono ancora arrivati (barra e percentuale) */
  for (const h of [340, 510]) { await p.evaluate(h => { document.querySelectorAll('.r3225').forEach(e => e.remove()); const e = document.createElement('div'); e.className = 'r3225'; e.style.cssText = `position:fixed;left:0;top:0;width:384px;height:${h}px;z-index:99999`; document.body.appendChild(e); copri233(e, ['./assets/mai.glb'], new Promise(() => {}), 'ritiro'); }, h); await p.waitForFunction(() => document.querySelector('.r3225 [data-att1175a]'), null, { timeout: 8000 }).catch(() => {}); await sleep(200); await scatta('modelli-' + h, { x: 0, y: 0, width: 384, height: h }); }
  await x.close(); return { R, err }; }
const [V, K] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const male = r => /^modelli/.test(r.nome) ? r.vuoto > 40 || r.bordo > 45 : r.vuoto > 12 || r.bordo > 25, riga = r => `${r.nome}${r.nome === 'riunione' ? ' (' + r.h + ' px)' : ''} vuoto ${r.vuoto}% bordo ${r.bordo}%`;
console.log('  verde: ' + V.R.map(riga).join(' · ')); console.log('  rosso: ' + K.R.map(riga).join(' · '));
const ko = []; for (const [n, A] of [['verde', V], ['rosso', K]]) if (A.R.length !== ALTI.length + 3) ko.push(`${n} NON GIUDICATO: attesa della riunione mai comparsa`);
if (V.R.some(male)) ko.push('verde: ' + V.R.filter(male).map(riga).join(', ')); if (V.err.length) ko.push('errori di pagina: ' + V.err[0]);
if (!K.R.some(r => r.nome === 'riunione' && male(r)) || K.R.filter(male).length < 4) ko.push('il rosso non boccia');
console.log(ko.length ? '❌ attesa-piena-3225: ' + ko.join(' · ') : '✅ attesa-piena-3225'); process.exit(ko.length ? 1 : 0);
