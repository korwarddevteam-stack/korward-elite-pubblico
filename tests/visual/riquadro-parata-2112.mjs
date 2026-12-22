#!/usr/bin/env node
/* [giro highlights credibili 21/12, numero dal treno, pezzo 4] GUARDIANO «la parata comoda non si chiama Grande parata».
   Sul banco (gi62 a1, gi8 a0) il riquadro diceva «Grande parata del portiere» sopra la riga «Tiro debole, para comodo» e il 3D
   mostrava la presa al petto (pezzo 3): il riquadro pescava dal sotto-pool «saved» senza guardare la riga. Per ogni scena: tiro
   forzato «parato» (misura-367, corpi accesi, pagina nuova), riquadro e riga dal testimone __CPM_O2112 (punto in cui nascono).
     verde: almeno 2 esiti con riga «comodo»/«parata facile»; su nessuno il riquadro dice «Grande parata» o «Il gol sembrava fatto».
     rosso (__CPM_NO_G2112D, riquadro di prima): almeno 1 esito comodo con «Grande parata»/«gol sembrava fatto».
   Uso: node riquadro-parata-2112.mjs  (CPM_ARMI=verde,rosso · CPM_SCENE=gi:ai:fam,… · CPM_PAR=3) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer } = await import('./lib/harness.mjs');
const { tiro } = await import('./misura-367.mjs');
const SC = (process.env.CPM_SCENE || '8:0:tiro-da-fuori,11:0:tiro-da-fuori,165:0:tiro-potenza,62:1:di-prima,0:0:uno-contro-uno,12:0:a-giro,0:2:pallonetto,169:1:pallonetto').split(',').map(s => { const [gi, ai, fam] = s.split(':'); return { gi, ai, fam }; });
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(','), PAR = +(process.env.CPM_PAR || 3);
const ENF = /Grande parata|gol sembrava fatto/i, COM = /comodo|parata facile/i;
const srv = await startServer(); const port = srv.address().port;
const lavori = []; for (const arm of ARMI) for (const sc of SC) lavori.push({ arm, sc });
const ris = []; let nx = 0;
await Promise.all(Array.from({ length: PAR }, async () => { while (nx < lavori.length) { const L = lavori[nx++];
  const opz = { kind: 'saved', bandiera: L.arm === 'rosso' ? '__CPM_NO_G2112D' : null };
  let o = await tiro(null, port, L.sc, opz); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, L.sc, opz);
  const O = (o.o2112 || []).slice(-1)[0] || null;
  const r = { arm: L.arm, sc: L.sc, O, skip: o.skip || (!O ? 'testimone __CPM_O2112 assente' : null), errs: o.errs || [] };
  ris.push(r);
  console.log(`  ${L.arm.padEnd(5)} gi${L.sc.gi} a${L.sc.ai} ${L.sc.fam.padEnd(15)} ` + (r.skip ? 'NON GIUDICATO: ' + r.skip : `riquadro «${O.ovl}» · riga «${O.txt.slice(0, 60)}»`));
} }));
srv.close();
const g = [];
for (const arm of ARMI) {
  const R = ris.filter(r => r.arm === arm && !r.skip), C = R.filter(r => COM.test(r.O.txt)), enf = C.filter(r => ENF.test(r.O.ovl)).length, err = ris.filter(r => r.arm === arm && r.errs.length).length;
  console.log(`${arm}: giudicati ${R.length} · riga comoda ${C.length} · riquadro enfatico sopra la riga comoda ${enf} · pagine con errori ${err}`);
  if (arm === 'verde') {
    if (C.length < 2) g.push(`verde: solo ${C.length} esiti con riga comoda (servono 2): non giudicato`);
    else if (enf) g.push(`verde: ${enf} riquadri «Grande parata» sopra una parata comoda`);
    if (err) g.push(`verde: ${err} pagine con errori`);
  } else if (C.length < 1) g.push('rosso: nessun esito con riga comoda: non giudicato');
  else if (enf < 1) g.push('rosso: il difetto non si vede (nessun riquadro enfatico sopra una parata comoda)');
}
if (g.length) { console.log('❌ riquadro-parata-2112'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ riquadro-parata-2112 (' + ARMI.join(' + ') + ')');
