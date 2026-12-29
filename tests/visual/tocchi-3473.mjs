#!/usr/bin/env node
/* [giri 3473-3475 · PO-3700/3702, Antonio 28/12 «cerca di ottimizzare le prestazioni il più possibile! spingi spingi spingi!»] GUARDIANO tocchi-3473 — il lavoro pesante
   non sta piu' dentro il tocco. Niente cronometri: si guarda DOVE cade il lavoro e che il risultato sia lo stesso, cosi' il giudizio non dipende dalla macchina.
     A (3473) schermata d'avvio con una carriera: audio e migrazione si preparano mentre aspetta, il salvataggio resta identico byte per byte;
     B (3474) sei scene aperte da un tocco vero: quando il tocco finisce la schermata dell'attesa c'e' gia' e la scena non e' ancora costruita; poi si costruisce, resta una
       sola attesa e alla chiusura non resta niente; una scena chiusa subito non si costruisce mai;
     C (3475) otto vestiti: a strisce e in un colpo danno la stessa trama punto per punto, e fra una giacca e l'altra il lavoro cede il passo almeno 6 volte.
   ROSSO (CPM_ROSSO=1: __CPM_NO_G3473/3474/3475): tutti e tre i bracci devono cadere.   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium npm run tocchi-3473 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', caduti = { A: 0, B: 0, C: 0 }; let br = 'A';
const ok = (c, m) => { if (!c) caduti[br]++; console.log((c ? '  ✓ ' : '  ✗ ') + br + ' ' + m); };
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(), browser = await launchBrowser(), errs = [];
const page = await browser.newPage({ viewport: { width: 384, height: 758 }, hasTouch: true, isMobile: true }); page.on('pageerror', e => errs.push(e.message)); await installCdnRoutes(page);
await page.addInitScript(([s, R]) => { if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', s); } window.__CPM_GLB = true;
  if (R) window.__CPM_NO_G3473 = window.__CPM_NO_G3474 = window.__CPM_NO_G3475 = 1; }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => /continua/i.test(document.body.innerText), null, { timeout: 60000 });
const prima = await page.evaluate(() => localStorage.getItem('cpm-v3'));
await page.waitForFunction(() => window.__CPM_W3473 && window.__CPM_W3473.migra > 0, null, { timeout: ROSSO ? 8000 : 30000 }).catch(() => {});
const a = await page.evaluate(() => ({ w: window.__CPM_W3473 || null, s: localStorage.getItem('cpm-v3') }));
ok(a.w && a.w.migra > 0, `carriera provata prima del tocco (${a.w ? 'audio ' + a.w.audio.toFixed(1) + ' ms, carriera ' + a.w.migra.toFixed(1) + ' ms' : 'mai partita'})`);
ok(a.s === prima, 'salvataggio non toccato dalla prova');

br = 'B';
await page.evaluate(() => { window.__nati = 0; const O = THREE.WebGLRenderer; const N = function (o) { window.__nati++; return new O(o); }; N.prototype = O.prototype; N.__v1029 = true; THREE.WebGLRenderer = N;
  const b = document.createElement('button'); b.id = 'apri'; b.textContent = 'apri'; b.style.cssText = 'position:fixed;left:0;bottom:0;width:120px;height:60px;z-index:100000'; document.body.appendChild(b);
  const el = document.createElement('div'); el.id = 'banco'; el.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(el);
  const h = React.createElement; const Banco = () => { const [q, setQ] = React.useState(null); window.__set = setQ; return q ? h('div', { key: q.n, style: { position: 'absolute', inset: 0 } }, h(q.C, q.p)) : null; }; ReactDOM.createRoot(el).render(h(Banco));
  /* il giudizio e' preso alla fine del tocco, quando React ha gia' eseguito gli effetti e lo schermo non si e' ancora ridisegnato */
  b.addEventListener('click', () => { const n0 = window.__nati; ReactDOM.flushSync(() => window.__set(window.__scena)); window.__fine = { nati: window.__nati - n0, attese: el.querySelectorAll('[data-att2756]').length }; }); });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, E = { avatarId: 3, heroNum: 9 };
