#!/usr/bin/env node
/* [giro 4004 · PO-4231, Antonio 31/12 «occhio alle braccia dell'eroe che attraversano il corpo della moglie»] IL BRACCIO DI LUI NON ENTRA NEL CORPO DI LEI.
   Scene di famiglia (casa al mare, col figlio, nozze) con tre eroi e, sul divano della convocazione, moglie e figlio: profondita' di omero, avambraccio e mano di lui dentro il busto di lei
   (del figlio) sulla pelle disegnata, in piu' momenti. Il contatto della maglia arriva a 4-5 cm; oltre TETTO il braccio passa dentro. Sul divano la coppia si sfiora appena: li' si contano anche braccio contro braccio, tetto 4. Il velo trasparente non conta.
   Rosso CPM_ROSSO=1 (__CPM_NO_G4004): ogni scena deve bocciare. CPM_SOLO=marecoppia,… CPM_AV=3,0,4 */
import fs from 'node:fs';
import { SCENE } from './zfight-scene-1241.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contatti3246 } from './lib/contatti-3246.mjs';
const E = process.env, ROSSO = E.CPM_ROSSO === '1', TETTO = 6, SOLO = (E.CPM_SOLO || '').split(',').filter(Boolean), AV = (E.CPM_AV || (ROSSO ? '3' : '3,0,4')).split(','), T = [0.6, 2.6, 4.6, 6.5];
const src = fs.readFileSync(new URL('./braccia-vita-2570.mjs', import.meta.url), 'utf8'), CASI = new Function(src.slice(src.indexOf('const CLUB ='), src.indexOf('const PER_ROSSO')) + ';return CASI;')();
const conta = `const P=window.__P1610;if(!P||!P.s)return;const Q=window.__Q||(window.__Q={T:${JSON.stringify(T)},F:[],t0:P.t});if(!Q.T.length||P.t-Q.t0<Q.T[0]*1000)return;const tt=Q.T.shift(),R=[],visti=new Set();P.s.updateMatrixWorld(true);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;let r=o;while(r.parent&&r.parent!==P.s)r=r.parent;if(visti.has(r))return;visti.add(r);const N=o.skeleton.bones.map(b=>b.name.toLowerCase());R.push([N.some(n=>/^l_mid1$/.test(n))?'b':N.includes('hand_r')?'u':'d',r]);});
const z=r=>{let b=null;r.traverse(o=>{if(!b&&o.isBone&&/head$/i.test(o.name))b=o;});return (b||r).getWorldPosition(new THREE.Vector3()).z;},C={},primo=k=>R.filter(x=>x[0]===k).sort((a,b)=>z(b[1])-z(a[1]))[0];for(const [k,c] of [['u','e'],['d','d']]){const x=primo(k);if(x)C[c]={av:x[1]};}
const via=[];C.d&&C.d.av.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.visible&&[].concat(o.material)[0].transparent){o.visible=false;via.push(o);}});const old=window.__CPM_VITA2570;window.__CPM_VITA2570={_chi:C};let r={};try{r=(${contatti3246.toString()})({});}catch(e){r={};}window.__CPM_VITA2570=old;via.forEach(o=>o.visible=true);Q.F.push([tt,Object.keys(C).join(''),r]);`;
const peggio = (F, re) => F.flatMap(([t, , r]) => Object.entries(r).filter(([k]) => re.test(k)).map(([k, v]) => [v.cm, `${k} a ${t} s`])).sort((a, b) => b[0] - a[0])[0] || [0, 'nessun contatto'];
const srv = await startServer(), porta = srv.address().port, b = await launchBrowser(), ko = [], ciechi = [];
const giudica = (n, F, re, min, tt = TETTO) => { const [cm, dove] = peggio(F, re), g = F.length >= min; if (!g) ciechi.push(n); else if (cm > tt) ko.push(n); console.log(`${!g ? '  ?' : cm > tt ? '  ✗' : '  ✓'} ${n} · ${F.length} momenti · piu' profondo ${cm.toFixed(1)} cm (${dove}) · tetto ${tt}`); return g && cm > tt; };
async function famiglia(n, av) { const k = `${n}a${av}`, c = CASI[n]; SCENE[k] = [c[0], { ...c[1], player: { ...c[1].player, avatarId: +av } }, 758]; let D = null;
  await apri(b, porta, k, { sec: 6.9, conta, foto: [], flag: ROSSO ? ['__CPM_NO_G4004'] : [], pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { D = await p.evaluate(() => window.__Q).catch(() => null); return f(); }; } });
  return giudica(`${n} eroe ${av}`, (D ? D.F : []).filter(f => /e/.test(f[1]) && /d/.test(f[1])), /^e\.(mano|avambraccio|omero)[DS] > d\.busto/, T.length); }
