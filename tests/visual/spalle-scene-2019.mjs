#!/usr/bin/env node
/* [giro 2019 · PO-2246, Antonio 24/12 «Occhio alle spalle, devono essere larghe il giusto come negli highlights in tutte le scene 3D»]
   GUARDIANO NON-gate, corpi accesi: UNA MISURA E UN RIFERIMENTO SOLI per le spalle in tutte le scene 3D fuori dalla partita.
   Riferimento = gli highlight (misurati con la stessa __misura146: 6 corpi in lettura e l'eroe nel gesto):
     Sj/Aj  spalle/anche alle articolazioni      2,34-2,40
     qS/Aj  quota delle spalle sotto il collo   −0,44..−0,52 (nel gesto −0,52)
     spiovV inclinazione visibile della linea     15-20 gradi
   Il difetto: ossa larghe uguali, ma spalle cadenti (−0,68..−0,97, 31-44 gradi) = spalle a bottiglia che si leggono strette.
   Soglie: Sj/Aj in [2,30 · 2,65] (la fascia di spalle-146; presentatrice del gala' e folla della parata, che ha donne: da 2,05) ·
   qS/Aj >= −0,56 · spiovV <= 35 gradi (mediana del corpo). Le braccia alzate portano le spalle SU: li' vale il solo minimo.
   Scene a passi di 1/30 s (braccia-passi-1610 apri), tre pagine insieme. Premiazione, intro, panchina e highlight stanno in spalle-146.
   Rosso __CPM_NO_G2019 sulle scene col difetto → deve cadere in OGNUNA.
   Uso: node spalle-scene-2019.mjs · CPM_SCENE=firma,ospedale · CPM_SOLO=verde|rosso · CPM_TAB=1 (una riga per corpo) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs');
const { apri } = await import('./braccia-passi-1610.mjs');
const { INIETTA146 } = await import('./spalle-146-misura.mjs');
const SEC = +(process.env.CPM_SEC || 3), SJAJ = [2.30, 2.65], DONNE = [2.05, 2.65], QMIN = -0.56, SPIOV = 35;
/* scena: corpi adulti attesi al minimo */
const SCENE = { ospedale: 1, beneficenza: 1, scuola: 1, spot: 1, firma: 2, sala: 1, ufficio: 1, infermeria: 2, fisio: 2, bordocampo: 1, spogliatoio: 7, presentazione: 4, festa: 8, autografi: 9, gala: 2, ritiro: 20, parata: 30, zonamista: 2 };
const DIFETTO = ['ospedale', 'beneficenza', 'firma', 'sala', 'ufficio', 'infermeria', 'bordocampo', 'spogliatoio', 'ritiro', 'zonamista'];
/* ogni 30 passi: tutti i corpi disegnati, radice = il nodo piu' alto con un bacino solo */
const CONTA = `const P0=window.__P1610,S=window.__B80;if(!P0.s||!window.__misura146)return;const n=(window.__n2019=(window.__n2019||0)+1);if(n%30!==20)return;
const BAC=/^(pelvis|hips|mixamorig\\d*:?hips|Bip01[ _]?pelvis)$/i,R=new Map();
P0.s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton||R.has(o.skeleton.bones[0]))return;let r=o;while(r.parent&&r.parent!==P0.s){let k=0;r.parent.traverse(q=>{if(q.isBone&&BAC.test(q.name))k++;});if(k>1)break;r=r.parent;}R.set(o.skeleton.bones[0],r);});
const F=new Set();S.g1878=S.g1878||[];for(const r of R.values()){if(F.has(r)||r.name==='autista2450'/* [giro 3395] seduto dietro il vetro del pullman, mani sul volante: non e' nella folla */)continue;F.add(r);let ru='',bimbo=false;r.traverse(q=>{const u=q.userData;if(u&&u.chi240)ru=ru||u.chi240.ruolo||'';if(u&&u.bimbo1108)bimbo=true;});if(bimbo||/bambin/.test(ru))continue;
const m=window.__misura146(r);if(m&&!m.errore)S.g1878.push({id:r.uuid,ru:ru||'?',SjAj:m.SjAj,q:m.qS*m.H/m.Aj,sp:m.spiovV});}`;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const med = a => { a = a.filter(x => x != null && isFinite(x)).sort((p, q) => p - q); return a.length ? a[a.length >> 1] : null; }, r2 = x => x == null ? null : +x.toFixed(2);
async function scena(nome, flag) {
  const r = await apri(b, port, nome, { sec: nome === 'parata' ? SEC + 7 /* [giro 3395] la via si riempie dopo il pullman: a 3-6 s i corpi erano ancora 18 */ : SEC, eti: 'sp2019', flag, pagina: p => p.addInitScript(INIETTA146), conta: CONTA }).catch(e => ({ err: String(e && e.message || e).slice(0, 120) }));
  const g = {}; for (const x of (r.g1878 || [])) (g[x.id] = g[x.id] || []).push(x);
  const C = Object.values(g).map(L => ({ ru: L[0].ru, n: L.length, SjAj: r2(med(L.map(x => x.SjAj))), q: r2(med(L.map(x => x.q))), sp: r2(med(L.map(x => x.sp))) }));
  const ko = []; if (C.length < SCENE[nome]) ko.push(`non giudicato: ${C.length} corpi su ${SCENE[nome]} ${r.err || r.err1610 || ''}`);
  const F = nome === 'gala' || nome === 'parata' ? DONNE : SJAJ;
  for (const c of C) { const m = []; if (!(c.SjAj >= F[0] && c.SjAj <= F[1])) m.push(`spalle/anche ${c.SjAj}`); if (!(c.q >= (F === DONNE ? -0.60 : QMIN)))/* le donne della folla, con anche piu' larghe, stanno a −0,56 di loro */ m.push(`spalle cadenti ${c.q}`); if (c.sp != null && !(c.sp <= SPIOV)) m.push(`linea a ${c.sp} gradi`); if (m.length) ko.push(`${c.ru}: ${m.join(', ')}`); }
  if (process.env.CPM_TAB) for (const c of C) console.log(`   ${nome} ${c.ru} n${c.n} Sj/Aj ${c.SjAj} qS/Aj ${c.q} linea ${c.sp}`);
  return { nome, corpi: C.length, q: C.length ? Math.min(...C.map(c => c.q)) : null, sp: C.length ? Math.max(...C.map(c => c.sp == null ? -99 : c.sp)) : null, w: C.length ? [Math.min(...C.map(c => c.SjAj)), Math.max(...C.map(c => c.SjAj))] : null, ko };
}
async function braccio(nomi, flag) { const Q = nomi.slice(), O = []; await Promise.all([0, 1, 2].map(async () => { while (Q.length) O.push(await scena(Q.shift(), flag)); })); return O; }
const riga = o => `  ${o.ko.length ? '✗' : '✓'} ${o.nome}: ${o.corpi} corpi · spalle/anche ${o.w} · quota piu' bassa ${o.q} · linea piu' inclinata ${o.sp}${o.ko.length ? ' — ' + [...new Set(o.ko)].slice(0, 3).join(' · ') : ''}`;
const SOLO = process.env.CPM_SOLO, SC = process.env.CPM_SCENE ? process.env.CPM_SCENE.split(',') : null, sel = L => L.filter(x => !SC || SC.includes(x)); let ok = true; const t0 = Date.now();
if (SOLO !== 'rosso') { const V = await braccio(sel(['ritiro', 'parata', 'festa', 'autografi', ...Object.keys(SCENE).filter(k => !['ritiro', 'parata', 'festa', 'autografi'].includes(k))]), []); console.log('VERDE'); V.forEach(o => { console.log(riga(o)); if (o.ko.length) ok = false; }); }
if (SOLO !== 'verde') { const R = await braccio(sel(DIFETTO), ['__CPM_NO_G2019']); console.log('ROSSO __CPM_NO_G2019 (deve cadere in ogni scena)'); R.forEach(o => { const c = o.ko.some(k => /cadenti/.test(k)); console.log((c ? '  cade    ' : '  NON CADE') + riga(o)); if (!c) ok = false; }); }
await b.close(); srv.close(); console.log(`${ok ? '✅' : '❌'} spalle-scene-2019 (${Math.round((Date.now() - t0) / 1000)} s)`); process.exit(ok ? 0 : 1);