const SCENE = { ParataCompleta198: { club: CLUB, ...E, nome: 'Marco Ferrante' }, GalaStage3D: { beat: 0, act: 0, avatarId: 3, seed: 7 }, UfficioStage862: { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }, FirmaStage1019: { club: CLUB, tipo: 'trasferimento', ...E, nome: 'Marco Ferrante' },
  SalaStampa1187: { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', eroe: 'Marco Ferrante' }, InfermeriaStage1018: { tipo: 'visita', club: CLUB, ...E, nome: 'Marco Ferrante' } };
for (const [C, p] of Object.entries(SCENE)) {
  const c = await page.evaluate(([C, p]) => { const f = (0, eval)(C); if (typeof f !== 'function') return false; window.__scena = { n: C, C: f, p }; window.__fine = null; return true; }, [C, p]);
  if (!c) { ok(false, C + ': non trovata'); continue; }
  const n0 = await page.evaluate(() => window.__nati); await page.locator('#apri').tap({ timeout: 30000 });
  await page.waitForFunction(() => !!window.__fine, null, { timeout: 60000 }); const f = await page.evaluate(() => window.__fine);
  await page.waitForFunction(n => window.__nati > n, n0, { timeout: 60000 }).catch(() => {}); await sleep(600);
  const d = await page.evaluate(n => ({ nati: window.__nati - n, tela: !!document.querySelector('#banco canvas'), att: document.querySelectorAll('#banco [data-att2756]').length }), n0);
  await page.evaluate(() => window.__set(null)); await sleep(500); const r = await page.evaluate(() => document.querySelectorAll('#banco canvas,#banco [data-att2756]').length);
  ok(f.nati === 0 && f.attese === 1, `${C}: a fine tocco attesa a schermo ${f.attese}, scene gia' costruite ${f.nati}`);
  ok(d.nati === 1 && d.tela && d.att <= 1 && r === 0, `${C}: poi costruita una volta (${d.nati}), attese ${d.att}, dopo la chiusura restano ${r}`);
}
const s = await page.evaluate(async () => { const n0 = window.__nati, W = { ...window.__CPM_S3474 }; ReactDOM.flushSync(() => window.__set({ ...window.__scena, n: 'subito' })); ReactDOM.flushSync(() => window.__set(null)); await new Promise(r => setTimeout(r, 1200));
  return { nati: window.__nati - n0, ann: window.__CPM_S3474.annullate - W.annullate, resti: document.querySelectorAll('#banco canvas,#banco [data-att2756]').length }; });
ok(s.nati === 0 && s.ann === 1 && s.resti === 0, `chiusa nello stesso istante: scene costruite ${s.nati}, annullate ${s.ann}, resti ${s.resti}`);

br = 'C';
const T = await page.evaluate(async (R) => { const pkg = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'), out = [];
  const ABITI = [['giacca', { shirt: '#8a1c2b', c2: '#f2d14b' }], ['tuta', { shirt: '#8a1c2b', c2: '#f2d14b' }], ...['giacca', 'giubbotto', 'felpa', 'maglione', 'camice', 'polo'].map(k => ['tuta', { stile: k, shirt: '#24507a', c2: '#e9e2d4', camicia: '#ffffff', cravatta: '#5c1a26', pantaloni: '#1f2937', scarpe: '#111111' }])];
  const fai = (abito, club, no) => { window.__CPM_NO_G3475 = no ? 1 : undefined; const K = kitCG489(new Map()), av = corpoCG23(pkg, { shirt: '#8a1c2b', shorts: '#ffffff', socks: '#8a1c2b', altezza: 1.8 });
    K._applyHyperKit(av, { shirt: '#8a1c2b', shorts: '#ffffff', socks: '#8a1c2b', shoes: '#111111', pattern: 'solid' }, null); const g = K._vesti573g(av, abito, club); let n = 0; while (!g.next().done) n++; const tr = [];
    av.traverse(o => { if (!o.isMesh) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { let h = 5381; const im = m && m.map && m.map.image; if (im && im.width) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const D = x.getImageData(0, 0, c.width, c.height).data; for (let i = 0; i < D.length; i++) h = (Math.imul(h, 33) ^ D[i]) | 0; tr.push(m.name + ':' + im.width + ':' + h); } } }); return [n, tr.join('|'), tr.length]; };
  for (const [abito, club] of ABITI) { const v = fai(abito, club, R), r = fai(abito, club, true); out.push({ nome: abito + '/' + (club.stile || '-'), v: v[0], r: r[0], tr: v[2], uguali: v[1] === r[1] }); }
  return out; }, ROSSO);
for (const t of T) console.log(`    ${t.nome}: soste ${t.r} → ${t.v}, ${t.tr} trame ${t.uguali ? 'identiche' : 'DIVERSE'}`);
ok(T.length === 8 && T.every(t => t.uguali && t.tr > 3), 'trame identiche nei due modi');
ok(T.filter(t => t.v - t.r >= 6).length >= 7, `il lavoro cede il passo (${T.map(t => t.v - t.r).join(' ')} soste in piu')`);
await browser.close(); srv.close();
if (errs.length) console.log('  errori di pagina: ' + errs.slice(0, 3).join(' | '));
const tot = caduti.A + caduti.B + caduti.C + errs.length;
if (ROSSO) { const bene = caduti.A && caduti.B && caduti.C; console.log(`\ntocchi-3473 [giri spenti]: bocciati A ${caduti.A} · B ${caduti.B} · C ${caduti.C} → ${bene ? 'PROVA DEL ROSSO RIUSCITA' : 'PROVA DEL ROSSO FALLITA'}`); process.exit(bene ? 1 : 0); }
console.log(`\ntocchi-3473: ${tot ? 'ROSSO' : 'VERDE'}`); process.exit(tot ? 1 : 0);
