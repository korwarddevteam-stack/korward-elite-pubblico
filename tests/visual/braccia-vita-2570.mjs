#!/usr/bin/env node
/* [giri 2570-2575 · Antonio 25/12 «Mi raccomando alle braccia, la scena con il neonato c'è un braccio storto»] GUARDIANO delle braccia nelle scene
   della vita privata: in ogni scena, per OGNI persona (uomini, donne, bambini, invitati) e per tutta la durata, dalle ossa disegnate:
   polso piegato <= 50 gradi · gomito mai chiuso sotto 50 · gomito mai rovesciato (l'avambraccio va avanti, «avanti» dalla punta dei piedi) ·
   gomito almeno 10 cm sotto la spalla · braccio teso (oltre 165) solo se pende lungo il fianco.
   la mano di lui sulla spalla di lei resta a contatto (polso entro 12 cm dall'articolazione).
   Soglie del thread delle braccia (giri 1875 e 2624). Rosso: CPM_ROSSO=1 (window.__CPM_NO_BRACCIA2570 = le prese di prima). CPM_SOLO=<scena,scena>. */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', SOLO = (process.env.CPM_SOLO || '').split(',').filter(Boolean);
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const G = (x, y) => ({ player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, club: CLUB, beni24: [], jerseyNum: 9, teammates: [{ name: 'Luca Bassani', position: 'Difensore' }, { name: 'Tiago Moreira', position: 'Centrocampista' }, { name: 'Jonas Keller', position: 'Attaccante' }], ...x }, ...y });
const L = (stage, s, name = 'Giulia') => ({ life: { stage, name, since: { s, w: 1 } } }), PADRE = { famiglia: { padre: { nome: 'Sergio Ferrante' } } };
const CASI = { neonato: ['NascitaStage2572', G(L('genitore', 6))], neonatob: ['NascitaStage2572', G({ ...L('genitore', 6, 'Elena'), avatarId: 5 })], nozze: ['NozzeStage2571', G(L('sposato', 6))], nozzemare: ['NozzeStage2571', G({ ...L('sposato', 6, 'Chiara'), ...PADRE, beni24: ['casamare'] })],
  maresolo: ['CasaMareStage2570', G({})], marepadre: ['CasaMareStage2570', G(PADRE)], marecoppia: ['CasaMareStage2570', G(L('coppia', 4))], marecarrozzina: ['CasaMareStage2570', G(L('genitore', 5))], marefiglio3: ['CasaMareStage2570', G(L('genitore', 3))], marefiglio5: ['CasaMareStage2570', G(L('genitore', 1))], marefiglio9: ['CasaMareStage2570', G({ ...L('genitore', 1), season: 10 })],
  pallone: ['AcquistoStage2573', G(L('genitore', 2), { k: 'casa' })], pallonevilla: ['AcquistoStage2573', G({ ...L('genitore', 2), beni24: ['casa', 'casa2'] }, { k: 'casa2' })], villa: ['AcquistoStage2573', G(L('coppia', 4), { k: 'casa2' })], auto: ['AcquistoStage2573', G({}, { k: 'auto' })], autofamiglia: ['AcquistoStage2573', G(L('genitore', 3), { k: 'auto2' })], barca: ['AcquistoStage2573', G(L('genitore', 1), { k: 'barca' })], ristorante: ['AcquistoStage2573', G(L('coppia', 4), { k: 'ristorante' })] };