async function divano(caso, av, st) { const x = await b.newContext({ viewport: { width: 420, height: 420 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(p);
  await p.addInitScript(([r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_TIENI1095: 1, __CPM_TETTO1050: 90000, __CPM_T3246: 0.5 }); if (r) window.__CPM_NO_G4004 = 1; }, [ROSSO]);
  await p.goto(`http://localhost:${porta}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await p.evaluate(([caso, av, st]) => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el);
    const q = { name: 'Marco Ferrante', avatarId: av, nation: 'Italia', position: 'Attaccante', season: st, age: 24, jerseyNum: 9, club: CLUBS[0], nationalCaps: 7, matches: 31, goals: 14, life: { name: 'Giulia', stage: caso === 'coppia' ? 'sposato' : 'genitore', since: { s: 1, w: 1 } } };
    ReactDOM.createRoot(el).render(React.createElement(Salotto3246, { player: q, sc: scena2461(q, { opp: 'Belgio' }, { torneo: 'Mondiale', host: 'Germania', gruppo: ['Belgio', 'Croazia', 'Scozia'] }), onFine: () => {} })); }, [caso, av, st]);
  const pronto = await p.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_VITA2570; return s && s.pronta && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).then(() => true, () => false); await sleep(1200); const F = [];
  if (pronto) for (const t of [18, 19, 20, 21, 22]) { await p.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(1300); F.push([t, 'e', await p.evaluate(contatti3246, {})]); }
  await x.close(); return giudica(`divano ${caso} eroe ${av} stagione ${st}`, F, caso === 'coppia' ? /^(e\.(mano|avambraccio|omero)[DS] > d|d\.(mano|avambraccio|omero)[DS] > e)\.(busto|omero|avambraccio)/ : /^(e\.(mano|avambraccio)[DS] > b|b\.(mano|avambraccio|omero)[DS] > e)\.busto/, 5, caso === 'coppia' ? 4 : TETTO); }
const L = [...['marecoppia', 'marefiglio5', 'nozze'].filter(n => !SOLO.length || SOLO.includes(n)).flatMap(n => AV.map(a => () => famiglia(n, a))), ...(!SOLO.length || SOLO.includes('divano') ? [() => divano('coppia', 3, 6), () => divano('figlio', 4, 9)] : [])], tot = L.length;
await Promise.all([0, 1].map(async () => { while (L.length) { const f = L.shift(); await f().catch(e => { ciechi.push(String(e).slice(0, 160)); }); } })); await b.close(); srv.close();
const ec = ciechi.length ? 1 : ROSSO ? (ko.length === tot ? 0 : 1) : (ko.length ? 1 : 0);
console.log(ciechi.length ? 'FAIL non giudicato: ' + ciechi.join(' | ') : ROSSO ? (ec ? `FAIL [rosso] solo ${ko.length}/${tot} mostrano il difetto` : 'PASS [rosso] il braccio entra nel corpo') : (ec ? 'FAIL [verde] ' + ko.join(', ') : 'PASS [verde] nessun braccio entra nel corpo')); process.exit(ec);
