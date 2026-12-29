#!/usr/bin/env node
/* [giro 3131 · PO-3358] ALLA CENA DEL CLUB IL PRESIDENTE HA PELLE E CAPELLI DELLA SUA FIGURINA. COME MISURA: cinque presidenti (tre grigi, uno brizzolato, un castano: dal 29/12 sono 32, tools/ritratti/presidenti.py), con la testa gia' pronta,
   sul fotogramma vero del discorso. CAPELLI: primo piano della calotta, resa contro ritratto sugli stessi pixel (misuraCalotta869), distanza <= 8 per ognuno. MANO contro VISO a schermo
   (viso-braccia-1879): mediana <= 11. VISO contro la pelle della figurina: mediana <= 9. Rosso __CPM_NO_G3131: capelli di roma e verona oltre 12 e viso
   (mediana) oltre 9. Le mani non fanno da prova del rosso: cambiano poco (misurate 10,7 di mediana, a cavallo della soglia).
   SPOGLIATOIO: lo stesso presidente che consola la squadra dopo una sconfitta (tre volti), stesse soglie.
   Una prova non giudicata (testa non ancora pronta o presidente fuori quadro) si rifa' fino a due volte, scritto a schermo: alla terza e' rosso.
   Uso: node presidente-cena-3131.mjs (~3 minuti) */
import './fluida-2588.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { CONTA } from './viso-braccia-1879.mjs'; import { dE, med } from './misura-532.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const base = SCENE.pres2588[1], CLUB = [['napoli', 80], ['inter', 80], ['roma', 80], ['che', 80], ['ver', 80]], CHIARI = ['roma', 'ver'];
for (const [id, p] of CLUB) SCENE['pres3131' + id] = ['DiscorsoStage2588', { ...base, club: { ...base.club, id, p } }, 915];
const CONF = ['napoli', 'che', 'ver'], conf = SCENE.conf2588[1];
for (const id of CONF) SCENE['conf3131' + id] = ['Spogliatoio854', { ...conf, club: { ...conf.club, id, p: CLUB.find(q => q[0] === id)[1] }, dopo: { ...conf.dopo, capNome: 'presidente-' + id } }, 915];
const conta = CONTA([100, 140, 180, 220]) + `;if([100,140,180,220].includes(B.n78)&&!(B.cal&&B.cal.pronta)){const S0=P.s,C0=P.c,R0=P.r,s0=P.salta;P.salta=false;let av=null;S0.traverse(o=>{if(o.userData&&o.userData.chi240&&o.userData.chi240.ruolo==='presidente')av=o;});window.__CPM_G869W={chiedi:true,esiti:[]};try{misuraCalotta869(av,R0,S0,C0);}catch(e){}P.s=S0;P.c=C0;P.r=R0;P.salta=s0;B.cal=window.__CPM_G869W.esiti[0]||null;B.pelle=av&&av.userData.fig240?av.userData.fig240.p:null;}`;
const srv = await startServer(), b = await launchBrowser(), guai = [], T = { verde: [], rosso: [] }, volte = {}, coda = [false, true].flatMap(r => [...CLUB.map(([id]) => [r, id, 'pres']), ...CONF.map(id => [r, id, 'conf'])]);
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const [rosso, id, dove] = coda.shift(), n = `${rosso ? 'rosso' : 'verde'} ${dove === 'conf' ? 'spogliatoio' : 'cena'} ${id}`;
  const r = await apri(b, srv.address().port, dove + '3131' + id, { sec: dove === 'conf' ? 6.4 : 3.6, dsf: 2, conta, eti: rosso ? '-r3131' : '-v3131', flag: rosso ? ['__CPM_NO_G3131'] : [], prepara: ['presidente-' + id] });
  const g = ((r.g1878 || {}).c || []).find(q => q[1].startsWith('presidente') && q[2] && q[4]), c = r.cal;
  if (!g || !g[2] || !g[4] || !r.pelle || !c || !c.pronta || !c.rif || !(c.px > 5000)) { volte[n] = (volte[n] || 0) + 1; if (volte[n] < 3) { console.log(`${n}: non giudicato, si rifa' (${volte[n]} di 2)`); coda.push([rosso, id, dove]); continue; } guai.push(`${n}: non giudicato (${JSON.stringify(g || null)} ${JSON.stringify(c || null)} ${(r.g1878 || {}).err || ''} ${r.pe[0] || ''})`); continue; }
  const pelle = [0, 2, 4].map(i => parseInt(r.pelle.slice(i, i + 2), 16)), o = { id, dove, capelli: dE(c.reso, c.rif), mano: dE(g[2], g[4]), viso: dE(g[4], pelle) }; T[rosso ? 'rosso' : 'verde'].push(o);
  console.log(`${n}: capelli/ritratto ${o.capelli.toFixed(1)} · mano/viso ${o.mano.toFixed(1)} · viso/figurina ${o.viso.toFixed(1)}`); } }));
await b.close(); srv.close();
const m = (L, k) => med(L.map(o => o[k])); if (!guai.length) for (const dove of ['pres', 'conf']) { const V = T.verde.filter(o => o.dove === dove), R = T.rosso.filter(o => o.dove === dove), d = dove === 'conf' ? 'spogliatoio' : 'cena';
  for (const o of V) if (o.capelli > 8) guai.push(`verde ${d} ${o.id}: capelli lontani dal ritratto (${o.capelli.toFixed(1)})`); if (m(V, 'mano') > 11) guai.push(`verde ${d}: mani di un altro colore (${m(V, 'mano').toFixed(1)})`); if (m(V, 'viso') > 9) guai.push(`verde ${d}: viso lontano dalla figurina (${m(V, 'viso').toFixed(1)})`);
  for (const o of R) if (CHIARI.includes(o.id) && o.capelli < 12) guai.push(`rosso ${d} ${o.id}: il difetto dei capelli non si vede (${o.capelli.toFixed(1)})`);
  if (m(R, 'viso') <= 9) guai.push(`rosso ${d}: il viso pallido non si vede (${m(R, 'viso').toFixed(1)})`); }
console.log(guai.length ? '❌ presidente-cena-3131\n  · ' + guai.join('\n  · ') : '✅ presidente-cena-3131: il presidente ha capelli, viso e mani della sua figurina (rosso confermato)'); process.exit(guai.length ? 1 : 0);