const PER_ROSSO = ['neonato', 'marecoppia'];
const conta = `const P=window.__P1610;if(!P||!P.s)return;const O=window.__BV2570=window.__BV2570||{t0:P.t,m:{},n:0};P.nn=(P.nn||0)+1;if(P.nn%2)return;const t=(P.t-O.t0)/1000,g=x=>x.getWorldPosition(new THREE.Vector3());O.n++;
P.s.updateMatrixWorld(true);const visti=new Set();let n=0;P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)b[x.name.toLowerCase().replace(/[^a-z0-9_]/g,'').replace(/^(mixamorig|bip01)_?/,'')]=x;
 const uomo=!!b.hand_r,key=b.hand_r||b.r_hand||b.rhand;if(!key||visti.has(key))return;visti.add(key);if(uomo&&!P.ma2570)P.ma2570=b.hand_r;if(!uomo&&!P.sp2570)P.sp2570=b.rupperarm||b.r_upperarm||b.upperarm_r;const nome=(uomo?'u':'d')+(n++);
 for(const l of ['l','r']){const q=(a,c)=>b[a+'_'+l]||b[l+'_'+c]||b[l+c],U=q('upperarm','upperarm'),F=q('lowerarm','forearm'),H=q('hand','hand'),M=q('middle_01','finger2'),fo=q('foot','foot'),to=q('ball','toe0');if(!U||!F||!H||!M)continue;const u=g(U),f=g(F),h=g(H),m=g(M),a=f.clone().sub(u).normalize(),c=h.clone().sub(f).normalize(),d=m.clone().sub(h).normalize();
  const polso=c.angleTo(d)*57.3,gom=180-a.angleTo(c)*57.3,giu=h.clone().sub(u).normalize().angleTo(new THREE.Vector3(0,-1,0))*57.3;let av=0;if(fo&&to){const w=g(to).sub(g(fo));w.y=0;w.normalize();av=c.clone().sub(a).dot(w);}
  const R=O.m[nome+l]||(O.m[nome+l]={polso:0,gmin:999,gmax:0,teso:0,su:-9,av:9});if(polso>R.polso){R.polso=polso;R.tp=t;}if(gom<R.gmin){R.gmin=gom;R.tg=t;}if(gom>R.gmax){R.gmax=gom;R.tm=t;}if(gom>165&&giu>32)R.teso=Math.max(R.teso,giu);if(f.y-u.y>R.su){R.su=f.y-u.y;R.ts=t;}if(gom<165&&av<R.av){R.av=av;R.ta=t;}}});
if(P.ma2570&&P.sp2570)O.abb=Math.max(O.abb||0,g(P.ma2570).distanceTo(g(P.sp2570)));
/* il braccio alzato di lei non attraversa il busto: in quattro punti (terzo basso del braccio, gomito, 1/3 e 2/3 dell'avambraccio) un raggio dal davanti deve incontrare per prima la manica (entro 8 cm), non la pancia */
if(P.sp2570&&O.n%14===1){let lei=null;P.s.traverseVisible(o=>{if(o.isSkinnedMesh&&/f011_body/.test((o.material||{}).name||'')&&o.skeleton.bones.indexOf(P.sp2570)>=0)lei=o;});if(lei){const B={};for(const x of lei.skeleton.bones)B[x.name.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^bip01/,'')]=x;
 const su=B.rupperarm,sl=B.lupperarm,f=B.rforearm,h=B.rhand;if(su&&sl&&f&&h){const S=g(su),F=g(f),H=g(h),lat=S.clone().sub(g(sl));lat.y=0;lat.normalize();const fw=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),lat);/* lat = la sua destra, fw = davanti */if(H.y-F.y>-0.12){const fuori=F.clone().sub(S).dot(lat);let copre=0;for(const k of [-1/3,0,1/3,2/3]){const p=k<0?F.clone().lerp(S,-k):F.clone().lerp(H,k),r=new THREE.Raycaster(p.clone().addScaledVector(fw,0.6),fw.clone().negate(),0,1.2),q=r.intersectObject(lei,false)[0];if(q)copre=Math.max(copre,0.6-q.distance);}
  if(O.copre==null||copre>O.copre){O.copre=copre;O.tcopre=t;}if(O.fuori==null||fuori<O.fuori){O.fuori=fuori;O.tfuori=t;}}}}}
if(!P.tst2570)P.s.traverse(o=>{if(o.isBone&&/head$/i.test(o.name)){const a=/bip|_head/i.test(o.name)&&!/^head$/i.test(o.name);if(a&&!P.tst2570)P.tst2570=o;}if(o.isSkinnedMesh&&o.geometry.userData.sorriso2570&&/f011_head/.test((o.material||{}).name||''))O.sorriso=1;});
if(P.tst2570){const q=P.tst2570.getWorldQuaternion(new THREE.Quaternion()).normalize();if(!O.q0)O.q0=q.clone();O.gira=Math.max(O.gira||0,O.q0.angleTo(q)*57.3);}
window.__B80.occ={m:O.m,n:O.n,abb:O.abb,sorriso:O.sorriso,gira:O.gira,copre:O.copre,tcopre:O.tcopre,fuori:O.fuori,tfuori:O.tfuori};`;
const guai = [], srv = await startServer(), b = await launchBrowser();
async function caso(n) {
  SCENE[n] = [CASI[n][0], CASI[n][1], 758]; const r = await apri(b, srv.address().port, n, { sec: 7, foto: [], conta, flag: ROSSO ? ['__CPM_NO_BRACCIA2570'] : [] }), O = r.occ || { m: {}, n: 0 }, righe = Object.entries(O.m), qui = [];
  if (righe.length < 2 || O.n < 12) qui.push(`non giudicata (braccia ${righe.length}, letture ${O.n}) ${(r.pe || []).join('|')}`);
  /* la mano di lui posata sulla spalla di lei: polso a non piu' di 12 cm dall'articolazione */
  if (process.env.CPM_TUTTO && O.abb) console.log(`    ${n} mano-spalla ${(O.abb * 100).toFixed(1)} cm`);
  if (!n.startsWith('neonat') && O.abb > 0.12) qui.push(`u0r: la mano non sta sulla spalla di lei (${(O.abb * 100).toFixed(0)} cm)`);
  /* lei e' viva: il sorriso c'e' e la testa si gira verso di lui (o verso il figlio) di almeno 20 gradi durante la scena */
  const lei = !['maresolo', 'marepadre', 'auto'].includes(n); if (process.env.CPM_TUTTO) console.log(`    ${n} lei: sorriso ${O.sorriso ? 'si' : 'no'}, testa girata di ${(O.gira || 0).toFixed(0)} gradi`);
  if (lei && !O.sorriso) qui.push('lei non sorride'); if (lei && !(O.gira >= (n.startsWith('neonat') ? 12 : 20))) qui.push(`lei non si gira mai (${(O.gira || 0).toFixed(0)} gradi)`);
  if (process.env.CPM_TUTTO && O.copre != null) console.log(`    ${n} avambraccio destro di lei: coperto di ${(O.copre * 100).toFixed(1)} cm @${O.tcopre.toFixed(1)}, gomito fuori dalla spalla ${(O.fuori * 100).toFixed(1)} cm @${O.tfuori.toFixed(1)}`);
  if (['marecoppia', 'villa', 'ristorante'].includes(n)) { if (O.copre == null) qui.push('avambraccio di lei non misurato'); else { if (O.copre > 0.08) qui.push(`l'avambraccio di lei attraversa il busto (coperto di ${(O.copre * 100).toFixed(0)} cm @${O.tcopre.toFixed(1)})`); if (O.fuori < -0.05) qui.push(`gomito destro di lei oltre 5 cm dentro la linea della spalla (${(O.fuori * 100).toFixed(1)} cm @${O.tfuori.toFixed(1)})`); } }
  for (const [k, m] of righe) { const e = []; if (m.polso > 50) e.push(`polso ${m.polso.toFixed(0)}@${m.tp.toFixed(1)}`); if (m.gmin < 50) e.push(`gomito chiuso ${m.gmin.toFixed(0)}@${m.tg.toFixed(1)}`); if (m.av < -0.15) e.push(`gomito rovesciato ${m.av.toFixed(2)}`); if (m.su > -0.10) e.push(`gomito a ${(m.su * 100).toFixed(0)} cm dalla spalla @${m.ts.toFixed(1)}`); if (m.teso) e.push(`teso e alzato di ${m.teso.toFixed(0)}`);
    if (process.env.CPM_TUTTO) console.log(`    ${n} ${k} polso ${m.polso.toFixed(0)} gomito ${m.gmin.toFixed(0)}-${m.gmax.toFixed(0)}@${m.tm.toFixed(1)} spalla ${(m.su * 100).toFixed(0)} avanti ${m.av.toFixed(2)}`); if (e.length) qui.push(k + ': ' + e.join(', ')); }
  console.log(`${qui.length ? '  ROSSO' : '  ok   '} ${n}: ${righe.length} braccia, ${O.n} letture ${qui.join(' · ')}`); guai.push(...qui.map(x => n + ' ' + x));
}
const L0 = SOLO.length ? SOLO : ROSSO ? PER_ROSSO : Object.keys(CASI); for (let i = 0; i < L0.length; i += 3) await Promise.all(L0.slice(i, i + 3).map(caso));
await b.close(); srv.close();
if (ROSSO) { const s = PER_ROSSO.every(n => guai.some(g => g.startsWith(n + ' ') && !/non giudicata/.test(g))); console.log(s ? 'VERDE braccio rosso braccia-vita-2570: le prese di prima sono viste' : 'ROSSO braccio rosso braccia-vita-2570: non separa'); process.exit(s ? 0 : 1); }
console.log(guai.length ? `ROSSO braccia-vita-2570 (${guai.length}): ${guai[0]}` : 'VERDE braccia-vita-2570'); process.exit(guai.length ? 1 : 0);
