import fs from 'node:fs';import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  intervista: ['InterviewStage3D', { avatarId: 3, club: CLUB, ctx: 'win', seed: 7, jName: 'Laura Benni' }],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  ritiro: ['RitiroStage481', { club: CLUB, avatarId: 3, idea: 'tiri', modo: 'vivo', stagione: 1, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  spogliatoiopiccolo: ['Spogliatoio854', { club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, trofei: [{ season: 1, club: 'FC Lariano', league: 'Coppa', type: 'cup' }], avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  festapiccolo: ['Spogliatoio854', { club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, trofei: [{ season: 1, club: 'FC Lariano', league: 'Coppa', type: 'cup' }], avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'festa', festa: { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: 'Marco Ferrante', marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'Fradici!', avv: 'AC Lombarda', seme: 1 }, mister: { name: 'Carlo Bruni', style: 'Offensivo' }, compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  spogliatoiogrande: ['Spogliatoio854', { club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, trofei: [{ season: 5, club: 'FC Capitale', league: 'UCL', type: 'euro' }, { season: 4, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Coppa', type: 'cup' }], avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  pullmangiorno: ['Pullman1020', { club: OPP, opp: CLUB, stadio: 'Stadio Montebruno', tod: 'day' }],
  pullmansera: ['Pullman1020', { club: CLUB, opp: { ...OPP, id: 'int', n: 'Sporting Lirea' }, stadio: 'Arena Lombarda', tod: 'dusk' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  impegno: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  fisio: ['InfermeriaStage1018', { tipo: 'fisio', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  primavera0: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 0, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  primavera1: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 1, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  primavera2: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  primavera5: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 5, total: 6, seed: 7, avatarId: 3, heroNum: 9, nomi: ['Luca Marin','Paolo Costa','Ivan Sala','Marco Ferrante'] }],
  presentazione0: ['PresentationStage3D', { club: CLUB, beat: 0, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  presentazione1: ['PresentationStage3D', { club: CLUB, beat: 1, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  presentazione5: ['PresentationStage3D', { club: CLUB, beat: 5, total: 6, seed: 7, avatarId: 3, heroNum: 9, nomi: ['Luca Marin','Paolo Costa','Ivan Sala','Marco Ferrante'] }],
  galalargo: ['GalaStage3D', { beat: 0, heroWins: false, avatarId: 3, seed: 7, act: 0 }],
  galavince: ['GalaStage3D', { beat: 3, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  sala: ['SalaStampa1187', { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', opp: OPP, eroe: 'Marco Ferrante', testate: [] }],/* [giro 1750] */
  /* [giro 2413] la sala del club piccolo e del club grande, coi trofei vinti */
  salapiccola: ['SalaStampa1187', { avatarId: 3, club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, ctx: 'win', jName: 'Laura Benni', opp: OPP, eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 2, club: 'FC Lariano', league: 'Coppa', type: 'cup' }] }],
  salagrande: ['SalaStampa1187', { avatarId: 3, club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, ctx: 'win', jName: 'Laura Benni', opp: OPP, eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 5, club: 'FC Capitale', league: 'UCL', type: 'euro' }, { season: 4, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Coppa', type: 'cup' }, { season: 3, club: 'Altro', league: 'Lega A' }] }],
  zonamista: ['ZonaMista2048', { avatarId: 3, club: CLUB, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 2, club: 'Atletico Valdora', league: 'Coppa', type: 'cup' }] }],
  zonapiccola: ['ZonaMista2048', { avatarId: 3, club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [] }],
  zonagrande: ['ZonaMista2048', { avatarId: 3, club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 5, club: 'FC Capitale', league: 'UCL', type: 'euro' }, { season: 4, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Coppa', type: 'cup' }] }],
  sconfitta: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'sconfitta' }],
  aereo: ['Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],/* [giro scene fuori partita] */
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
};
const L=(process.env.S||Object.keys(SCENE).join(',')).split(',');const srv=await startServer(),url=`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,b=await launchBrowser();
for(const k of L){const ctx=await b.newContext({viewport:{width:384,height:758},serviceWorkers:'block'}),page=await ctx.newPage();await installCdnRoutes(page);try{
await page.addInitScript(n=>{window.__CPM_GLB=true;if(n)window.__CPM_NO_G2716=1;},process.env.NO||"");await page.goto(url,{waitUntil:'load',timeout:90000});
await page.waitForFunction(()=>{try{return typeof AutografiStage883==='function'&&(_caricaVolti23(),!!window.__CPM_FIG240('Kone','mister'))&&document.getElementById('root').children.length>0;}catch(e){return false;}},null,{timeout:60000});
await page.evaluate(([c,p])=>{document.getElementById('root').style.display='none';const P=window.__P=[],F=window.figurina240;window.figurina240=function(av,ch,sc,ru){const f=F.apply(this,arguments);P.push({av,ch,ru:ru||''});return f;};
const senza=()=>P.filter(x=>{let U=0,si=false;x.av.traverse(o=>{const u=o.userData&&(o.userData.testa470);if(u){U=1;if(u.pronta)si=true;}});let vis=true;for(let q=x.av;q;q=q.parent)if(q.visible===false)vis=false;return U&&!si&&vis;}).map(x=>x.ru);
const t0=performance.now();const g=()=>{const v=window.__CPM_VELO1029;if(v&&v.velate>0&&v.rivelate>=v.velate){window.__R={n:P.length,senza:senza(),tetto:v.tetto,ms:v.msMax};return;}requestAnimationFrame(g);};g();
const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);const C=eval(c);ReactDOM.createRoot(el).render(React.createElement(C,p));},SCENE[k]);
await page.waitForFunction(()=>window.__R,null,{timeout:35000}).catch(()=>{});const R=await page.evaluate(()=>window.__R||{velo:window.__CPM_VELO1029,n:window.__P.length});console.log(k,process.env.NO?"ROSSO":"verde",JSON.stringify(R));}catch(e){console.log(k,'ERR',String(e.message).slice(0,120));}await ctx.close();}
await b.close();srv.close();process.exit(0);
