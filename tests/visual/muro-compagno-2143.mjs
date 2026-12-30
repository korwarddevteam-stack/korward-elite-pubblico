#!/usr/bin/env node
/* [giro 2143, PO-2370] GUARDIANO — IL DIFENSORE CHE MURA IL TIRO DEL COMPAGNO E' DAVANTI A LUI QUANDO CALCIA.
   Visto in partite vere (film-1700, politica «assist», notte, seme 230 h2 e seme 231 h2 «Uno-due con HOWARD», tiro del compagno murato):
   mentre il compagno controllava nessuno gli stava davanti e al calcio il difensore del muro (giro 726) entrava in scivolata da fuori
   quadro, 4-9 u di lato o alle spalle, col pallone gia' partito. Ora il difensore piu' vicino al punto di chiusura gli va incontro dal
   passaggio dell'eroe e chiude la linea verso la porta.
   [giro 3137] quei due semi oggi danno altre azioni, in cui un difensore c'e' gia' anche senza la regola (1,4-1,7 u): prova del rosso cieca.
   Ora tre scene del catalogo in cui il difensore parte lontano (gi22, gi180, gi41), con l'esito «tiro del compagno murato» scritto
   dal banco (__CPM_SPRECA174=blocked): resto della scena del gioco.
   [giro 3847] gi22 oggi non finisce piu' col tiro del compagno (non giudicato, anche prima): restano gi41 e gi180, gi41 da due partenze dell'orologio finto
   (CPM_CASO). Misurato in tre partenze: verde 0,4-1,4 u, rosso 4,2-6,4 u.
   Per scena: nel fotogramma in cui il compagno che ha ricevuto monta il calcio, distanza dal punto 2,2 u davanti a lui (verso il centro
   della porta) dell'avversario di movimento piu' vicino. Verde <= 2 u in ogni scena (misurato 1,1-1,3). Rosso CPM_ROSSO=1
   (__CPM_NO_G2143): > 3 u in ogni scena (misurato 3,3-6,0). ~40 s a braccio. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/muro-compagno-2143' + (ROSSO ? '-rosso' : '');
const SCENE = [[180, 1, 1], [41, 2, 1], [41, 2, 3]]; /* scena, azione, partenza: una pagina nuova ciascuna (in fila sulla stessa pagina i corpi partono da dove li ha lasciati la scena prima) */
/* testimone: una riga per scena, al primo calcio di un compagno che aveva gia' montato la ricezione */
const INIT = `window.__R2143=[];(function(){let u=null;function st(){requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result'){u=null;return;}
  if(!u)u={r:new Set(),f:0};if(u.f)return;const AV=window.__CPM_AV1029().filter(a=>a&&a.proc&&!a._isGk),V=AV.filter(a=>a._team==='away').map(a=>a.proc.position);
  for(const a of AV){if(a._team!=='home'||a.proc._isHero)continue;if(a._gName==='receive')u.r.add(a);
    if(a._gName==='kick'&&u.r.has(a)){u.f=1;const p=a.proc.position,gx=48.6-p.x,gz=-p.z,l=Math.hypot(gx,gz)||1;window.__R2143.push(Math.min(...V.map(q=>Math.hypot(q.x-p.x-gx/l*2.2,q.z-p.z-gz/l*2.2))));return;}}}catch(e){}}requestAnimationFrame(st);})();`;
const una = ([gi, az, caso]) => new Promise(ok => { const out = OUT + '/gi' + gi + '-' + caso; fs.mkdirSync(out, { recursive: true }); fs.rmSync(out + '/array.json', { force: true });
  spawn(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: out, CPM_SEME: '1', CPM_CASO: String(caso), CPM_GI: String(gi), CPM_AZ: String(az), CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_INIT: INIT, CPM_ARRAY: '__R2143', CPM_FLAGS: '__CPM_SPRECA174=blocked' + (ROSSO ? ',__CPM_NO_G2143' : '') } })
    .on('exit', () => { let d = null; try { d = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8'))[0] ?? null; } catch (e) {} ok({ v: 'gi' + gi + ' partenza ' + caso, d, ok: d != null && d <= 2, rosso: d != null && d > 3 }); }); });
const esiti = await Promise.all(SCENE.map(una));
console.log((ROSSO ? '[rosso] ' : '[verde] ') + esiti.map(e => `${e.v}: difensore a ${e.d == null ? '?' : e.d.toFixed(2)} u dal punto davanti al tiratore ${e.ok ? 'ok' : 'NO'}`).join(' · '));
if (esiti.some(e => e.d == null)) { console.log('❌ NON GIUDICATO: calcio del compagno non trovato'); process.exit(2); }
if (ROSSO) { if (esiti.every(e => e.rosso)) { console.log('✅ prova del rosso riuscita: senza la correzione il difensore arriva da lontano'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (esiti.some(e => !e.ok)) { console.log('❌ il difensore del muro non e\' davanti al compagno quando calcia'); process.exit(2); }
console.log('✅ il tiro del compagno e\' murato da chi gli sta davanti');
