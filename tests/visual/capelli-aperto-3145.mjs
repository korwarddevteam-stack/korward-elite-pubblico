#!/usr/bin/env node
/* [giro 3145 · PO-3372] IN RITIRO E SUL PULLMAN DELLA PARATA I CAPELLI HANNO IL COLORE DELLA FIGURINA.
   COME MISURA: dieci compagni con le teste gia' pronte, l'eroe e il mister; primo piano della calotta di ognuno con le luci della scena (misuraCalotta869), resa contro ritratto sugli stessi
   pixel. ROSSORE = (rosso/verde reso) diviso (rosso/verde del ritratto): 1 = stessa tinta. Si giudicano le chiome non nere (somma del ritratto >= 95: sotto, il rapporto fra numeri piccoli balla).
   VERDE: rossore mediano entro 1,18. ROSSO (__CPM_NO_G3145): sopra 1,18 in ogni scena. Meno di quattro chiome misurate = non giudicato. Uso: node capelli-aperto-3145.mjs (~2 minuti) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { CONTA } from './viso-braccia-1879.mjs'; import { med } from './misura-532.mjs';
const N = ['Matteo Sala', 'Simone Leone', 'Adama Sow', 'Kofi Mensah', 'Sadio Silva', 'Andrea Riva', 'Davide Conti', 'Paolo Greco', 'Marco Bassi', 'Luca Ferri'], LIM = 1.18;
const conta = CONTA([110]) + `;if(B.n78===110){const S0=P.s,C0=P.c,R0=P.r,s0=P.salta;P.salta=false;const A=[];S0.traverse(o=>{if(o.userData&&o.userData.fig240&&o.userData.chi240)A.push(o);});B.K=[];for(const av of A.slice(0,18)){window.__CPM_G869W={chiedi:true,esiti:[]};try{misuraCalotta869(av,R0,S0,C0);}catch(e){B.Ke=String(e);}const e=window.__CPM_G869W.esiti[0];if(e&&e.pronta&&e.rif&&e.px>500)B.K.push([av.userData.chi240.nome,e.rif,e.reso]);}P.s=S0;P.c=C0;P.r=R0;P.salta=s0;}`;
const srv = await startServer(), b = await launchBrowser(), guai = [], coda = [['parata', '', false], ['parata', '', true], ...['day', 'dusk'].flatMap(o => [['ritiro', o, false], ['ritiro', o, true]])];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const [scena, ora, rosso] = coda.shift(), n = `${rosso ? 'rosso' : 'verde'} ${scena} ${ora}`.trim();
  const r = await apri(b, srv.address().port, scena, { sec: 5, dsf: 1, conta, eti: (rosso ? '-r' : '-v') + "3145" + ora, flag: rosso ? ['__CPM_NO_G3145'] : [], prepara: [...N, 'Marco Ferrante', 'Carlo Bruni'],
    props: scena === 'parata' ? { nome: 'Marco Ferrante', rosa: N.map(n => ({ n })) } : { nomi: { eroe: 'Marco Ferrante', mister: 'Carlo Bruni', compagni: N } }, pagina: p => p.addInitScript(o => { if (o) window.__CPM_TOD = o; }, ora) });
  const K = (r.K || []).filter(([, a]) => a[0] + a[1] + a[2] >= 95).map(([nome, a, z]) => [nome, (z[0] / Math.max(1, z[1])) / (a[0] / a[1])]), m = K.length ? med(K.map(q => q[1])) : null;
  console.log(`${n}: rossore mediano ${m && m.toFixed(2)} · ${K.map(q => q[0].split(' ')[0] + ' ' + q[1].toFixed(2)).join(' · ')}`);
  if (K.length < 4) guai.push(`${n}: non giudicato (${K.length} chiome ${r.Ke || ''} ${r.pe[0] || ''})`); else if (rosso ? m <= LIM : m > LIM) guai.push(`${n}: rossore ${m.toFixed(2)}`); } }));
await b.close(); srv.close();
console.log(guai.length ? '❌ capelli-aperto-3145\n  · ' + guai.join('\n  · ') : '✅ capelli-aperto-3145: in ritiro e sul pullman i capelli hanno la tinta della figurina (rosso confermato)'); process.exit(guai.length ? 1 : 0);
