#!/usr/bin/env node
/* [giro 3957 · PO-4184, Antonio 30/12 «Sì, ok.» e 1/1 «Tutte e quattro»] GUARDIANO: LA PARATA HA UN FINALE. Monta la vista vera (VistaParata4088, la stessa di fine stagione e della W.39)
   con l'orologio a passi (braccia-passi-1610) e la segue per 42 s di scena.
   VERDE: un giro intero di riprese (fino a 28,4 s) a marcia piena; poi il pullman frena senza scatti e si ferma; la camera sale oltre 12 u e si allontana oltre 28 senza stacchi; entro 36 s arriva la chiusura
   (stemma e testo, opaca); dopo non si disegna piu' niente; «Continua» e' li', scoperto e funziona sia durante la via sia dopo la chiusura.
   ROSSO (__CPM_NO_G3957): a 42 s la via corre ancora e la chiusura non c'e'. Senza argomenti gioca i due bracci; --verde / --rosso uno solo. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const { apri } = await import('./braccia-passi-1610.mjs'); const { SCENE } = await import('./zfight-scene-1241.mjs');
const CLUB = { id: 'lazio', n: 'FC Biancocelesti', a: 'BNC', c: '#93c5fd', c2: '#ffffff', nat: '🇮🇹', lg: 'Serie A', p: 80 };
SCENE.finale3957 = ['VistaParata4088', { club: CLUB, euroWin: false, player: { avatarId: 3, jerseyNum: 9, name: 'Prova' }, rosa: null }, 758];
const A = process.argv.slice(2), BR = A.includes('--rosso') ? [1] : A.includes('--verde') ? [0] : [0, 1];
const CONTA = `const O=window.__B80,X=O.x39=O.x39||{r:[],tasto:[],chiusa:null,dis:0,disFine:null,nr:0};const F=window.__CPM_FIN3957,P=window.__P1610;if(!F||F.t==null)return;
 if(!X.agg&&P.r){X.agg=1;const q=P.r.render;P.r.render=function(){X.dis++;return q.apply(this,arguments);};}
 X.nr++;const t=F.ferma?F.ferma+((X.dopo=(X.dopo||0)+1)/30):F.t;if(!F.ferma)X.r.push([+F.t.toFixed(3),+F.v.toFixed(3),+F.via.toFixed(3),+F.z.toFixed(3),F.cam.map(v=>+v.toFixed(3))]);
 const V=document.querySelector('[data-cpm="fine3957"]');if(V&&V.dataset.chiusa==='1'&&X.chiusa==null){X.chiusa=F.t;X.testo=V.innerText;}
 if(F.ferma&&X.disFine==null)X.disFine=X.dis;X.disUlt=X.dis;X.fine=t;
 if(X.nr%150===1){const b=[...document.querySelectorAll('#el1610 button')].find(b=>/Continua/.test(b.innerText));let ok=false;if(b){const q=b.getBoundingClientRect(),e=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);ok=e===b||b.contains(e);const n=window.__cont39||0;b.click();ok=ok&&(window.__cont39||0)===n+1;}X.tasto.push([+t.toFixed(1),ok]);}`;
async function giro(b, r) {
  const R = await apri(b, srv.address().port, 'finale3957', { sec: 42, subito: true, eti: '-g3957' + (r ? 'r' : ''), flag: r ? ['__CPM_NO_G3957'] : [], conta: CONTA, foto: (process.env.CPM_FOTO || '').split(',').filter(Boolean).map(Number),
    pagina: p => p.addInitScript(() => { window.__CPM_FIN3957 = {}; const q = setInterval(() => { try { const C = eval('VistaParata4088'); if (typeof C === 'function') { window.VistaParata4088 = pr => React.createElement(C, { ...pr, onContinue: () => { window.__cont39 = (window.__cont39 || 0) + 1; } }); clearInterval(q); } } catch (e) {} }, 50); }) });
  const X = R.x39 || { r: [], tasto: [] }, S = X.r, g = {}, O = { campioni: S.length, da: S[0] && S[0][0], a: S.length && S[S.length - 1][0], chiusa: X.chiusa, testo: (X.testo || '').replace(/\s+/g, ' '), disegniDopo: X.disFine == null ? null : X.disUlt - X.disFine, tasto: X.tasto, err: R.pe[0] || R.err1610 || R.mont !== true && R.mont || null };
  const u = S[S.length - 1] || [], prima = S.filter(x => x[0] > 0.5 && x[0] < 28.3), dopo = S.filter(x => x[0] >= 28.3); let sVia = 0, sCam = 0;
  for (let i = 1; i < S.length; i++) { const dt = S[i][0] - S[i - 1][0]; if (dt <= 0 || dt > 0.1) continue; let dz = S[i - 1][3] - S[i][3]; if (dz < -48) dz += 96; sVia = Math.max(sVia, Math.abs(dz - (S[i][1] + S[i - 1][1]) / 2 * dt)); if (S[i][0] > 28.2) sCam = Math.max(sCam, Math.hypot(...S[i][4].map((v, k) => v - S[i - 1][4][k]))); }
  O.vPiena = prima.length ? [Math.min(...prima.map(x => x[1])), Math.max(...prima.map(x => x[1]))] : null; O.vFine = u[1]; O.camFine = u[4]; O.scattoVia = +sVia.toFixed(3); O.scattoCam = +sCam.toFixed(3);
  g.giudicato = !O.err && prima.length > 600 && dopo.length > 100 && (X.fine || 0) > 38; g.giroIntero = !!O.vPiena && O.vPiena[0] === O.vPiena[1] && O.vPiena[0] > 3;
  g.ferma = u[1] === 0; g.camera = !!u[4] && u[4][1] > 12 && u[4][2] > 28; g.morbido = sVia < 0.02 && sCam < 0.35; g.chiusura = X.chiusa != null && X.chiusa > 30 && X.chiusa < 36 && /giornata/i.test(X.testo || ''); g.riposo = O.disegniDopo === 0; g.tasto = X.tasto.length >= 7 && X.tasto.every(x => x[1]);
  return { r, O, g }; }
const srv = await startServer(), b = await launchBrowser(), ES = await Promise.all(BR.map(r => giro(b, r))); await b.close(); srv.close(); const guai = [];
for (const { r, O, g } of ES) { console.log((r ? 'ROSSO ' : 'VERDE ') + JSON.stringify(O) + ' ' + JSON.stringify(g)); if (!g.giudicato) guai.push((r ? 'rosso' : 'verde') + ' non giudicato ' + (O.err || ''));
  if (!r || BR.length === 1) { for (const k in g) if (!g[k]) guai.push(k + ' fuori regola'); } else for (const k of ['ferma', 'camera', 'chiusura', 'riposo']) if (g[k]) guai.push(`col rosso la prova «${k}» passa lo stesso`); }
console.log(`\nparata-finale-3957: ${guai.length ? 'ROSSO\n - ' + guai.join('\n - ') : 'VERDE'}`); process.exit(guai.length ? 1 : 0);
