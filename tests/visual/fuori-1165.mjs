#!/usr/bin/env node
/* [giro 1165 PO-1391] GUARDIANO «il tiro fuori non muore sulla linea». Antonio 22/12: «alcuni tiri sbagliati continuano ad essere molto
   sbilenchi, innaturali». MISURATO (misura-367, 46 tiri fuori su 23 scene, corpi accesi): il pallone si fermava a x 48,5, un decimo prima
   del piano dei pali, in 46 tiri su 46, e li' faceva un rimbalzo da fermo. Ora prosegue oltre la linea fino al cartellone di fondo (x 49,95),
   non rientra in campo e, uscito di poco da posizione defilata, sbatte sull'esterno della rete laterale invece di attraversarla.
   Per ogni scena (pagina nuova, tiro dell'eroe con esito «fuori» provocato, tiro() di misura-367):
     verde: pallone oltre la linea di almeno 0,8 u (x max >= 49,4) · a riposo fuori dal campo (x >= 48,85) e fuori dalla rete (|z| >= 3,9)
            · dopo l'uscita mai piu' di 3,2 m dal palo;
     rosso (__CPM_NO_G1165): il difetto si rivede, x max <= 48,6 in ogni scena.
   Uso: CPM_CHROME=… node fuori-1165.mjs [CPM_SOLO=verde|rosso] [CPM_SCENE=gi:ai:famiglia,…] */
import { startServer } from './lib/harness.mjs';
import { tiro, misura } from './misura-367.mjs';
const SC = (process.env.CPM_SCENE || '8:0:tiro-da-fuori,3:0:a-giro,62:1:di-prima,0:2:pallonetto,7:0:testa,81:0:punizione,5:0:rigore').split(',').map(s => { const [gi, ai, fam] = s.split(':'); return { gi, ai, fam }; });
const BRACCI = process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'];
const PAR = +(process.env.CPM_PAR || 3);
const srv = await startServer(); const port = srv.address().port;
const esiti = {}; const righe = [];
for (const br of BRACCI) {
  const L = []; let nx = 0;
  await Promise.all(Array.from({ length: PAR }, async () => { while (nx < SC.length) { const sc = SC[nx++];
    let o = await tiro(null, port, sc, { bandiera: br === 'rosso' ? '__CPM_NO_G1165' : null }); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, sc, { bandiera: br === 'rosso' ? '__CPM_NO_G1165' : null });
    const m = o.skip ? { nonGiud: o.skip } : misura(o); L.push({ sc, m }); } }));
  esiti[br] = L;
  for (const { sc, m } of L) righe.push(`  ${br.padEnd(5)} gi${sc.gi} a${sc.ai} ${sc.fam.padEnd(13)} ` + (m.nonGiud ? 'NON GIUDICATA: ' + m.nonGiud : m.nonLinea ? `non alla linea (x max ${m.xMax})` : `x max ${m.xMax} · riposo ${m.fx};${m.fz} · dopo l'uscita fino a ${m.dopoLato} m dal palo`));
}
srv.close();
console.log(righe.join('\n'));
const giud = L => L.filter(r => !r.m.nonGiud && r.m.xMax != null);
let ok = true; const msg = [];
if (esiti.verde) { const g = giud(esiti.verde), ng = esiti.verde.length - g.length;
  const ko = g.filter(r => !(r.m.xMax >= 49.4 && r.m.fx >= 48.85 && Math.abs(r.m.fz) >= 3.9 && (r.m.dopoLato == null || r.m.dopoLato <= 3.2)));
  const v = ng === 0 && ko.length === 0 && g.length >= 5; ok = ok && v;
  msg.push(`VERDE ${v ? 'ok' : 'KO'}: ${g.length - ko.length} scene su ${g.length} col pallone oltre la linea e fermo fuori dal campo e dalla rete, ${ng} non giudicate` + (ko.length ? ' · KO: ' + ko.map(r => 'gi' + r.sc.gi).join(',') : '')); }
if (esiti.rosso) { const g = giud(esiti.rosso), ng = esiti.rosso.length - g.length; const visto = g.filter(r => r.m.xMax <= 48.6).length;
  const v = ng === 0 && g.length >= 5 && visto === g.length; ok = ok && v;
  msg.push(`ROSSO ${v ? 'ok' : 'KO'}: pallone fermo sulla linea in ${visto} scene su ${g.length} (atteso in tutte), ${ng} non giudicate`); }
console.log('\n' + msg.join('\n'));
console.log(ok ? '✅ fuori-1165 VERDE (verde col verde, rosso col rosso): il tiro fuori passa la linea e finisce sul cartellone.' : '❌ fuori-1165 ROSSO');
process.exit(ok ? 0 : 1);
