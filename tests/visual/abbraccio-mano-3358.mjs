#!/usr/bin/env node
/* [giro 3358 · PO-3585] GUARDIANO: CHI ABBRACCIA POSA LA MANO SULLA SPALLA. La mano dell'eroe stava piatta sopra la spalla della compagna con le dita piegate ad artiglio in aria. Si misura la distanza
   dalla pelle e dalla stoffa disegnate di lei (punti ogni 6 mm, posa del momento) delle quattro nocche e dei quattro polpastrelli della mano che abbraccia, a 4 secondi di scena.
   Verde: almeno 3 polpastrelli entro 2 cm (la misura parte dal centro del dito, spesso 1,5 cm). Le nocche si stampano e non si giudicano: su una spalla la mano fa arco.
   Rosso (__CPM_NO_G3358): dita sospese.
   Uso: node abbraccio-mano-3358.mjs [scena,...] */
import './braccia-scene-3199.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const SC = (process.argv[2] || 'vita.pallone,estate.vacanza.0,vita.matrimonio').split(',');
const conta = `const P=window.__P1610;if(!P||!P.s||window.__A3358||P.t-(window.__B80.t0||0)<4000)return;const E=(0,eval);let el=null,ei=null;P.s.updateMatrixWorld(true);P.s.traverse(o=>{if(o.isBone&&/R.?Upper.?arm$/i.test(o.name)&&/^Bip01/i.test(o.name)&&!el)el=o;});if(!el)return;const v=new THREE.Vector3(),w=new THREE.Vector3();el.getWorldPosition(v);let best=1e9;P.s.traverse(o=>{if(o.isBone&&/^hand_r$/i.test(o.name)){o.getWorldPosition(w);const d=w.distanceTo(v);if(d<best){best=d;ei=o;}}});if(!ei||best>0.4)return;
let corpo=el;while(corpo.parent&&corpo.parent!==P.s)corpo=corpo.parent;const q=E('_cassetti3358')(E('_punti3358')(corpo,v,0.26)),N={};ei.traverse(o=>{N[o.name]=o;});const g=p=>+q(p.x,p.y,p.z).toFixed(4),F=['index','middle','ring','pinky'],b=n=>N[n].getWorldPosition(new THREE.Vector3());
window.__A3358={nocche:F.map(f=>g(b(f+'_01_r'))),punte:F.map(f=>{const c=b(f+'_03_r');return g(c.clone().add(c.clone().sub(b(f+'_02_r')).multiplyScalar(0.8)));})};`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
await Promise.all(SC.flatMap(sc => [false, true].map(async rosso => { let L = null, r; for (let giro = 0; giro < 2 && !L; giro++) r = await apri(b, srv.address().port, sc, { sec: 5, conta, foto: [], flag: rosso ? ['__CPM_NO_G3358'] : [], eti: '-3358' + (rosso ? 'r' : ''), pagina: async p => { const c = p.context(), f = c.close.bind(c); c.close = async () => { L = await p.evaluate(() => window.__A3358).catch(() => null); return f(); }; } }).catch(e => ({ err: String(e.message).slice(0, 90), pe: [] }));
  const m = L && L.nocche.reduce((x, y) => x + y, 0) / 4, n = L && L.punte.filter(x => x <= 0.020).length, buona = !!L && n >= 3, ok = !!L && !r.err && !(r.pe || []).length && buona !== rosso; if (!ok) ko++;
  if (process.env.CPM_DUMP) console.log(JSON.stringify(L)); console.log(`${ok ? '✓' : '✗'} ${sc} ${rosso ? 'ROSSO' : 'verde'}: ${L ? `nocche in media a ${(m * 100).toFixed(1)} cm, ${n} polpastrelli appoggiati (${L.punte.map(x => (x * 100).toFixed(1)).join(' ')} cm)` : 'non misurato'}${r.err ? ' · ' + r.err : ''}${(r.pe || []).length ? ' · ' + r.pe[0] : ''}`); })));
await b.close(); srv.close(); console.log(ko ? '✗ abbraccio-mano-3358' : '✅ abbraccio-mano-3358'); process.exit(ko ? 1 : 0);
