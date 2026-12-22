#!/usr/bin/env node
/* [giro 1165 PO-1391] GUARDIANO «il tiro alto passa sopra la traversa». Antonio 22/12: «alcuni tiri sbagliati continuano ad essere molto
   sbilenchi, innaturali». MISURATO (misura-367 + /tmp sonde, corpi accesi): nessun tiro fuori passava MAI sopra la traversa (quota al
   piano dei pali sempre sotto 2,44): il rigore «Centro-alto», il cucchiaio e la «Botta sopra la barriera» uscivano bassi e larghi come un
   rasoterra. Ora l'esito «fuori» di tiro, testa, rigore e punizione diretta puo' essere ALTO (deciso una volta in handleAction, src/15,
   canale del legno `_wood="alto"`, probabilita' secondo il gesto in altoFuori1165, src/05): l'arco passa il piano dei pali sopra la
   traversa, il pallone scende dietro la porta (oltre la rete di fondo) e la riga dell'esito dice «alto».
   Per ogni scena (pagina nuova, tiro dell'eroe con esito «fuori» provocato, tiro() di misura-367):
     verde (__CPM_ALTO1165=1, alto forzato): al piano dei pali il pallone e' sopra la traversa · non scende MAI sotto la traversa fra la
            linea e la rete di fondo dentro i pali (sarebbe in porta) · a riposo oltre la rete di fondo (x >= 49,8) · testimone 3D armato · la riga dell'esito parla di traversa/alto;
     rosso (__CPM_NO_G1165B): nessun tiro passa sopra la traversa (il difetto: «fuori» e' sempre basso).
   Uso: CPM_CHROME=… node alto-1165.mjs [CPM_SOLO=verde|rosso] [CPM_SCENE=gi:ai:famiglia,…] */
import { startServer } from './lib/harness.mjs';
import { tiro, misura } from './misura-367.mjs';
const SC = (process.env.CPM_SCENE || '5:2:rigore-centro-alto,8:0:tiro-potenza,7:0:testa,81:0:punizione,5:1:cucchiaio,1:0:rovesciata').split(',').map(s => { const [gi, ai, fam] = s.split(':'); return { gi, ai, fam }; });
const BRACCI = process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'];
const PAR = +(process.env.CPM_PAR || 3);
const FONDO = 49.4;
const srv = await startServer(); const port = srv.address().port;
const esiti = {}; const righe = [];
for (const br of BRACCI) {
  const L = []; let nx = 0; const bnd = br === 'rosso' ? '__CPM_NO_G1165B' : '__CPM_ALTO1165';
  await Promise.all(Array.from({ length: PAR }, async () => { while (nx < SC.length) { const sc = SC[nx++];
    let o = await tiro(null, port, sc, { bandiera: bnd }); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, sc, { bandiera: bnd });
    const m = o.skip ? { nonGiud: o.skip } : misura(o);
    if (!m.nonGiud && o.porta && o.porta.pali) { const P = o.porta, GLX = P.pali[0].x, HW = Math.max(...P.pali.map(p => Math.abs(p.z))), H = P.pali[0].h;
      const R = o.R || []; const iK = R.findIndex(r => r.at && r.aT >= 0); const T = iK >= 0 ? R.slice(iK) : [];
      m.inPorta = T.some(r => r.bx > GLX + 0.02 && r.bx < FONDO && Math.abs(r.bz) < HW && r.by < H);
      m.alto3d = !!(o.w1165 && o.w1165.a && o.w1165.a.length); }
    L.push({ sc, m, testo: o.testo || [] }); } }));
  esiti[br] = L;
  for (const { sc, m, testo } of L) righe.push(`  ${br.padEnd(5)} gi${sc.gi} a${sc.ai} ${sc.fam.padEnd(19)} ` + (m.nonGiud ? 'NON GIUDICATA: ' + m.nonGiud : m.nonLinea ? `non alla linea (x max ${m.xMax})` : `al piano y ${m.cy} (sopra ${m.sopra}) · riposo x ${m.fx} · in porta ${m.inPorta ? 'SI' : 'no'} · 3D ${m.alto3d ? 'alto' : '-'} · ${JSON.stringify(testo.slice(0, 1))}`));
}
srv.close();
console.log(righe.join('\n'));
const giud = L => L.filter(r => !r.m.nonGiud && !r.m.nonLinea);
let ok = true; const msg = [];
if (esiti.verde) { const g = giud(esiti.verde), ng = esiti.verde.length - g.length;
  const ko = g.filter(r => !(r.m.sopra > 0 && !r.m.inPorta && r.m.fx >= 49.8 && r.m.alto3d && r.testo.some(t => /traversa|\balt[ao]\b|curva/i.test(t))));
  const v = ng === 0 && ko.length === 0 && g.length >= 5; ok = ok && v;
  msg.push(`VERDE ${v ? 'ok' : 'KO'}: ${g.length - ko.length} scene su ${g.length} col pallone sopra la traversa e fermo dietro la porta, ${ng} non giudicate` + (ko.length ? ' · KO: ' + ko.map(r => 'gi' + r.sc.gi + 'a' + r.sc.ai).join(',') : '')); }
if (esiti.rosso) { const g = giud(esiti.rosso), ng = esiti.rosso.length - g.length; const visto = g.filter(r => !(r.m.sopra > 0) && !r.m.alto3d).length;
  const v = ng === 0 && g.length >= 5 && visto === g.length; ok = ok && v;
  msg.push(`ROSSO ${v ? 'ok' : 'KO'}: tiro basso (mai sopra la traversa) in ${visto} scene su ${g.length} (atteso in tutte), ${ng} non giudicate`); }
console.log('\n' + msg.join('\n'));
console.log(ok ? '✅ alto-1165 VERDE (verde col verde, rosso col rosso): il tiro alto passa sopra la traversa e finisce dietro la porta.' : '❌ alto-1165 ROSSO');
process.exit(ok ? 0 : 1);
