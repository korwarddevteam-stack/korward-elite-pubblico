#!/usr/bin/env node
/* [giro 3339 · PO-3566] CHI CORRE GUARDA AVANTI. Tapis roulant (preparatore, investimento riuscito) e scatti (personal trainer): inclinazione del viso dell'eroe misurata sul corpo disegnato, un fotogramma ogni quattro.
   Verde: mediana e nono decile entro 14 gradi sotto l'orizzonte. Rosso (__CPM_NO_G3339): mediana oltre 25, col viso verso i piedi. Uso: node corsa-sguardo-3339.mjs [scena,scena] */
import './braccia-scene-3199.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const W=window.__T3339=window.__T3339||{n:0,Q:[]};if(++W.n%4)return;P.s.updateMatrixWorld(true);const v=new Set();P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;let t=o;while(t&&!(t.userData&&t.userData.chi240))t=t.parent;if(!t||v.has(t)||t.userData.chi240.nome!=='Marco Ferrante')return;v.add(t);const g=window.sguardo564(t,t);if(g!=null)W.Q.push(g);});`;
const L = (process.argv[2] || 'xprep1,xprep3,xtrainer2,inv.su.0').split(','), srv = await startServer(), b = await launchBrowser(); let ko = 0;
const lavori = L.flatMap(k => [[k, false], [k, true]]);
const uno = async ([k, rosso]) => { let Q = []; const r = await apri(b, srv.address().port, k, { sec: 7, conta, foto: [], flag: rosso ? ['__CPM_NO_G3339'] : [], eti: '-3339', pagina: async p => { const c = p.context(), f = c.close.bind(c); c.close = async () => { Q = await p.evaluate(() => (window.__T3339 || { Q: [] }).Q).catch(() => []); return f(); }; } }).catch(e => ({ err: String(e.message).slice(0, 90), pe: [] }));
  Q.sort((x, y) => x - y); const m = Q[Q.length >> 1], d = Q[Math.floor(Q.length * 0.9)], ok = Q.length > 20 && !r.err && !(r.pe || []).length && (rosso ? m > 25 : Math.abs(m) <= 14 && d <= 14); if (!ok) ko++;
  console.log(`${ok ? '✓' : '✗'} ${rosso ? 'ROSSO' : 'verde'} ${k}: viso ${Q.length ? m.toFixed(0) + ' gradi sotto l\'orizzonte, nono decile ' + d.toFixed(0) : 'NON GIUDICATO'} · ${Q.length} letture${r.err ? ' · ' + r.err : ''}${(r.pe || []).length ? ' · ' + r.pe[0] : ''}`); };
await Promise.all([0, 1, 2].map(async () => { while (lavori.length) await uno(lavori.shift()); }));
await b.close(); srv.close(); console.log(ko ? '✗ corsa-sguardo-3339' : '✅ corsa-sguardo-3339'); process.exit(ko ? 1 : 0);
